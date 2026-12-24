/* ==========================================================================
   BANIYA COLLECTION — PRODUCT DETAILS PAGE
   Dynamic loading by ?id=, gallery thumbnails, zoom, colour/size, reviews,
   related & recently viewed products.
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initProductPage() {
    const mount = document.getElementById('pdp-mount');
    if (!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || window.BCData.PRODUCTS[0].id;
    const product = window.BCData.getProductById(id) || window.BCData.PRODUCTS[0];

    document.title = `${product.name} — BANIYA COLLECTION`;
    window.BCStore.addRecentlyViewed(product.id);

    const breadcrumbName = document.getElementById('pdp-breadcrumb-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    let selectedColor = product.colors[0] ? product.colors[0].name : 'Default';
    let selectedSize = null;
    let qty = 1;

    const priceHtml = product.discountPrice
      ? `<span style="font-size:1.35rem;font-weight:600;">${window.BCData.formatINR(product.discountPrice)}</span>
         <span class="price-compare" style="font-size:0.95rem;margin-left:10px;">${window.BCData.formatINR(product.price)}</span>`
      : `<span style="font-size:1.35rem;font-weight:600;">${window.BCData.formatINR(product.price)}</span>`;

    const thumbsHtml = product.images
      .map(
        (img, i) => `
        <button type="button" class="pdp-thumb ${i === 0 ? 'is-active' : ''}" data-pdp-thumb="${img}">
          <img src="${img}" alt="${product.name} view ${i + 1}" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
        </button>
      `
      )
      .join('');

    mount.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-thumbs">${thumbsHtml}</div>
          <div class="pdp-main-image" id="pdp-zoom-box">
            <img src="${product.images[0]}" alt="${product.name}" id="pdp-main-img" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
          </div>
        </div>

        <div class="pdp-info">
          <span class="eyebrow">${product.category} &middot; ${product.stockStatus}</span>
          <h1 class="heading-lg" style="margin-bottom:10px;">${product.name}</h1>
          <div style="margin-bottom:18px;">${priceHtml}</div>
          <p class="text-muted" style="margin-bottom:16px;">${product.description}</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">
            <span class="spec-pill">${product.gender}</span>
            <span class="spec-pill">${product.category}</span>
            <span class="spec-pill">True to Size</span>
          </div>

          <div style="margin-bottom:18px;">
            <div class="form-label" style="margin-bottom:8px;">Colour: <strong id="pdp-color-label">${selectedColor}</strong></div>
            <div class="product-swatches">
              ${product.colors
                .map(
                  (c, idx) =>
                    `<button type="button" class="swatch-dot ${idx === 0 ? 'is-active' : ''}" data-pdp-color="${c.name}" style="width:22px;height:22px;background:${c.hex};" aria-label="${c.name}"></button>`
                )
                .join('')}
            </div>
          </div>

          <div style="margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="form-label">Select Size <span style="color:#E52335;">*</span></span>
              <a href="size-guide.html" class="text-link" style="font-size:0.7rem;">Size Guide</a>
            </div>
            <div class="size-pills">
              ${product.sizes
                .map(
                  (s) =>
                    `<button type="button" class="size-pill" data-pdp-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
            <div class="form-error" id="pdp-size-error" style="margin-top:8px;"></div>
          </div>

          <div style="margin-bottom:22px;">
            <div class="form-label" style="margin-bottom:8px;">Quantity</div>
            <div class="cart-qty-control" style="height:42px;">
              <button type="button" id="pdp-qty-dec" style="width:40px;">&minus;</button>
              <span id="pdp-qty-val" style="min-width:40px;">1</span>
              <button type="button" id="pdp-qty-inc" style="width:40px;">+</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px;">
            <button type="button" class="btn btn-primary" id="pdp-add-cart">Add to Cart</button>
            <button type="button" class="btn btn-sale" id="pdp-buy-now">Buy Now</button>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <button type="button" class="btn btn-secondary" id="pdp-wishlist-btn">
              ${window.BCStore.isInWishlist(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist'}
            </button>
            <a href="shop.html" class="btn btn-secondary">Continue Shopping</a>
          </div>

          <div class="demo-notice" style="margin-top:20px;margin-bottom:0;">
            Complimentary shipping on orders above ₹999. Sample demo product details &amp; pricing.
          </div>

          <div class="pdp-accordion">
            <div class="accordion-item is-open">
              <button type="button" class="accordion-trigger">Fabric &amp; Craftsmanship <span>&minus;</span></button>
              <div class="accordion-panel">${product.fabric}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger">Care Instructions <span>+</span></button>
              <div class="accordion-panel">${product.care}</div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger">Delivery &amp; Returns (Demo) <span>+</span></button>
              <div class="accordion-panel">Standard dispatch in 2–4 business days (demo placeholder). 14-day unworn exchange policy. See <a href="shipping-policy.html" style="text-decoration:underline;">Shipping Policy</a>.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Thumbnail switching
    const mainImg = document.getElementById('pdp-main-img');
    mount.querySelectorAll('[data-pdp-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mainImg.src = btn.dataset.pdpThumb;
        mount.querySelectorAll('[data-pdp-thumb]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    // Color & Size
    mount.querySelectorAll('[data-pdp-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.pdpColor;
        document.getElementById('pdp-color-label').textContent = selectedColor;
        mount.querySelectorAll('[data-pdp-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    mount.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.pdpSize;
        mount.querySelectorAll('[data-pdp-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const err = document.getElementById('pdp-size-error');
        if (err) err.textContent = '';
      });
    });

    // Qty
    document.getElementById('pdp-qty-dec').addEventListener('click', () => {
      if (qty > 1) qty--;
      document.getElementById('pdp-qty-val').textContent = qty;
    });
    document.getElementById('pdp-qty-inc').addEventListener('click', () => {
      qty++;
      document.getElementById('pdp-qty-val').textContent = qty;
    });

    function ensureSizeSelected() {
      if (!selectedSize) {
        const err = document.getElementById('pdp-size-error');
        if (err) err.textContent = 'Please select a size before continuing.';
        window.BCUI.showToast('Please select a size');
        return false;
      }
      return true;
    }

    // Add to Cart / Buy Now / Wishlist
    document.getElementById('pdp-add-cart').addEventListener('click', () => {
      if (!ensureSizeSelected()) return;
      window.BCStore.addToCart(product.id, selectedSize, selectedColor, qty);
      window.BCUI.openCartDrawer();
      window.BCUI.showToast('Added to shopping bag');
    });

    document.getElementById('pdp-buy-now').addEventListener('click', () => {
      if (!ensureSizeSelected()) return;
      window.BCStore.addToCart(product.id, selectedSize, selectedColor, qty);
      window.location.href = 'checkout.html';
    });

    const wishBtn = document.getElementById('pdp-wishlist-btn');
    wishBtn.addEventListener('click', () => {
      const saved = window.BCStore.toggleWishlist(product.id);
      wishBtn.textContent = saved ? 'Saved in Wishlist' : 'Add to Wishlist';
      window.BCUI.updateCounters?.();
      window.BCUI.showToast(saved ? 'Saved to wishlist' : 'Removed from wishlist');
    });

    window.addEventListener('bc:store-updated', (e) => {
      if (e.detail?.topic === 'wishlist' && wishBtn) {
        wishBtn.textContent = window.BCStore.isInWishlist(product.id) ? 'Saved in Wishlist' : 'Add to Wishlist';
      }
    });

    // Accordions
    mount.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.toggle('is-open');
        trigger.querySelector('span').textContent = isOpen ? '−' : '+';
      });
    });

    // Reviews
    const reviewsMount = document.getElementById('pdp-reviews-mount');
    if (reviewsMount) {
      const reviews = product.reviews && product.reviews.length
        ? product.reviews
        : [{ author: 'Verified Demo Customer', rating: 5, text: 'Sample review: Exceptional fabric weight and clean minimalist finish.' }];
      reviewsMount.innerHTML = reviews
        .map(
          (r) => `
          <div class="review-card">
            <div>
              <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
              <p class="review-quote" style="margin-top:8px;">"${r.text}"</p>
            </div>
            <div class="review-author">${r.author} &middot; Demo Review</div>
          </div>
        `
        )
        .join('');
    }

    // Related products
    const relatedMount = document.getElementById('pdp-related-mount');
    if (relatedMount) {
      const related = window.BCData.PRODUCTS.filter(
        (p) => p.category === product.category && p.id !== product.id
      ).slice(0, 4);
      relatedMount.innerHTML = related.map(window.BCUI.createProductCardHTML).join('');
    }

    // Recently viewed
    const recentMount = document.getElementById('pdp-recent-mount');
    if (recentMount) {
      const recentIds = window.BCStore.getRecentlyViewed().filter((rid) => rid !== product.id);
      const recentProducts = recentIds.map(window.BCData.getProductById).filter(Boolean).slice(0, 4);
      if (recentProducts.length) {
        recentMount.innerHTML = recentProducts.map(window.BCUI.createProductCardHTML).join('');
      } else {
        document.getElementById('pdp-recent-section')?.style.setProperty('display', 'none');
      }
    }
  }

  window.BCProduct = { initProductPage };
})(window, document);
