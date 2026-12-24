/* ==========================================================================
   BANIYA COLLECTION — APPLICATION BOOTSTRAP
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initHeroSearch() {
    const input = document.getElementById('hero-search-input');
    const clearBtn = document.getElementById('hero-search-clear');
    const panel = document.getElementById('hero-search-suggestions');
    const grid = document.getElementById('hero-search-results');
    const meta = document.getElementById('hero-search-meta');
    if (!input || !panel || !grid) return;

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      clearBtn?.classList.toggle('is-visible', q.length > 0);

      if (!q) {
        panel.classList.remove('is-open');
        grid.innerHTML = '';
        if (meta) meta.textContent = '';
        return;
      }

      const matches = window.BCData.PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.gender.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );

      panel.classList.add('is-open');
      if (meta) {
        meta.textContent = `${matches.length} ${matches.length === 1 ? 'style' : 'styles'} matching "${input.value.trim()}"`;
      }

      if (matches.length === 0) {
        grid.innerHTML = `<p class="text-muted" style="grid-column:1/-1;padding:12px 0;">No matching styles found. Try "Oversized", "Women", "Men", or "Graphic".</p>`;
        return;
      }
      grid.innerHTML = matches.slice(0, 4).map(window.BCUI.createProductCardHTML).join('');
      window.BCUI.refresh3DReveals?.();
    }

    input.addEventListener('input', runSearch);
    clearBtn?.addEventListener('click', () => {
      input.value = '';
      runSearch();
      input.focus();
    });
  }

  function createEditorialMosaicTileHTML(product, variantClass) {
    const img = product.images[0] || window.BCData.FALLBACK_IMG;
    const price = product.discountPrice || product.price;
    const inWish = window.BCStore.isInWishlist(product.id);
    const defaultColor = product.colors?.[0]?.name || '';

    return `
      <article class="na-mosaic-tile ${variantClass} editorial-tile-3d">
        <a href="product.html?id=${product.id}" class="na-mosaic-media" aria-label="View ${product.name}">
          <img src="${img}" alt="${product.name}" loading="lazy" onerror="this.src='${window.BCData.FALLBACK_IMG}'" />
        </a>
        <div class="na-mosaic-bar">
          <div>
            <span class="na-mosaic-cat">${product.category}</span>
            <a href="product.html?id=${product.id}" class="na-mosaic-name">${product.name}</a>
            <span class="na-mosaic-price">${window.BCData.formatINR(price)}</span>
          </div>
          <div class="na-mosaic-actions">
            <button type="button" class="wishlist-card-btn ${inWish ? 'is-active' : ''}" data-wish-toggle="${product.id}" aria-label="Save ${product.name} to wishlist" style="position:static;">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-quick-add="${product.id}" data-swatch-color="${defaultColor}" style="padding:8px 12px;font-size:0.7rem;">Add</button>
          </div>
        </div>
      </article>
    `;
  }

  function initHomepage() {
    // New Arrivals Magazine Mosaic (Left: Lead + 2-Photo Editorial Duo, Right: 3 Asymmetric Tiles)
    const naMosaic = document.getElementById('home-new-arrivals-mosaic');
    if (naMosaic) {
      const items = window.BCData.getNewArrivals().slice(0, 4);
      if (items.length >= 4) {
        naMosaic.innerHTML = `
          <div class="na-mosaic-lead-col">
            ${createEditorialMosaicTileHTML(items[0], 'na-mosaic-tile--lead')}
            <div class="na-left-editorial-duo">
              <a href="men.html" class="na-duo-tile editorial-tile-3d">
                <img src="assets/images/banners/regular-editorial.jpg" alt="Men's New Season Tailored T-Shirt" loading="lazy" />
                <span class="na-duo-label">Men's New Season</span>
              </a>
              <a href="women.html" class="na-duo-tile editorial-tile-3d">
                <img src="assets/images/women/w-6.jpg" alt="Women's New Season Relaxed T-Shirt" loading="lazy" />
                <span class="na-duo-label">Women's New Season</span>
              </a>
            </div>
          </div>
          <div class="na-mosaic-subgrid">
            ${createEditorialMosaicTileHTML(items[1], 'na-mosaic-tile--wide')}
            ${createEditorialMosaicTileHTML(items[2], 'na-mosaic-tile--compact')}
            ${createEditorialMosaicTileHTML(items[3], 'na-mosaic-tile--compact')}
          </div>
        `;
      }
    }

    const carouselTrack = document.getElementById('new-arrivals-track');
    if (carouselTrack) {
      const newItems = window.BCData.getNewArrivals();
      carouselTrack.innerHTML = newItems.map(window.BCUI.createProductCardHTML).join('');

      document.getElementById('carousel-prev')?.addEventListener('click', () => {
        carouselTrack.scrollBy({ left: -340, behavior: 'smooth' });
      });
      document.getElementById('carousel-next')?.addEventListener('click', () => {
        carouselTrack.scrollBy({ left: 340, behavior: 'smooth' });
      });
    }

    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      let submittedHome = false;
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (submittedHome) return;
        const emailInput = document.getElementById('newsletter-email');
        const msgEl = document.getElementById('newsletter-msg');
        const email = emailInput.value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          msgEl.style.color = '#E7A18C';
          msgEl.textContent = 'Please enter a valid email address.';
          return;
        }
        submittedHome = true;
        try {
          localStorage.setItem('bc_newsletter_v1', email);
          sessionStorage.setItem('bc_nl_popup_seen_v1', '1');
        } catch (err) {}
        msgEl.style.color = '#C8A878';
        msgEl.textContent = 'Email saved locally for demo preview.';
        emailInput.value = '';
      });
    }
  }

  function initRecommendationGrids() {
    document.querySelectorAll('[data-recommend-category]').forEach((grid) => {
      const cat = grid.dataset.recommendCategory;
      const limit = Number(grid.dataset.recommendLimit) || 4;
      let pool = cat === 'All'
        ? window.BCData.PRODUCTS
        : window.BCData.PRODUCTS.filter((p) => p.category === cat);
      if (cat === 'ExcludeOversized') {
        pool = window.BCData.PRODUCTS.filter((p) => p.category !== 'Oversized T-shirts');
      } else if (cat === 'ExcludeRegular') {
        pool = window.BCData.PRODUCTS.filter((p) => p.category !== 'Regular Fit T-shirts');
      } else if (cat === 'ExcludeGraphic') {
        pool = window.BCData.PRODUCTS.filter((p) => p.category !== 'Graphic T-shirts');
      } else if (cat === 'ExcludeEssential') {
        pool = window.BCData.PRODUCTS.filter((p) => p.category !== 'Essential T-shirts');
      }
      grid.innerHTML = pool.slice(0, limit).map(window.BCUI.createProductCardHTML).join('');
    });
  }

  function initHomeFAQ() {
    const accordion = document.getElementById('home-faq-accordion');
    if (!accordion) return;

    const items = accordion.querySelectorAll('.faq-home-item');
    items.forEach((item) => {
      const trigger = item.querySelector('.faq-home-trigger');
      const icon = item.querySelector('.faq-home-icon');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');

        // Keep only one answer open at a time
        items.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-home-trigger')?.setAttribute('aria-expanded', 'false');
          const otherIcon = other.querySelector('.faq-home-icon');
          if (otherIcon) otherIcon.textContent = '+';
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          if (icon) icon.textContent = '−';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.BCUI.init();
    initHeroSearch();
    initHomepage();
    initHomeFAQ();
    initRecommendationGrids();
    window.BCShop?.initShopPage();
    window.BCProduct?.initProductPage();
    window.BCFlows?.initWishlistPage();
    window.BCFlows?.initCartPage();
    window.BCFlows?.initCheckoutPage();
    window.BCAccount?.initAuthPages();
    window.BCAccount?.initAccountPage();
    window.BCAccount?.initOrdersPage();
    window.BCAccount?.initSupportPages();
    window.BCUI.refresh3DReveals?.();
    window.BCMotion?.init();
  });
})(window, document);
