/* ==========================================================================
   BANIYA COLLECTION — SHARED UI SHELL & INTERACTIONS
   Injects Announcement Bar, Sticky Header, Mobile Drawer, Search Overlay,
   Cart Drawer, Quick View Modal, Footer, Product Card Renderer & Toast.
   ========================================================================== */

(function (window, document) {
  'use strict';

  const THEME_KEY = 'bc_theme_v1';

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      btn.innerHTML = next === 'dark'
        ? `${ICONS.sun}<span class="theme-toggle-label">Light</span>`
        : `${ICONS.moon}<span class="theme-toggle-label">Dark</span>`;
    }
  }

  // Apply saved theme immediately on script parse
  applyTheme(getSavedTheme());

  const NAV_LINKS = [
    { label: 'Home', href: 'index.html' },
    { label: 'Men', href: 'men.html' },
    { label: 'Women', href: 'women.html' },
    { label: 'Collections', href: 'shop.html' },
    { label: 'New Arrivals', href: 'new-arrivals.html' },
    { label: 'Sale', href: 'sale.html' }
  ];

  const ICONS = {
    search: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7.5"/><path d="M20 20l-4.2-4.2"/></svg>`,
    user: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"><path d="M18 6L6 18M6 6l12 12"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
  };

  function currentFile() {
    const path = window.location.pathname.split('/').pop();
    return path || 'index.html';
  }

  function showToast(message) {
    let container = document.getElementById('bc-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'bc-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  function renderHeader() {
    const activePage = currentFile();
    const navHtml = NAV_LINKS.map((item) => {
      if (item.label === 'Collections') {
        return `
          <li class="nav-item-has-mega" id="nav-mega-collections">
            <a href="${item.href}" class="nav-link ${activePage === item.href ? 'is-active' : ''}">${item.label}</a>
            <button type="button" class="nav-mega-toggle" id="collections-mega-toggle" aria-expanded="false" aria-controls="collections-mega-menu" aria-label="Toggle Collections Menu">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="mega-menu-dropdown" id="collections-mega-menu" role="menu" aria-label="Collections Menu">
              <div>
                <div class="mega-menu-col-title">Men's Edit</div>
                <div class="mega-menu-links">
                  <a href="men.html">All Men's Collection</a>
                  <a href="oversized.html">Oversized T-Shirts</a>
                  <a href="regular-fit.html">Regular Fit T-Shirts</a>
                  <a href="graphic-tees.html">Graphic T-Shirts</a>
                  <a href="essentials.html">Casual Essentials</a>
                </div>
              </div>
              <div>
                <div class="mega-menu-col-title">Women's &amp; Featured</div>
                <div class="mega-menu-links">
                  <a href="women.html">All Women's Collection</a>
                  <a href="new-arrivals.html">New Arrivals</a>
                  <a href="sale.html">Archive &amp; Season Sale</a>
                  <a href="size-guide.html">Size &amp; Fit Guide</a>
                </div>
              </div>
            </div>
          </li>
        `;
      }
      return `<li><a href="${item.href}" class="nav-link ${activePage === item.href ? 'is-active' : ''}">${item.label}</a></li>`;
    }).join('');

    const mobileNavHtml = NAV_LINKS.map(
      (item) => `<a href="${item.href}">${item.label}</a>`
    ).join('');

    const headerTarget = document.getElementById('site-header-mount');
    if (!headerTarget) return;

    const currentTheme = getSavedTheme();
    const themeIcon = currentTheme === 'dark' ? ICONS.sun : ICONS.moon;
    const themeText = currentTheme === 'dark' ? 'Light' : 'Dark';

    headerTarget.innerHTML = `
      <div class="announcement-bar">
        <span>COMPLIMENTARY DELIVERY &mdash; ON ORDERS ABOVE &#8377;999</span>
      </div>
      <header class="site-header" id="site-header">
        <div class="container">
          <div class="header-main">
            <div class="header-left">
              <button type="button" class="icon-btn mobile-menu-btn" id="open-mobile-nav" aria-label="Open menu">
                ${ICONS.menu}
              </button>
              <a href="index.html" class="header-logo">BANIYA COLLECTION</a>
            </div>

            <nav class="header-nav" aria-label="Primary navigation">
              <ul class="nav-list">${navHtml}</ul>
            </nav>

            <div class="header-right">
              <button type="button" class="theme-toggle-btn" id="theme-toggle-btn" aria-label="Toggle theme">
                ${themeIcon}<span class="theme-toggle-label">${themeText}</span>
              </button>
              <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search products">
                ${ICONS.search}
              </button>
              <a href="login.html" class="icon-btn" aria-label="Create Account or Sign In">${ICONS.user}</a>
              <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">
                ${ICONS.heart}
                <span class="badge-count is-empty" id="header-wishlist-count">0</span>
              </a>
              <button type="button" class="icon-btn" id="open-cart-btn" aria-label="Shopping bag">
                ${ICONS.bag}
                <span class="badge-count is-empty" id="header-cart-count">0</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Backdrop -->
      <div class="backdrop" id="ui-backdrop"></div>

      <!-- Mobile Navigation Drawer -->
      <aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile navigation">
        <div class="mobile-nav-header">
          <span class="heading-serif" style="letter-spacing:0.14em;font-size:1rem;">BANIYA COLLECTION</span>
          <button type="button" class="icon-btn" id="close-mobile-nav" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <div class="mobile-nav-links">${mobileNavHtml}</div>
        <div class="mobile-nav-footer">
          <a href="login.html">Create Account / Sign In</a>
          <a href="account.html">My Account</a>
          <a href="wishlist.html">Wishlist</a>
          <a href="cart.html">Shopping Bag</a>
          <a href="orders.html">My Orders</a>
          <a href="contact.html">Customer Support</a>
        </div>
      </aside>

      <!-- Search Overlay -->
      <div class="search-overlay" id="search-overlay" role="dialog" aria-label="Search catalog">
        <div class="container">
          <div class="search-bar-wrap">
            ${ICONS.search}
            <input type="search" id="global-search-input" class="search-input" placeholder="Search for oversized tees, Supima crew, graphic..." autocomplete="off" />
            <button type="button" class="icon-btn" id="close-search-btn" aria-label="Close search">${ICONS.close}</button>
          </div>
          <div id="global-search-results" class="search-results-grid"></div>
        </div>
      </div>

      <!-- Slide-In Cart Drawer -->
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping bag">
        <div class="drawer-header">
          <h2 class="drawer-title">Shopping Bag (<span id="drawer-cart-count">0</span>)</h2>
          <button type="button" class="icon-btn" id="close-cart-btn" aria-label="Close bag">${ICONS.close}</button>
        </div>
        <div class="drawer-shipping-bar" id="drawer-shipping-bar">
          Complimentary shipping on orders above ₹999
        </div>
        <div class="drawer-body" id="cart-drawer-body"></div>
        <div class="drawer-footer" id="cart-drawer-footer"></div>
      </aside>

      <!-- Quick View Modal -->
      <div class="modal" id="quick-view-modal" role="dialog" aria-modal="true" aria-label="Quick view">
        <div class="modal-card" id="quick-view-content"></div>
      </div>
    `;
  }

  function renderFooter() {
    const footerTarget = document.getElementById('site-footer-mount');
    if (!footerTarget) return;

    footerTarget.innerHTML = `
      <footer class="site-footer">
        <div class="footer-campaign-strip">
          <img src="assets/images/banners/brand-editorial.jpg" alt="Baniya Collection — The Art of Everyday Style" loading="lazy" />
          <div class="footer-campaign-overlay"></div>
          <div class="footer-campaign-caption">
            <span class="footer-campaign-rule" aria-hidden="true"></span>
            <span class="footer-campaign-text">THE ART OF EVERYDAY STYLE</span>
            <span class="footer-campaign-rule" aria-hidden="true"></span>
          </div>
        </div>

        <div class="container footer-inner">
          <div class="footer-main-split">
            <div class="footer-brand-col">
              <div class="footer-brand-title">BANIYA COLLECTION</div>
              <div class="footer-brand-tagline">Everyday Style. Elevated Fit.</div>
              <p class="footer-brand-desc">
                Discover thoughtfully designed T-shirts that bring comfort, confidence and effortless style to everyday dressing.
              </p>
              <div class="footer-socials" aria-label="Social Media">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" title="Pinterest">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg>
                </a>
              </div>
            </div>

            <div class="footer-newsletter-col">
              <h3 class="footer-newsletter-heading">A LITTLE STYLE IN YOUR INBOX</h3>
              <p class="footer-newsletter-copy">
                Be the first to discover new arrivals, exclusive edits and special updates.
              </p>
              <form class="footer-newsletter-form" id="footer-newsletter-form" novalidate>
                <input type="email" id="footer-newsletter-email" placeholder="Enter your email address" aria-label="Newsletter email address" required />
                <button type="submit">Subscribe</button>
              </form>
              <div class="footer-newsletter-msg" id="footer-newsletter-msg"></div>
            </div>
          </div>

          <div class="footer-nav-columns">
            <div class="footer-nav-col">
              <h3 class="footer-col-title">SHOP</h3>
              <ul class="footer-links">
                <li><a href="men.html">Men</a></li>
                <li><a href="women.html">Women</a></li>
                <li><a href="new-arrivals.html">New Arrivals</a></li>
                <li><a href="index.html#bestsellers-section">Best Sellers</a></li>
                <li><a href="sale.html">Sale</a></li>
              </ul>
            </div>
            <div class="footer-nav-col">
              <h3 class="footer-col-title">CUSTOMER CARE</h3>
              <ul class="footer-links">
                <li><a href="contact.html">Contact</a></li>
                <li><a href="faq.html">FAQs</a></li>
                <li><a href="shipping-policy.html">Shipping</a></li>
                <li><a href="return-policy.html">Returns</a></li>
              </ul>
            </div>
            <div class="footer-nav-col">
              <h3 class="footer-col-title">QUICK LINKS</h3>
              <ul class="footer-links">
                <li><a href="wishlist.html">Wishlist</a></li>
                <li><a href="cart.html">Shopping Cart</a></li>
                <li><a href="account.html">My Account</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Baniya Collection</span>
            <div class="footer-legal-links">
              <a href="privacy-policy.html">Privacy Policy</a>
              <span class="footer-sep" aria-hidden="true">&middot;</span>
              <a href="terms.html">Terms &amp; Conditions</a>
              <span class="footer-sep" aria-hidden="true">&middot;</span>
              <a href="return-policy.html">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    const footerForm = document.getElementById('footer-newsletter-form');
    if (footerForm) {
      footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailEl = document.getElementById('footer-newsletter-email');
        const msgEl = document.getElementById('footer-newsletter-msg');
        const email = emailEl ? emailEl.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (msgEl) {
            msgEl.style.color = '#E7A18C';
            msgEl.textContent = 'Please enter a valid email address.';
          }
          return;
        }
        try {
          localStorage.setItem('bc_newsletter_v1', email);
        } catch (err) {}
        if (msgEl) {
          msgEl.style.color = '#C8A878';
          msgEl.textContent = 'Email saved locally for demo preview.';
        }
        if (emailEl) emailEl.value = '';
        showToast('Saved for newsletter preview');
      });
    }
  }

  function updateCounters() {
    const cartCount = window.BCStore.getCartCount();
    const wishCount = window.BCStore.getWishlist().length;

    const cartBadge = document.getElementById('header-cart-count');
    const wishBadge = document.getElementById('header-wishlist-count');
    const drawerCount = document.getElementById('drawer-cart-count');

    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.toggle('is-empty', cartCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.classList.toggle('is-empty', wishCount === 0);
    }
    document.querySelectorAll('[data-wish-toggle]').forEach((btn) => {
      const active = window.BCStore.isInWishlist(btn.dataset.wishToggle);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (drawerCount) {
      drawerCount.textContent = cartCount;
    }
  }

  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const bar = document.getElementById('drawer-shipping-bar');
    if (!body || !footer) return;

    const cart = window.BCStore.getCart();
    const subtotal = window.BCStore.getCartSubtotal();

    if (bar) {
      if (subtotal >= 999) {
        bar.textContent = 'You have unlocked Complimentary Shipping.';
      } else {
        const diff = 999 - subtotal;
        bar.textContent = `Add ${window.BCData.formatINR(diff)} more for Complimentary Shipping`;
      }
    }

    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;">
          <p class="heading-serif" style="font-size:1.2rem;margin-bottom:8px;">Your bag is empty</p>
          <p class="text-muted" style="font-size:0.875rem;margin-bottom:24px;">Explore our curated collection of luxury everyday tees.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Continue Shopping</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = cart
      .map((item, idx) => {
        const p = window.BCData.getProductById(item.id);
        if (!p) return '';
        const unitPrice = p.discountPrice || p.price;
        return `
          <div class="cart-item-row">
            <img src="${p.images[0]}" alt="${p.name}" class="cart-item-img" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
            <div class="cart-item-meta">
              <div>
                <a href="product.html?id=${p.id}" style="font-family:var(--font-sans);font-weight:600;font-size:0.95rem;display:block;margin-bottom:2px;">${p.name}</a>
                <div class="text-muted" style="font-size:0.75rem;">${item.color} &middot; Size ${item.size}</div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;">
                <div class="cart-qty-control">
                  <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <div style="display:flex;align-items:center;gap:12px;">
                  <span style="font-size:0.875rem;font-weight:500;">${window.BCData.formatINR(unitPrice * item.qty)}</span>
                  <button type="button" data-cart-rem="${idx}" style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted);text-decoration:underline;">Remove</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    footer.innerHTML = `
      <div class="summary-row" style="margin-bottom:14px;">
        <span>Subtotal</span>
        <span style="font-weight:600;">${window.BCData.formatINR(subtotal)}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <a href="cart.html" class="btn btn-secondary btn-sm">View Bag</a>
        <a href="checkout.html" class="btn btn-primary btn-sm">Checkout</a>
      </div>
    `;
  }

  function createProductCardHTML(product) {
    const inWish = window.BCStore.isInWishlist(product.id);
    const primaryImg = product.images[0] || window.BCData.FALLBACK_IMG;
    const priceHtml = product.discountPrice
      ? `<span class="price-current">${window.BCData.formatINR(product.discountPrice)}</span>
         <span class="price-compare">${window.BCData.formatINR(product.price)}</span>`
      : `<span class="price-current">${window.BCData.formatINR(product.price)}</span>`;

    const discountPct = product.discountPrice && product.discountPrice < product.price
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

    let badgeHtml = '';
    if (discountPct > 0) {
      badgeHtml = `<span class="product-badge badge-gold badge-sale">-${discountPct}% SALE</span>`;
    } else if (product.badge) {
      badgeHtml = `<span class="product-badge ${product.badge === 'New' ? 'badge-gold' : ''}">${product.badge}</span>`;
    }

    const swatchesHtml = (product.colors || [])
      .map(
        (c, idx) =>
          `<button type="button" class="swatch-dot ${idx === 0 ? 'is-active' : ''}" title="${c.name}" aria-label="Color ${c.name}" style="background-color:${c.hex};" data-swatch-color="${c.name}"></button>`
      )
      .join('');

    const isSalePage = currentFile() === 'sale.html';
    const viewLabel = isSalePage ? 'View Deal' : 'View Product';
    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-media">
          ${badgeHtml}
          <button type="button" class="wishlist-card-btn ${inWish ? 'is-active' : ''}" data-wish-toggle="${product.id}" aria-label="Toggle wishlist">
            ${ICONS.heart}
          </button>
          <img src="${primaryImg}" alt="${product.name}" class="img-primary" loading="lazy" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
          <div class="product-card-actions">
            <button type="button" class="quick-add-btn" data-quick-add="${product.id}">Add to Cart</button>
            <a href="product.html?id=${product.id}" class="quick-view-btn">${viewLabel}</a>
          </div>
        </div>
        <div class="product-card-info">
          <span class="product-card-category">${product.category}</span>
          <a href="product.html?id=${product.id}" class="product-card-title">${product.name}</a>
          <div class="product-card-price">${priceHtml}</div>
          <div class="product-swatches">${swatchesHtml}</div>
        </div>
      </article>
    `;
  }

  function openQuickView(productId) {
    const p = window.BCData.getProductById(productId);
    const modal = document.getElementById('quick-view-modal');
    const content = document.getElementById('quick-view-content');
    if (!p || !modal || !content) return;

    let selectedSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
    let selectedColor = p.colors[0] ? p.colors[0].name : 'Default';

    const priceHtml = p.discountPrice
      ? `<strong>${window.BCData.formatINR(p.discountPrice)}</strong> <span class="price-compare" style="margin-left:8px;">${window.BCData.formatINR(p.price)}</span>`
      : `<strong>${window.BCData.formatINR(p.price)}</strong>`;

    content.innerHTML = `
      <button type="button" class="modal-close" id="close-qv-btn" aria-label="Close quick view">${ICONS.close}</button>
      <div style="background:var(--bg-secondary);aspect-ratio:3/4;">
        <img src="${p.images[0]}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
      </div>
      <div style="padding:32px;display:flex;flex-direction:column;justify-content:center;">
        <span class="eyebrow">${p.category}</span>
        <h3 class="heading-md" style="margin-bottom:8px;">${p.name}</h3>
        <div style="margin-bottom:14px;font-size:1.05rem;">${priceHtml}</div>
        <p class="text-muted" style="font-size:0.875rem;margin-bottom:18px;">${p.description}</p>
        <div style="margin-bottom:14px;">
          <div class="form-label" style="margin-bottom:6px;">Colour: <span id="qv-color-label">${selectedColor}</span></div>
          <div class="product-swatches">
            ${p.colors
              .map(
                (c, i) =>
                  `<button type="button" class="swatch-dot ${i === 0 ? 'is-active' : ''}" data-qv-color="${c.name}" style="width:20px;height:20px;background:${c.hex};"></button>`
              )
              .join('')}
          </div>
        </div>
        <div style="margin-bottom:20px;">
          <div class="form-label" style="margin-bottom:6px;">Size</div>
          <div class="size-pills">
            ${p.sizes
              .map(
                (s) =>
                  `<button type="button" class="size-pill ${s === selectedSize ? 'is-active' : ''}" data-qv-size="${s}">${s}</button>`
              )
              .join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button type="button" class="btn btn-primary btn-full" id="qv-add-cart">Add to Bag</button>
          <a href="product.html?id=${p.id}" class="btn btn-secondary btn-full">View Full Details</a>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.qvColor;
        content.querySelectorAll('[data-qv-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.getElementById('qv-color-label').textContent = selectedColor;
      });
    });

    content.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.qvSize;
        content.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    document.getElementById('qv-add-cart').addEventListener('click', () => {
      window.BCStore.addToCart(p.id, selectedSize, selectedColor, 1);
      closeAllOverlays();
      openCartDrawer();
      showToast('Added to shopping bag');
    });

    document.getElementById('close-qv-btn').addEventListener('click', closeAllOverlays);

    document.getElementById('ui-backdrop').classList.add('is-open');
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeMegaMenu() {
    const megaItem = document.getElementById('nav-mega-collections');
    const toggleBtn = document.getElementById('collections-mega-toggle');
    if (megaItem) megaItem.classList.remove('is-open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAllOverlays() {
    closeMegaMenu();
    document.getElementById('ui-backdrop')?.classList.remove('is-open');
    document.getElementById('mobile-nav-drawer')?.classList.remove('is-open');
    document.getElementById('cart-drawer')?.classList.remove('is-open');
    document.getElementById('search-overlay')?.classList.remove('is-open');
    document.getElementById('quick-view-modal')?.classList.remove('is-open');
    document.getElementById('bc-nl-popup')?.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    window.BCMotion?.resumeScroll();
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    document.getElementById('ui-backdrop')?.classList.add('is-open');
    document.getElementById('cart-drawer')?.classList.add('is-open');
    document.body.classList.add('no-scroll');
    window.BCMotion?.pauseScroll();
  }

  function bindGlobalEvents() {
    // Sticky scroll state (passive)
    let headerScrolled = false;
    window.addEventListener(
      'scroll',
      () => {
        const nextScrolled = window.scrollY > 40;
        if (nextScrolled !== headerScrolled) {
          headerScrolled = nextScrolled;
          document.getElementById('site-header')?.classList.toggle('is-scrolled', nextScrolled);
        }
      },
      { passive: true }
    );

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const target = e.target;

      // Collections mega-menu toggle & click-outside close
      const megaToggle = target.closest('#collections-mega-toggle');
      if (megaToggle) {
        const megaItem = document.getElementById('nav-mega-collections');
        const willOpen = !megaItem?.classList.contains('is-open');
        megaItem?.classList.toggle('is-open', willOpen);
        megaToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        return;
      }
      if (!target.closest('#nav-mega-collections')) {
        closeMegaMenu();
      }

      // Close mobile drawer when navigating via any link inside it
      if (target.closest('#mobile-nav-drawer a[href]')) {
        closeAllOverlays();
      }

      // Theme toggle
      if (target.closest('#theme-toggle-btn')) {
        const next = getSavedTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        return;
      }

      // Mobile menu
      if (target.closest('#open-mobile-nav')) {
        closeAllOverlays();
        document.getElementById('ui-backdrop')?.classList.add('is-open');
        document.getElementById('mobile-nav-drawer')?.classList.add('is-open');
        document.body.classList.add('no-scroll');
        return;
      }
      if (target.closest('#close-mobile-nav') || target.id === 'ui-backdrop') {
        closeAllOverlays();
        return;
      }

      // Cart drawer open/close
      if (target.closest('#open-cart-btn')) {
        openCartDrawer();
        return;
      }
      if (target.closest('#close-cart-btn')) {
        closeAllOverlays();
        return;
      }

      // Search overlay
      if (target.closest('#open-search-btn')) {
        closeAllOverlays();
        document.getElementById('ui-backdrop')?.classList.add('is-open');
        document.getElementById('search-overlay')?.classList.add('is-open');
        document.body.classList.add('no-scroll');
        setTimeout(() => document.getElementById('global-search-input')?.focus(), 120);
        return;
      }
      if (target.closest('#close-search-btn')) {
        closeAllOverlays();
        return;
      }

      // Cart quantity controls inside drawer
      const decBtn = target.closest('[data-cart-dec]');
      if (decBtn) {
        window.BCStore.updateCartQty(Number(decBtn.dataset.cartDec), -1);
        return;
      }
      const incBtn = target.closest('[data-cart-inc]');
      if (incBtn) {
        window.BCStore.updateCartQty(Number(incBtn.dataset.cartInc), 1);
        return;
      }
      const remBtn = target.closest('[data-cart-rem]');
      if (remBtn) {
        window.BCStore.removeFromCart(Number(remBtn.dataset.cartRem));
        return;
      }

      // Wishlist toggle on product cards (instant localStorage update, no blur)
      const wishBtn = target.closest('[data-wish-toggle]');
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        const pid = wishBtn.dataset.wishToggle;
        const saved = window.BCStore.toggleWishlist(pid);
        document.querySelectorAll(`[data-wish-toggle="${pid}"]`).forEach((btn) => {
          btn.classList.toggle('is-active', saved);
          btn.setAttribute('aria-pressed', String(saved));
        });
        const parentCard = wishBtn.closest('.product-card');
        if (parentCard) parentCard.style.transform = '';
        wishBtn.blur();
        updateCounters();
        showToast(saved ? 'Saved to wishlist' : 'Removed from wishlist');
        return;
      }

      // Swatch dot selection on card
      const swatch = target.closest('.product-card .swatch-dot');
      if (swatch) {
        const card = swatch.closest('.product-card');
        card.querySelectorAll('.swatch-dot').forEach((s) => s.classList.remove('is-active'));
        swatch.classList.add('is-active');
        return;
      }

      // Quick Add on card
      const quickAdd = target.closest('[data-quick-add]');
      if (quickAdd) {
        const pid = quickAdd.dataset.quickAdd;
        const card = quickAdd.closest('.product-card');
        const activeSwatch = card?.querySelector('.swatch-dot.is-active');
        const color = activeSwatch ? activeSwatch.dataset.swatchColor : '';
        window.BCStore.addToCart(pid, 'M', color, 1);
        const origText = quickAdd.textContent;
        quickAdd.textContent = 'Added ✓';
        quickAdd.classList.add('is-added');
        setTimeout(() => {
          quickAdd.textContent = origText;
          quickAdd.classList.remove('is-added');
        }, 1200);
        const bagBtn = document.getElementById('open-cart-btn');
        if (bagBtn) {
          bagBtn.classList.remove('is-pulsing');
          void bagBtn.offsetWidth;
          bagBtn.classList.add('is-pulsing');
        }
        openCartDrawer();
        showToast('Added to shopping bag');
        return;
      }

      // Quick View on card
      const quickView = target.closest('[data-quick-view]');
      if (quickView) {
        openQuickView(quickView.dataset.quickView);
      }
    });

    // Live Search
    const searchInput = document.getElementById('global-search-input');
    const searchResults = document.getElementById('global-search-results');
    if (searchInput && searchResults) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchResults.innerHTML = '';
          return;
        }
        const matches = window.BCData.PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        ).slice(0, 4);

        if (matches.length === 0) {
          searchResults.innerHTML = `<p class="text-muted" style="grid-column:1/-1;padding:16px 0;">No products found matching "${searchInput.value}".</p>`;
          return;
        }
        searchResults.innerHTML = matches.map(createProductCardHTML).join('');
      });
    }

    // Store updates
    window.addEventListener('bc:store-updated', () => {
      updateCounters();
      renderCartDrawer();
    });

    // Escape closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });
  }

  const REDUCED_MOTION = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_DESKTOP_POINTER = () =>
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initPreloaderAndCurtain() {
    // Keep navigation instant without blocking curtain delays or preloader overlays
    const existingCurtain = document.getElementById('bc-page-curtain');
    if (existingCurtain) existingCurtain.remove();
  }

  function initMagneticButtons() {
    if (!IS_DESKTOP_POINTER() || REDUCED_MOTION()) return;

    const targets = document.querySelectorAll(
      '.hero-collage-actions .btn, .collection-hero-anim .btn, .poster-right-copy .btn, .bs-header .btn, .na-header .btn, .hero-actions .btn, .editorial-content .btn, .newsletter-form .btn'
    );
    targets.forEach((btn) => {
      let btnRaf = null;
      btn.addEventListener(
        'mousemove',
        (e) => {
          if (btnRaf) return;
          const cx = e.clientX;
          const cy = e.clientY;
          btnRaf = window.requestAnimationFrame(() => {
            btnRaf = null;
            const rect = btn.getBoundingClientRect();
            const dx = ((cx - rect.left) / rect.width - 0.5) * 10;
            const dy = ((cy - rect.top) / rect.height - 0.5) * 8;
            btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          });
        },
        { passive: true }
      );
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function init3DProductCards() {
    if (!IS_DESKTOP_POINTER() || REDUCED_MOTION()) return;

    let activeCard = null;
    let rafId = null;

    document.addEventListener(
      'mousemove',
      (e) => {
        const card = e.target.closest('.product-card');
        if (!card) {
          if (activeCard) {
            activeCard.style.transform = '';
            activeCard = null;
          }
          return;
        }

        if (activeCard && activeCard !== card) {
          activeCard.style.transform = '';
        }
        activeCard = card;

        if (rafId) return;
        const clientX = e.clientX;
        const clientY = e.clientY;
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          if (!activeCard) return;
          const rect = activeCard.getBoundingClientRect();
          const x = (clientX - rect.left) / rect.width;
          const y = (clientY - rect.top) / rect.height;
          const rotateY = (x - 0.5) * 4;
          const rotateX = (0.5 - y) * 4;
          activeCard.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
        });
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      if (activeCard) {
        activeCard.style.transform = '';
        activeCard = null;
      }
    });
  }

  function init3DEditorialImages() {
    if (REDUCED_MOTION() || !IS_DESKTOP_POINTER()) return;

    const selectors = [
      '.hero-media',
      '.editorial-media',
      '.banner-new-arrivals-media',
      '.split-banner-oversized-media',
      '.studio-header-regular-img',
      '.rf-editorial-banner-media',
      '.dark-editorial-graphic-img',
      '.editorial-split-feature-media'
    ];
    const frames = document.querySelectorAll(selectors.join(','));
    if (!frames.length) return;

    frames.forEach((frame) => {
      frame.classList.add('editorial-3d-frame');
      const img = frame.querySelector('img');
      if (img) img.classList.add('editorial-3d-img');

      let frameRaf = null;
      frame.addEventListener(
        'mousemove',
        (e) => {
          if (frameRaf) return;
          const clientX = e.clientX;
          const clientY = e.clientY;
          frameRaf = window.requestAnimationFrame(() => {
            frameRaf = null;
            const rect = frame.getBoundingClientRect();
            const x = (clientX - rect.left) / rect.width;
            const y = (clientY - rect.top) / rect.height;
            const ry = (x - 0.5) * 2.5;
            const rx = (0.5 - y) * 2.5;
            frame.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          });
        },
        { passive: true }
      );
      frame.addEventListener('mouseleave', () => {
        frame.style.transform = '';
      });
    });
  }

  let revealObserver = null;

  function initScrollReveal() {
    const sectionSelectors = [
      '.section-header',
      '.editorial-split-feature',
      '.editorial-banner',
      '.rf-editorial-banner',
      '.benefits-grid',
      '.newsletter-box',
      '.site-footer .footer-grid'
    ];
    document.querySelectorAll(sectionSelectors.join(',')).forEach((el) => {
      el.classList.add('reveal-3d');
    });

    const staggerContainers = [
      '.product-grid',
      '.collection-grid-editorial',
      '.reviews-grid',
      '.style-inspiration-grid',
      '.editorial-pillar-grid',
      '.category-pill-strip',
      '.insta-mosaic'
    ];
    document.querySelectorAll(staggerContainers.join(',')).forEach((container) => {
      Array.from(container.children).forEach((child, idx) => {
        child.classList.add('stagger-3d');
        child.style.transitionDelay = `${Math.min(idx * 60, 240)}ms`;
      });
    });

    const kineticSelectors = [
      '.section-header .heading-lg',
      '.editorial-content .heading-campaign',
      '.section-plum .heading-campaign'
    ];
    document.querySelectorAll(kineticSelectors.join(',')).forEach((el) => {
      el.classList.add('kinetic-heading');
    });

    const maskSelectors = [
      '.editorial-split-feature-media',
      '.collection-card-media',
      '.editorial-media',
      '.style-card-media'
    ];
    document.querySelectorAll(maskSelectors.join(',')).forEach((el) => {
      el.classList.add('img-mask-reveal');
    });

    const els = document.querySelectorAll('.reveal, .reveal-3d, .stagger-3d, .kinetic-heading, .img-mask-reveal');
    if (!els.length) return;

    if (REDUCED_MOTION() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }

    els.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  const WHATSAPP_NUMBER = (window.BC_CONFIG && window.BC_CONFIG.whatsappNumber) || '';

  function renderFloatingActions() {
    if (document.getElementById('bc-floating-actions')) return;

    const stack = document.createElement('div');
    stack.id = 'bc-floating-actions';
    stack.className = 'floating-actions-stack';
    stack.setAttribute('aria-label', 'Quick actions');

    stack.innerHTML = `
      <button type="button" class="fab-btn fab-back-top" id="fab-back-top" aria-label="Back to top" data-tooltip="Back to Top">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m18 15-6-6-6 6"/>
        </svg>
      </button>
      <a href="contact.html" class="fab-btn fab-support" id="fab-support" aria-label="Customer Support" data-tooltip="Customer Support">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
          <path d="M8 12h.01"/>
          <path d="M12 12h.01"/>
          <path d="M16 12h.01"/>
        </svg>
      </a>
      <button type="button" class="fab-btn fab-whatsapp" id="fab-whatsapp" aria-label="WhatsApp Support" data-tooltip="WhatsApp Support">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.9 9.9 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.77 14.02c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.12 1.02-2.42c.27-.29.59-.36.79-.36.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.33.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.3.15.49.22.56.34.07.12.07.7-.17 1.38z"/>
        </svg>
      </button>
    `;

    document.body.appendChild(stack);

    const backTopBtn = document.getElementById('fab-back-top');
    const whatsappBtn = document.getElementById('fab-whatsapp');

    function updateBackToTop() {
      if (!backTopBtn) return;
      backTopBtn.classList.toggle('is-visible', window.scrollY > 320);
    }

    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();

    backTopBtn?.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION() ? 'auto' : 'smooth'
      });
    });

    whatsappBtn?.addEventListener('click', () => {
      const configured = String((window.BC_CONFIG && window.BC_CONFIG.whatsappNumber) || WHATSAPP_NUMBER || '').replace(/\D/g, '');
      if (configured) {
        const msg = encodeURIComponent('Hello Baniya Collection, I would like assistance with my order/sizing.');
        window.open(`https://wa.me/${configured}?text=${msg}`, '_blank', 'noopener,noreferrer');
      } else {
        showToast('WhatsApp number not configured yet. Opening Customer Support.');
        setTimeout(() => {
          window.location.href = 'contact.html';
        }, 650);
      }
    });
  }

  function initNewsletterPopup() {
    if (document.getElementById('bc-nl-popup')) return;

    // Never interrupt cart, checkout, or account flows
    const blockedPages = ['cart.html', 'checkout.html', 'login.html', 'register.html', 'account.html', 'orders.html'];
    if (blockedPages.includes(currentFile())) return;

    try {
      if (localStorage.getItem('bc_newsletter_v1')) return;
      if (sessionStorage.getItem('bc_nl_popup_seen_v1') === '1') return;
    } catch (e) {}

    const overlay = document.createElement('div');
    overlay.id = 'bc-nl-popup';
    overlay.className = 'nl-popup-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Baniya Collection Private Client List');

    overlay.innerHTML = `
      <div class="nl-popup-card">
        <button type="button" class="nl-popup-close" id="bc-nl-popup-close" aria-label="Close popup">${ICONS.close}</button>
        <div class="nl-popup-media">
          <img src="assets/images/banners/oversized-campaign.jpg" alt="Baniya Collection Private Client List" loading="lazy" />
        </div>
        <div class="nl-popup-body">
          <div class="nl-popup-brand">BANIYA COLLECTION</div>
          <span class="nl-popup-label">PRIVATE CLIENT LIST</span>
          <h2 class="nl-popup-title">A BETTER FIT. A BETTER EXPERIENCE.</h2>
          <p class="nl-popup-desc">
            Join our list for first access to new collections, exclusive updates and special launches.
          </p>
          <form class="nl-popup-form" id="bc-nl-popup-form" novalidate>
            <input type="email" id="bc-nl-popup-email" placeholder="Enter your email address" aria-label="Email address" required />
            <button type="submit">JOIN THE LIST &rarr;</button>
          </form>
          <div class="nl-popup-msg" id="bc-nl-popup-msg"></div>
          <div class="nl-popup-foot">Stay connected with Baniya Collection.</div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    let opened = false;
    let submitted = false;
    let timerId = null;

    function markSeen() {
      try {
        sessionStorage.setItem('bc_nl_popup_seen_v1', '1');
      } catch (e) {}
    }

    function openPopup() {
      if (opened) return;
      // Do not interrupt if another overlay/drawer is open
      if (document.body.classList.contains('no-scroll')) return;
      opened = true;
      markSeen();
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      window.removeEventListener('scroll', onScrollTrigger);
      overlay.classList.add('is-open');
      document.body.classList.add('no-scroll');
      setTimeout(() => document.getElementById('bc-nl-popup-email')?.focus(), 140);
    }

    function closePopup() {
      overlay.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
      markSeen();
    }

    function onScrollTrigger() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && window.scrollY / docHeight >= 0.5) {
        openPopup();
      }
    }

    timerId = setTimeout(openPopup, 12000);
    window.addEventListener('scroll', onScrollTrigger, { passive: true });

    document.getElementById('bc-nl-popup-close')?.addEventListener('click', closePopup);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePopup();
    });

    const form = document.getElementById('bc-nl-popup-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitted) return;
      const emailEl = document.getElementById('bc-nl-popup-email');
      const msgEl = document.getElementById('bc-nl-popup-msg');
      const email = emailEl ? emailEl.value.trim() : '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (msgEl) {
          msgEl.style.color = '#E7A18C';
          msgEl.textContent = 'Please enter a valid email address.';
        }
        return;
      }

      submitted = true;
      try {
        localStorage.setItem('bc_newsletter_v1', email);
      } catch (err) {}
      if (msgEl) {
        msgEl.style.color = '#C8A878';
        msgEl.textContent = 'Email saved locally for demo preview.';
      }
      if (emailEl) emailEl.value = '';
      showToast('Saved locally for Private Client List (demo)');
      setTimeout(closePopup, 1100);
    });
  }

  window.BCUI = {
    init() {
      initPreloaderAndCurtain();
      renderHeader();
      renderFooter();
      renderFloatingActions();
      initNewsletterPopup();
      updateCounters();
      renderCartDrawer();
      bindGlobalEvents();
      window.BCStore.syncWishlistFromServer?.();
      initScrollReveal();
      init3DProductCards();
      init3DEditorialImages();
      initMagneticButtons();
    },
    refresh3DReveals: initScrollReveal,
    createProductCardHTML,
    showToast,
    openCartDrawer,
    updateCounters
  };
})(window, document);
