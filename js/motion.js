/* ==========================================================================
   BANIYA COLLECTION — ADVANCED MOTION ENGINE
   Integrates GSAP + ScrollTrigger, Lenis Smooth Scroll, Three.js, & Swiper.js
   ========================================================================== */

(function (window, document) {
  'use strict';

  const REDUCED_MOTION = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_DESKTOP = () => window.innerWidth >= 1024;

  let lenisInstance = null;

  function initLenisAndGSAP() {
    if (REDUCED_MOTION()) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    // 1. Luxury Fashion Collage Hero Entrance & Subtle Parallax
    const collageHero = document.querySelector('.hero-collage-section');
    if (collageHero) {
      const tiles = collageHero.querySelectorAll('.collage-tile');
      if (tiles.length) {
        gsap.fromTo(
          tiles,
          { opacity: 0, scale: 1.04, y: 16 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.75,
            stagger: { amount: 0.45, from: 'center' },
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }

      const centerCard = collageHero.querySelector('.hero-collage-card');
      if (centerCard) {
        const cardFrame = centerCard.querySelector('.hero-collage-card-frame');
        const cardItems = centerCard.querySelectorAll(
          '.hero-collage-brand, .hero-collage-season-wrap, .hero-collage-title, .hero-collage-desc, .hero-collage-actions'
        );

        const cardTl = gsap.timeline({ delay: 0.16 });
        cardTl.fromTo(
          centerCard,
          { opacity: 0, scale: 0.94, y: 18 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );

        if (cardFrame) {
          cardTl.fromTo(
            cardFrame,
            { opacity: 0, scale: 0.98 },
            { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out', clearProps: 'transform' },
            '-=0.45'
          );
        }

        if (cardItems.length) {
          cardTl.fromTo(
            cardItems,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform'
            },
            '-=0.45'
          );
        }
      }

      if (IS_DESKTOP()) {
        const depthImgs = collageHero.querySelectorAll('.collage-tile--depth img');
        if (depthImgs.length) {
          gsap.to(depthImgs, {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: collageHero,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          });
        }

        const centerWrap = collageHero.querySelector('.hero-collage-center-wrap');
        if (centerWrap) {
          gsap.to(centerWrap, {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: collageHero,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      }
    }

    // 2. Animated Counters (runs once when scrolled into view)
    document.querySelectorAll('.stat-counter[data-target]').forEach((el) => {
      if (el.dataset.counterBound === '1') return;
      el.dataset.counterBound = '1';
      const targetVal = Number(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      const counter = { val: 0 };

      gsap.to(counter, {
        val: targetVal,
        duration: 1.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        onUpdate() {
          el.textContent = Math.round(counter.val) + suffix;
        }
      });
    });
  }

  function initThreeHeroBackground() {
    if (REDUCED_MOTION() || !IS_DESKTOP() || !window.THREE) return;
    const canvas = document.getElementById('hero-three-canvas');
    if (!canvas || canvas.dataset.threeInit === '1') return;
    canvas.dataset.threeInit = '1';

    const THREE = window.THREE;
    const container = canvas.parentElement;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 680;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    const champagneMat = new THREE.MeshBasicMaterial({
      color: 0xc8a878,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const burgundyMat = new THREE.MeshBasicMaterial({
      color: 0x701c2b,
      wireframe: true,
      transparent: true,
      opacity: 0.26
    });

    const torusGeo = new THREE.TorusGeometry(1.4, 0.36, 10, 32);
    const torus = new THREE.Mesh(torusGeo, champagneMat);
    torus.position.set(2.8, 0.6, -1.5);
    scene.add(torus);

    const icosaGeo = new THREE.IcosahedronGeometry(1.1, 0);
    const icosa = new THREE.Mesh(icosaGeo, burgundyMat);
    icosa.position.set(-3.1, -0.5, -2);
    scene.add(icosa);

    let mouseX = 0;
    let mouseY = 0;
    let heroVisible = true;
    let rafId = null;

    container.addEventListener(
      'mousemove',
      (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      if (!IS_DESKTOP()) {
        stopLoop();
        return;
      }
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    function animate() {
      if (!heroVisible || document.hidden || !IS_DESKTOP()) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);
      torus.rotation.x += 0.002;
      torus.rotation.y += 0.0026;
      icosa.rotation.y -= 0.0022;
      icosa.rotation.z += 0.0016;

      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }

    function startLoop() {
      if (!rafId && heroVisible && !document.hidden && IS_DESKTOP()) {
        rafId = requestAnimationFrame(animate);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
          if (heroVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(container);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    window.addEventListener('pagehide', () => {
      stopLoop();
      torusGeo.dispose();
      icosaGeo.dispose();
      champagneMat.dispose();
      burgundyMat.dispose();
      renderer.dispose();
    });

    startLoop();
  }

  function initSwiperCarousels() {
    if (!window.Swiper) return;
    const el = document.getElementById('new-arrivals-swiper');
    if (!el) return;

    new window.Swiper(el, {
      slidesPerView: 1.25,
      spaceBetween: 16,
      grabCursor: true,
      navigation: {
        nextEl: '#swiper-next-btn',
        prevEl: '#swiper-prev-btn'
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      breakpoints: {
        640: { slidesPerView: 2.2, spaceBetween: 16 },
        1024: { slidesPerView: 4, spaceBetween: 20 }
      }
    });
    // 3. New Arrivals Editorial Mosaic ScrollTrigger Reveal (runs once)
    const naSection = document.getElementById('new-arrivals-section');
    if (naSection) {
      const naHeader = naSection.querySelector('.na-header-anim');
      if (naHeader) {
        gsap.fromTo(
          naHeader,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: naSection, start: 'top 82%', once: true },
            clearProps: 'transform'
          }
        );
      }

      const naTiles = naSection.querySelectorAll('.na-mosaic-tile');
      if (naTiles.length) {
        gsap.fromTo(
          naTiles,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: naSection, start: 'top 76%', once: true },
            clearProps: 'transform'
          }
        );
      }

      const naMedia = naSection.querySelectorAll('.na-mosaic-media');
      if (naMedia.length) {
        gsap.fromTo(
          naMedia,
          { clipPath: 'inset(10% 0 10% 0)' },
          {
            clipPath: 'inset(0% 0 0% 0)',
            duration: 0.8,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: naSection, start: 'top 76%', once: true },
            clearProps: 'clipPath'
          }
        );
      }
    }

    // 4. Best Sellers Editorial Collage ScrollTrigger Reveal & Parallax (runs once)
    const bsSection = document.getElementById('bestsellers-section');
    if (bsSection) {
      const bsHeader = bsSection.querySelector('.bs-header-anim');
      if (bsHeader) {
        gsap.fromTo(
          bsHeader,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: bsSection, start: 'top 82%', once: true },
            clearProps: 'transform'
          }
        );
      }

      const bsTiles = bsSection.querySelectorAll('.bs-collage-tile');
      if (bsTiles.length) {
        gsap.fromTo(
          bsTiles,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: { trigger: bsSection, start: 'top 76%', once: true },
            clearProps: 'transform'
          }
        );
      }

      if (IS_DESKTOP()) {
        const parallaxImg = bsSection.querySelector('.bs-collage-tile--parallax img');
        if (parallaxImg) {
          gsap.to(parallaxImg, {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: bsSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      }
    }
  }

  function initCollageTile3D() {
    if (REDUCED_MOTION() || !IS_DESKTOP()) return;
    const tiles = document.querySelectorAll('.collage-tile--3d');
    if (!tiles.length) return;

    tiles.forEach((tile) => {
      let raf = null;
      tile.addEventListener(
        'mousemove',
        (e) => {
          if (raf) return;
          const cx = e.clientX;
          const cy = e.clientY;
          raf = requestAnimationFrame(() => {
            raf = null;
            const r = tile.getBoundingClientRect();
            const x = (cx - r.left) / r.width;
            const y = (cy - r.top) / r.height;
            const ry = (x - 0.5) * 6;
            const rx = (0.5 - y) * 6;
            tile.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.015)`;
          });
        },
        { passive: true }
      );
      tile.addEventListener('mouseleave', () => {
        tile.style.transform = '';
      });
    });
  }

  function initCollectionHeroVideos() {
    const hero = document.querySelector('.collection-video-hero');
    const videos = document.querySelectorAll('.collection-hero-video');
    if (!hero || !videos.length) return;

    if (REDUCED_MOTION()) {
      videos.forEach((v) => v.pause());
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    const isMenHero = hero.classList.contains('collection-video-hero--men');
    let zoomTween = null;

    if (gsap) {
      // Smooth cinematic video reveal on load (no excessive zoom on portrait Men's video)
      gsap.fromTo(
        videos,
        { opacity: 0.72, scale: isMenHero ? 1 : 1.07 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: isMenHero ? 'transform' : '',
          onComplete() {
            if (IS_DESKTOP() && !isMenHero) {
              zoomTween = gsap.to(videos, {
                scale: 1.045,
                duration: 14,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
              });
            }
          }
        }
      );

      // Staggered text entrance animation
      const animItems = hero.querySelectorAll('.collection-hero-anim');
      if (animItems.length) {
        gsap.fromTo(
          animItems,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.09,
            delay: 0.14,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }

      // Subtle desktop scroll parallax (Women's full-bleed hero only)
      if (ScrollTrigger && IS_DESKTOP() && !isMenHero) {
        gsap.to(videos, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting && !document.hidden) {
              vid.play().catch(() => {});
              zoomTween?.play();
            } else {
              vid.pause();
              zoomTween?.pause();
            }
          });
        },
        { threshold: 0.08 }
      );
      videos.forEach((v) => obs.observe(v));
    }

    document.addEventListener('visibilitychange', () => {
      videos.forEach((v) => {
        if (document.hidden) {
          v.pause();
          zoomTween?.pause();
        } else {
          v.play().catch(() => {});
          zoomTween?.play();
        }
      });
    });
  }

  function initHeroCollageMouseDepth() {
    if (REDUCED_MOTION() || !IS_DESKTOP()) return;
    const hero = document.querySelector('.hero-collage-section');
    if (!hero) return;

    const card = hero.querySelector('.hero-collage-card');
    const depthTiles = hero.querySelectorAll('.collage-tile--depth');
    let raf = null;

    hero.addEventListener(
      'mousemove',
      (e) => {
        if (raf) return;
        const cx = e.clientX;
        const cy = e.clientY;
        raf = requestAnimationFrame(() => {
          raf = null;
          const r = hero.getBoundingClientRect();
          const nx = (cx - r.left) / r.width - 0.5;
          const ny = (cy - r.top) / r.height - 0.5;

          if (card) {
            const ry = nx * 3.2;
            const rx = -ny * 2.8;
            card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          }

          depthTiles.forEach((tile, i) => {
            const factor = i % 2 === 0 ? -12 : 10;
            tile.style.transform = `translate3d(${(nx * factor).toFixed(1)}px, ${(ny * factor).toFixed(1)}px, 0)`;
          });
        });
      },
      { passive: true }
    );

    hero.addEventListener('mouseleave', () => {
      if (card) card.style.transform = '';
      depthTiles.forEach((tile) => {
        tile.style.transform = '';
      });
    });
  }

  function initEditorialScrollChoreography() {
    if (REDUCED_MOTION() || !window.gsap || !window.ScrollTrigger) return;
    const gsap = window.gsap;
    const desktop = IS_DESKTOP();

    // Poster Campaign ("STYLE THAT SPEAKS.")
    const poster = document.querySelector('.poster-campaign-section');
    if (poster) {
      const title = poster.querySelector('.poster-display-title');
      const garment = poster.querySelector('.poster-garment-card');
      const features = poster.querySelectorAll('.poster-feature-item');
      if (title) {
        gsap.fromTo(
          title,
          { opacity: 0, y: desktop ? 26 : 14 },
          { opacity: 1, y: 0, duration: desktop ? 0.8 : 0.55, ease: 'power3.out', scrollTrigger: { trigger: poster, start: 'top 80%', once: true }, clearProps: 'transform' }
        );
      }
      if (garment) {
        gsap.fromTo(
          garment,
          desktop ? { opacity: 0, scale: 0.94, rotate: -4 } : { opacity: 0, y: 14 },
          desktop
            ? { opacity: 1, scale: 1, rotate: -2, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: poster, start: 'top 76%', once: true } }
            : { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', scrollTrigger: { trigger: poster, start: 'top 80%', once: true }, clearProps: 'transform' }
        );
      }
      if (features.length) {
        gsap.fromTo(
          features,
          desktop ? { opacity: 0, x: -18 } : { opacity: 0, y: 12 },
          desktop
            ? { opacity: 1, x: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: poster, start: 'top 74%', once: true }, clearProps: 'transform' }
            : { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: poster, start: 'top 80%', once: true }, clearProps: 'transform' }
        );
      }
    }

    // Lookbook Trios (3D staggered reveal on desktop, clean fade on mobile)
    document.querySelectorAll('.lookbook-trio-grid').forEach((grid) => {
      const cards = grid.querySelectorAll('.lookbook-card');
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        desktop ? { opacity: 0, y: 28, rotateX: 5, transformPerspective: 900 } : { opacity: 0, y: 16 },
        desktop
          ? { opacity: 1, y: 0, rotateX: 0, duration: 0.72, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: grid, start: 'top 82%', once: true }, clearProps: 'transform' }
          : { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: grid, start: 'top 84%', once: true }, clearProps: 'transform' }
      );
    });

    // Regular Fit vs Oversized Fit Duality Split (horizontal only on desktop)
    const duality = document.querySelector('.fit-duality-grid');
    if (duality) {
      const reg = duality.querySelector('.fit-panel--regular');
      const over = duality.querySelector('.fit-panel--oversized');
      if (reg) {
        gsap.fromTo(
          reg,
          desktop ? { opacity: 0, x: -24 } : { opacity: 0, y: 14 },
          desktop
            ? { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: duality, start: 'top 82%', once: true }, clearProps: 'transform' }
            : { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', scrollTrigger: { trigger: duality, start: 'top 84%', once: true }, clearProps: 'transform' }
        );
      }
      if (over) {
        gsap.fromTo(
          over,
          desktop ? { opacity: 0, x: 24 } : { opacity: 0, y: 14 },
          desktop
            ? { opacity: 1, x: 0, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: duality, start: 'top 82%', once: true }, clearProps: 'transform' }
            : { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', scrollTrigger: { trigger: duality, start: 'top 84%', once: true }, clearProps: 'transform' }
        );
      }
    }

    // Subpage Heroes Entrance
    const subHero = document.querySelector('.page-hero > .container, .split-banner-oversized-copy, .studio-header-regular-grid, .banner-new-arrivals-content, .dark-editorial-graphic-grid');
    if (subHero) {
      gsap.fromTo(subHero, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform' });
    }

    // Casual Essentials Luxury Hero Entrance & Desktop 3D Parallax
    const essHero = document.querySelector('.essentials-luxury-hero');
    if (essHero) {
      const essItems = essHero.querySelectorAll('.essentials-hero-anim');
      const mainImg = essHero.querySelector('.essentials-hero-media--main');
      const insetImg = essHero.querySelector('.essentials-hero-media--inset');
      const frame = essHero.querySelector('.essentials-hero-frame');

      if (essItems.length) {
        gsap.fromTo(essItems, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out', clearProps: 'transform' });
      }
      if (mainImg) {
        gsap.fromTo(mainImg, { opacity: 0, clipPath: 'inset(10% 0 10% 0)' }, { opacity: 1, clipPath: 'inset(0% 0 0% 0)', duration: 0.85, ease: 'power3.out', clearProps: 'clipPath' });
      }
      if (insetImg) {
        gsap.fromTo(insetImg, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out', clearProps: 'transform' });
      }

      if (IS_DESKTOP()) {
        let essRaf = null;
        essHero.addEventListener('mousemove', (e) => {
          if (essRaf) return;
          const cx = e.clientX;
          const cy = e.clientY;
          essRaf = requestAnimationFrame(() => {
            essRaf = null;
            const r = essHero.getBoundingClientRect();
            const nx = (cx - r.left) / r.width - 0.5;
            const ny = (cy - r.top) / r.height - 0.5;
            if (mainImg) mainImg.style.transform = `translate3d(${(nx * -8).toFixed(1)}px, ${(ny * -8).toFixed(1)}px, 0)`;
            if (insetImg) insetImg.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
            if (frame) frame.style.transform = `translate3d(${(nx * 6).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 0)`;
          });
        }, { passive: true });
        essHero.addEventListener('mouseleave', () => {
          if (mainImg) mainImg.style.transform = '';
          if (insetImg) insetImg.style.transform = '';
          if (frame) frame.style.transform = '';
        });
      }
    }

    // Footer Campaign Strip & Navigation Columns Reveal
    const footerStrip = document.querySelector('.footer-campaign-strip');
    if (footerStrip) {
      gsap.fromTo(
        footerStrip,
        { opacity: 0.75 },
        { opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.site-footer', start: 'top 90%', once: true } }
      );
    }

    const footerCols = document.querySelectorAll('.site-footer .footer-nav-col');
    if (footerCols.length) {
      gsap.fromTo(
        footerCols,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: '.footer-nav-columns', start: 'top 92%', once: true }, clearProps: 'transform' }
      );
    }
  }

  function initLogin3DExperience() {
    if (REDUCED_MOTION()) return;
    const section = document.querySelector('.login-luxury-section');
    if (!section) return;

    const gsap = window.gsap;
    const heroImg = section.querySelector('.login-hero-media img');
    const glassCard = section.querySelector('.login-glass-card');
    const animItems = section.querySelectorAll('.login-anim');
    const accents = section.querySelectorAll('.login-float-accent');

    if (gsap) {
      if (heroImg) {
        gsap.fromTo(heroImg, { opacity: 0.75, scale: 1.06 }, { opacity: 1, scale: 1, duration: 1.15, ease: 'power3.out' });
      }
      if (glassCard) {
        gsap.fromTo(glassCard, { opacity: 0, scale: 0.95, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'transform' });
      }
      if (animItems.length) {
        gsap.fromTo(animItems, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, delay: 0.12, ease: 'power3.out', clearProps: 'transform' });
      }
      if (IS_DESKTOP() && accents.length) {
        accents.forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -12 : 10,
            rotation: idx % 2 === 0 ? 18 : 52,
            duration: 4.5 + idx,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
          });
        });
      }
    }

    if (IS_DESKTOP() && heroImg) {
      let loginRaf = null;
      const heroPane = section.querySelector('.login-hero-pane');
      heroPane?.addEventListener(
        'mousemove',
        (e) => {
          if (loginRaf) return;
          const cx = e.clientX;
          const cy = e.clientY;
          loginRaf = requestAnimationFrame(() => {
            loginRaf = null;
            const r = heroPane.getBoundingClientRect();
            const nx = (cx - r.left) / r.width - 0.5;
            const ny = (cy - r.top) / r.height - 0.5;
            heroImg.style.transform = `translate3d(${(nx * -16).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0) scale(1.03)`;
          });
        },
        { passive: true }
      );
      heroPane?.addEventListener('mouseleave', () => {
        heroImg.style.transform = '';
      });
    }
  }

  function initCollectionEditorial3D() {
    if (REDUCED_MOTION()) return;
    const desktop = IS_DESKTOP();
    const gsap = window.gsap;

    const shopHeroMedia = document.querySelector('.shop-editorial-hero-media');
    if (shopHeroMedia && gsap) {
      gsap.fromTo(
        shopHeroMedia,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'transform' }
      );
      if (desktop && window.ScrollTrigger) {
        gsap.to(shopHeroMedia.querySelector('img'), {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.shop-editorial-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }

    const pillCards = document.querySelectorAll('.category-pill-card');
    if (pillCards.length && gsap && window.ScrollTrigger) {
      gsap.fromTo(
        pillCards,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.category-pill-strip', start: 'top 86%', once: true },
          clearProps: 'transform'
        }
      );
    }

    if (desktop) {
      pillCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }
  }

  function initSaleAndNewArrivals3DHero() {
    if (REDUCED_MOTION()) return;
    const stage = document.querySelector('.hero-3d-stage');
    if (!stage) return;

    const gsap = window.gsap;
    const copyItems = stage.querySelectorAll('.hero-3d-anim');
    const frame = stage.querySelector('.hero-3d-frame');
    const frameImg = frame ? frame.querySelector('img') : null;

    if (gsap) {
      if (copyItems.length) {
        gsap.fromTo(
          copyItems,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' }
        );
      }
      if (frame) {
        gsap.fromTo(
          frame,
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.1, ease: 'power3.out', clearProps: 'transform' }
        );
      }
      if (IS_DESKTOP() && frameImg && window.ScrollTrigger) {
        gsap.to(frameImg, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }

    if (IS_DESKTOP() && frame) {
      let raf = null;
      stage.addEventListener(
        'mousemove',
        (e) => {
          if (raf) return;
          const cx = e.clientX;
          const cy = e.clientY;
          raf = requestAnimationFrame(() => {
            raf = null;
            const r = stage.getBoundingClientRect();
            const nx = (cx - r.left) / r.width - 0.5;
            const ny = (cy - r.top) / r.height - 0.5;
            const rx = (-ny * 6).toFixed(2);
            const ry = (nx * 7).toFixed(2);
            frame.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
            frame.style.setProperty('--sheen-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
            frame.style.setProperty('--sheen-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
            if (frameImg) {
              frameImg.style.transform = `scale(1.05) translate3d(${(nx * -10).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
            }
          });
        },
        { passive: true }
      );

      stage.addEventListener('mouseleave', () => {
        frame.style.transform = '';
        if (frameImg) frameImg.style.transform = '';
      });
    }
  }

  window.BCMotion = {
    init() {
      initSwiperCarousels();
      initLenisAndGSAP();
      initHeroCollageMouseDepth();
      initEditorialScrollChoreography();
      initCollageTile3D();
      initCollectionHeroVideos();
      initCollectionEditorial3D();
      initSaleAndNewArrivals3DHero();
      initLogin3DExperience();
      initThreeHeroBackground();
    },
    pauseScroll() {
      lenisInstance?.stop();
    },
    resumeScroll() {
      lenisInstance?.start();
    }
  };
})(window, document);
