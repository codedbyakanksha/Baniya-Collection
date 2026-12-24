/* ==========================================================================
   BANIYA COLLECTION — WISHLIST, CART PAGE & DEMO CHECKOUT
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initWishlistPage() {
    const mount = document.getElementById('wishlist-page-mount');
    if (!mount) return;

    function render() {
      const ids = window.BCStore.getWishlist();
      const products = ids.map(window.BCData.getProductById).filter(Boolean);

      if (products.length === 0) {
        mount.innerHTML = `
          <div style="text-align:center;padding:64px 20px;background:var(--white);border:1px solid var(--border-light);">
            <h2 class="heading-md" style="margin-bottom:8px;">Your Wishlist is Empty</h2>
            <p class="text-muted" style="margin-bottom:24px;">Save your favourite BANIYA COLLECTION pieces while you browse.</p>
            <a href="shop.html" class="btn btn-primary">Continue Shopping <span class="btn-arrow">&rarr;</span></a>
          </div>
        `;
        return;
      }

      mount.innerHTML = `
        <div class="product-grid">
          ${products
            .map((p) => {
              const price = p.discountPrice || p.price;
              return `
                <article class="product-card">
                  <div class="product-card-media">
                    <a href="product.html?id=${p.id}">
                      <img src="${p.images[0]}" alt="${p.name}" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
                    </a>
                  </div>
                  <div class="product-card-info">
                    <span class="product-card-category">${p.category}</span>
                    <a href="product.html?id=${p.id}" class="product-card-title">${p.name}</a>
                    <div class="product-card-price">
                      <span class="price-current">${window.BCData.formatINR(price)}</span>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px;">
                      <button type="button" class="btn btn-primary btn-sm" data-move-cart="${p.id}">Move to Cart</button>
                      <button type="button" class="btn btn-secondary btn-sm" data-rem-wish="${p.id}">Remove from Wishlist</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
        <div style="margin-top:28px;text-align:center;">
          <a href="shop.html" class="btn btn-secondary">Continue Shopping <span class="btn-arrow">&rarr;</span></a>
        </div>
      `;

      mount.querySelectorAll('[data-move-cart]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.moveCart;
          window.BCStore.addToCart(id, 'M', '', 1);
          window.BCStore.removeFromWishlist(id);
          window.BCUI.showToast('Moved to shopping bag');
          render();
        });
      });

      mount.querySelectorAll('[data-rem-wish]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.BCStore.removeFromWishlist(btn.dataset.remWish);
          window.BCUI.showToast('Removed from wishlist');
          render();
        });
      });
    }

    render();
    window.addEventListener('bc:store-updated', (e) => {
      if (e.detail?.topic === 'wishlist') render();
    });
  }

  function initCartPage() {
    const mount = document.getElementById('cart-page-mount');
    if (!mount) return;

    function render() {
      const cart = window.BCStore.getCart();
      if (cart.length === 0) {
        mount.innerHTML = `
          <div style="text-align:center;padding:64px 20px;background:var(--white);border:1px solid var(--border-light);">
            <h2 class="heading-md" style="margin-bottom:8px;">Your Shopping Bag is Empty</h2>
            <p class="text-muted" style="margin-bottom:24px;">Discover our signature oversized, regular fit, graphic, and essential tees.</p>
            <a href="shop.html" class="btn btn-primary">Start Shopping <span class="btn-arrow">&rarr;</span></a>
          </div>
        `;
        return;
      }

      const subtotal = window.BCStore.getCartSubtotal();
      const shipping = subtotal >= 999 ? 0 : 99;
      const total = subtotal + shipping;

      const itemsHtml = cart
        .map((item, idx) => {
          const p = window.BCData.getProductById(item.id);
          if (!p) return '';
          const unit = p.discountPrice || p.price;
          return `
            <div class="cart-item-row" style="grid-template-columns:100px 1fr;background:var(--white);padding:16px;border:1px solid var(--border-light);">
              <img src="${p.images[0]}" alt="${p.name}" class="cart-item-img" style="width:100px;height:130px;" onerror="this.src='${window.BCData.FALLBACK_IMG}'">
              <div class="cart-item-meta">
                <div>
                  <span class="product-card-category">${p.category}</span>
                  <a href="product.html?id=${p.id}" class="product-card-title" style="display:block;margin:4px 0;">${p.name}</a>
                  <p class="text-muted" style="font-size:0.8rem;">Colour: ${item.color} &middot; Size: ${item.size}</p>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:12px;">
                  <div class="cart-qty-control">
                    <button type="button" data-page-dec="${idx}">&minus;</button>
                    <span>${item.qty}</span>
                    <button type="button" data-page-inc="${idx}">+</button>
                  </div>
                  <div style="display:flex;align-items:center;gap:16px;">
                    <strong>${window.BCData.formatINR(unit * item.qty)}</strong>
                    <button type="button" data-page-rem="${idx}" style="font-size:0.75rem;text-decoration:underline;color:var(--text-muted);">Remove</button>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

      mount.innerHTML = `
        <div class="cart-page-grid">
          <div>${itemsHtml}
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:14px;">
              <button type="button" class="btn btn-secondary btn-sm" id="update-cart-btn">Update Cart</button>
              <a href="shop.html" class="btn btn-secondary btn-sm">Continue Shopping</a>
            </div>
          </div>
          <div class="summary-box">
            <h2 class="heading-md" style="margin-bottom:18px;">Order Summary</h2>
            <div class="summary-row"><span>Subtotal</span><span>${window.BCData.formatINR(subtotal)}</span></div>
            <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Complimentary' : window.BCData.formatINR(shipping)}</span></div>
            <div class="summary-row summary-total"><span>Estimated Total</span><span>${window.BCData.formatINR(total)}</span></div>
            <a href="checkout.html" class="btn btn-primary btn-full" style="margin-top:18px;">Proceed to Checkout <span class="btn-arrow">&rarr;</span></a>
          </div>
        </div>
      `;

      document.getElementById('update-cart-btn')?.addEventListener('click', () => {
        render();
        window.BCUI.showToast('Cart totals updated');
      });

      mount.querySelectorAll('[data-page-dec]').forEach((b) =>
        b.addEventListener('click', () => {
          window.BCStore.updateCartQty(Number(b.dataset.pageDec), -1);
          render();
        })
      );
      mount.querySelectorAll('[data-page-inc]').forEach((b) =>
        b.addEventListener('click', () => {
          window.BCStore.updateCartQty(Number(b.dataset.pageInc), 1);
          render();
        })
      );
      mount.querySelectorAll('[data-page-rem]').forEach((b) =>
        b.addEventListener('click', () => {
          window.BCStore.removeFromCart(Number(b.dataset.pageRem));
          render();
        })
      );
    }

    render();
  }

  function initCheckoutPage() {
    const form = document.getElementById('checkout-form');
    const summaryMount = document.getElementById('checkout-summary-mount');
    if (!form || !summaryMount) return;

    const cart = window.BCStore.getCart();
    const subtotal = window.BCStore.getCartSubtotal();
    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
    const total = subtotal + shipping;

    if (cart.length === 0) {
      summaryMount.innerHTML = `
        <p class="text-muted">Your bag is empty. <a href="shop.html" style="text-decoration:underline;">Add items to preview checkout</a>.</p>
      `;
    } else {
      summaryMount.innerHTML = `
        <h2 class="heading-md" style="margin-bottom:16px;">Order Summary</h2>
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
          ${cart
            .map((item) => {
              const p = window.BCData.getProductById(item.id);
              if (!p) return '';
              const unit = p.discountPrice || p.price;
              return `
                <div style="display:flex;justify-content:space-between;font-size:0.875rem;gap:10px;">
                  <span>${p.name} (${item.size}, ${item.color}) &times; ${item.qty}</span>
                  <strong>${window.BCData.formatINR(unit * item.qty)}</strong>
                </div>
              `;
            })
            .join('')}
        </div>
        <div class="summary-row"><span>Subtotal</span><span>${window.BCData.formatINR(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Complimentary' : window.BCData.formatINR(shipping)}</span></div>
        <div class="summary-row summary-total"><span>Demo Total</span><span>${window.BCData.formatINR(total)}</span></div>
      `;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.fullName.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const address = form.address.value.trim();
      const city = form.city.value.trim();
      const state = form.state.value.trim();
      const pin = form.pin.value.trim();
      const errorBox = document.getElementById('checkout-error');

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10}$/.test(phone.replace(/\D/g, '').slice(-10)) || !address || !city || !state || !/^\d{6}$/.test(pin)) {
        errorBox.textContent = 'Please complete all required fields with a valid email, 10-digit phone number, and 6-digit PIN code.';
        return;
      }

      if (cart.length === 0) {
        errorBox.textContent = 'Your shopping bag is empty. Add at least one item before submitting the demo checkout.';
        return;
      }

      errorBox.textContent = '';

      const demoOrderId = 'BC-DEMO-' + Math.floor(1000 + Math.random() * 9000);
      window.BCStore.addDemoOrder({
        id: demoOrderId,
        date: '18 Dec 2026',
        status: 'Demo Preview Confirmed (Not Charged)',
        total,
        items: cart.map((item) => {
          const p = window.BCData.getProductById(item.id);
          return {
            id: item.id,
            size: item.size,
            color: item.color,
            qty: item.qty,
            price: p ? (p.discountPrice || p.price) : 0
          };
        })
      });
      window.BCStore.clearCart();

      document.getElementById('checkout-container').innerHTML = `
        <div class="prose-content" style="max-width:680px;margin:0 auto;text-align:center;">
          <span class="eyebrow">Frontend Demo Confirmation</span>
          <h1 class="heading-lg" style="margin-bottom:12px;">Demo Checkout Preview Recorded</h1>
          <p class="text-muted" style="margin-bottom:20px;">
            Thank you, ${name}. This is a <strong>frontend demonstration only</strong> — no real payment was processed and no real order was placed.
          </p>
          <div class="demo-notice" style="text-align:left;">
            <strong>Demo Reference:</strong> ${demoOrderId}<br/>
            <strong>Delivery Preview:</strong> ${address}, ${city}, ${state} – ${pin}<br/>
            <strong>Demo Amount:</strong> ${window.BCData.formatINR(total)}
          </div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <a href="orders.html" class="btn btn-primary">View Demo Orders</a>
            <a href="shop.html" class="btn btn-secondary">Continue Shopping</a>
          </div>
        </div>
      `;
    });
  }

  window.BCFlows = { initWishlistPage, initCartPage, initCheckoutPage };
})(window, document);
