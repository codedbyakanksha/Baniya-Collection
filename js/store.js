/* ==========================================================================
   BANIYA COLLECTION — CLIENT STATE STORE (localStorage)
   Manages Cart, Wishlist, Recently Viewed, and Demo Account State
   ========================================================================== */

(function (window) {
  'use strict';

  const KEYS = {
    CART: 'bc_cart_v1',
    WISHLIST: 'bc_wishlist_v1',
    RECENT: 'bc_recent_v1',
    USER: 'bc_demo_user_v1',
    ORDERS: 'bc_demo_orders_v1',
    NEWSLETTER: 'bc_newsletter_v1'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Storage quota or private mode fallback
    }
  }

  const Store = {
    // ---- CART ----
    getCart() {
      return readJSON(KEYS.CART, []);
    },

    addToCart(productId, size = 'M', color = '', qty = 1) {
      const product = window.BCData.getProductById(productId);
      if (!product) return this.getCart();

      const chosenColor = color || (product.colors[0] ? product.colors[0].name : 'Default');
      const cart = this.getCart();
      const existing = cart.find(
        (item) => item.id === productId && item.size === size && item.color === chosenColor
      );

      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          id: productId,
          size,
          color: chosenColor,
          qty: Math.max(1, qty)
        });
      }

      writeJSON(KEYS.CART, cart);
      this.emitChange('cart');
      return cart;
    },

    updateCartQty(index, delta) {
      const cart = this.getCart();
      if (!cart[index]) return cart;
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      writeJSON(KEYS.CART, cart);
      this.emitChange('cart');
      return cart;
    },

    removeFromCart(index) {
      const cart = this.getCart();
      cart.splice(index, 1);
      writeJSON(KEYS.CART, cart);
      this.emitChange('cart');
      return cart;
    },

    clearCart() {
      writeJSON(KEYS.CART, []);
      this.emitChange('cart');
    },

    getCartCount() {
      return this.getCart().reduce((sum, item) => sum + item.qty, 0);
    },

    getCartSubtotal() {
      return this.getCart().reduce((sum, item) => {
        const product = window.BCData.getProductById(item.id);
        if (!product) return sum;
        const unitPrice = product.discountPrice || product.price;
        return sum + unitPrice * item.qty;
      }, 0);
    },

    // ---- WISHLIST ----
    getWishlist() {
      const raw = readJSON(KEYS.WISHLIST, []);
      return Array.isArray(raw) ? Array.from(new Set(raw.filter(Boolean))) : [];
    },

    isInWishlist(productId) {
      return this.getWishlist().includes(productId);
    },

    setWishlist(list) {
      const deduped = Array.from(new Set((Array.isArray(list) ? list : []).filter(Boolean)));
      writeJSON(KEYS.WISHLIST, deduped);
      this.emitChange('wishlist');
      return deduped;
    },

    toggleWishlist(productId) {
      const list = this.getWishlist();
      const idx = list.indexOf(productId);
      let added = false;
      if (idx > -1) {
        list.splice(idx, 1);
      } else {
        list.push(productId);
        added = true;
      }
      this.setWishlist(list);
      return added;
    },

    async syncWishlistFromServer() {
      // Backend development is paused: keep localStorage as primary frontend demo store
      return this.getWishlist();
    },

    async toggleWishlistAsync(productId) {
      if (!productId) return { ok: false, error: 'Invalid product.' };
      const saved = this.toggleWishlist(productId);
      return { ok: true, saved, source: 'local' };
    },

    removeFromWishlist(productId) {
      const list = this.getWishlist().filter((id) => id !== productId);
      this.setWishlist(list);
      return { ok: true };
    },

    // ---- RECENTLY VIEWED ----
    getRecentlyViewed() {
      return readJSON(KEYS.RECENT, []);
    },

    addRecentlyViewed(productId) {
      let list = this.getRecentlyViewed().filter((id) => id !== productId);
      list.unshift(productId);
      if (list.length > 6) list = list.slice(0, 6);
      writeJSON(KEYS.RECENT, list);
    },

    // ---- DEMO ACCOUNT & ORDERS ----
    getDemoUser() {
      return readJSON(KEYS.USER, {
        isLoggedIn: false,
        name: 'Aarav Mehta (Demo)',
        email: 'demo.customer@example.com',
        phone: '+91 98XXX XXXXX',
        address: '42, Sample Residency, Linking Road, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pin: '400050'
      });
    },

    saveDemoUser(userData) {
      const current = this.getDemoUser();
      const updated = Object.assign({}, current, userData);
      writeJSON(KEYS.USER, updated);
      this.emitChange('user');
      return updated;
    },

    getDemoOrders() {
      const defaultOrders = [
        {
          id: 'BC-DEMO-1042',
          date: '14 Nov 2026',
          status: 'Delivered (Demo)',
          total: 4298,
          items: [
            { id: 'bc-os-01', size: 'L', color: 'Warm Sand', qty: 1, price: 2299 },
            { id: 'bc-rf-01', size: 'M', color: 'Ivory', qty: 1, price: 1999 }
          ]
        },
        {
          id: 'BC-DEMO-1019',
          date: '28 Oct 2026',
          status: 'In Transit (Demo)',
          total: 2499,
          items: [
            { id: 'bc-gr-01', size: 'L', color: 'Noir', qty: 1, price: 2499 }
          ]
        }
      ];
      return readJSON(KEYS.ORDERS, defaultOrders);
    },

    addDemoOrder(order) {
      const orders = this.getDemoOrders();
      orders.unshift(order);
      writeJSON(KEYS.ORDERS, orders);
    },

    // ---- EVENT BUS ----
    emitChange(topic) {
      window.dispatchEvent(new CustomEvent('bc:store-updated', { detail: { topic } }));
    }
  };

  window.BCStore = Store;
})(window);
