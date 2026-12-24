/* ==========================================================================
   BANIYA COLLECTION — SHOP & CATEGORY FILTERING / SORTING
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initShopPage() {
    const grid = document.getElementById('shop-product-grid');
    if (!grid) return;

    const defaultCategory = grid.dataset.defaultCategory || 'All';
    const defaultGender = grid.dataset.defaultGender || 'All';
    const defaultSale = grid.dataset.defaultSale === 'true';
    const sortEl = document.getElementById('shop-sort');
    const clearBtn = document.getElementById('clear-filters-btn');
    const filterSidebar = document.getElementById('filter-sidebar');
    const mobileFilterBtn = document.getElementById('mobile-filter-toggle');

    const state = {
      categories: (defaultCategory === 'All' || defaultCategory === 'New Arrivals') ? [] : [defaultCategory],
      genders: defaultGender === 'All' ? [] : [defaultGender],
      onlyNew: defaultCategory === 'New Arrivals',
      onlySale: defaultSale,
      sizes: [],
      colors: [],
      maxPrice: null,
      sort: defaultCategory === 'New Arrivals' ? 'newest' : 'featured'
    };

    if (defaultCategory !== 'All' && defaultCategory !== 'New Arrivals') {
      document.querySelectorAll('input[name="filter-category"]').forEach((cb) => {
        if (cb.value === defaultCategory) cb.checked = true;
      });
    }

    function applyFiltersAndRender() {
      let items = window.BCData.PRODUCTS.slice();

      if (state.genders.length > 0) {
        items = items.filter((p) => state.genders.includes(p.gender));
      }
      if (state.onlySale) {
        items = items.filter((p) => p.discountPrice && p.discountPrice < p.price);
      }
      if (state.onlyNew && state.categories.length === 0) {
        items = items.filter((p) => p.isNewArrival);
      }

      if (state.categories.length > 0) {
        items = items.filter((p) => state.categories.includes(p.category));
      }
      if (state.sizes.length > 0) {
        items = items.filter((p) => p.sizes.some((s) => state.sizes.includes(s)));
      }
      if (state.colors.length > 0) {
        items = items.filter((p) =>
          p.colors.some((c) => state.colors.includes(c.name))
        );
      }
      if (state.maxPrice) {
        items = items.filter((p) => (p.discountPrice || p.price) <= state.maxPrice);
      }

      // Sort
      if (state.sort === 'newest') {
        items.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
      } else if (state.sort === 'price-asc') {
        items.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
      } else if (state.sort === 'price-desc') {
        items.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
      } else {
        items.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div style="grid-column:1/-1;text-align:center;padding:64px 16px;background:var(--white);border:1px solid var(--border-light);">
            <p class="heading-serif" style="font-size:1.3rem;margin-bottom:8px;">No matching pieces found</p>
            <p class="text-muted" style="font-size:0.875rem;margin-bottom:20px;">Try adjusting or clearing your active filters.</p>
            <button type="button" class="btn btn-primary btn-sm" id="empty-clear-filters">Clear Filters</button>
          </div>
        `;
        document.getElementById('empty-clear-filters')?.addEventListener('click', resetFilters);
        return;
      }

      grid.innerHTML = items.map(window.BCUI.createProductCardHTML).join('');
      window.BCUI.refresh3DReveals?.();
    }

    function resetFilters() {
      state.categories = (defaultCategory === 'All' || defaultCategory === 'New Arrivals') ? [] : [defaultCategory];
      state.genders = defaultGender === 'All' ? [] : [defaultGender];
      state.sizes = [];
      state.colors = [];
      state.maxPrice = null;
      state.sort = defaultCategory === 'New Arrivals' ? 'newest' : 'featured';

      document.querySelectorAll('input[name="filter-category"]').forEach((cb) => {
        cb.checked = defaultCategory !== 'All' && cb.value === defaultCategory;
      });
      document.querySelectorAll('input[name="filter-gender"]').forEach((cb) => {
        cb.checked = defaultGender !== 'All' && cb.value === defaultGender;
      });
      document.querySelectorAll('input[name="filter-color"]').forEach((cb) => {
        cb.checked = false;
      });
      document.querySelectorAll('input[name="filter-price"]').forEach((rb) => {
        rb.checked = rb.value === 'all';
      });
      document.querySelectorAll('[data-filter-size]').forEach((btn) => {
        btn.classList.remove('is-active');
      });
      if (sortEl) sortEl.value = 'featured';

      applyFiltersAndRender();
    }

    // Bind Gender Checkboxes
    document.querySelectorAll('input[name="filter-gender"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.genders = Array.from(
          document.querySelectorAll('input[name="filter-gender"]:checked')
        ).map((el) => el.value);
        applyFiltersAndRender();
      });
    });

    // Bind Category Checkboxes
    document.querySelectorAll('input[name="filter-category"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.categories = Array.from(
          document.querySelectorAll('input[name="filter-category"]:checked')
        ).map((el) => el.value);
        applyFiltersAndRender();
      });
    });

    // Bind Size Pills
    document.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.classList.toggle('is-active');
        state.sizes = Array.from(
          document.querySelectorAll('[data-filter-size].is-active')
        ).map((el) => el.dataset.filterSize);
        applyFiltersAndRender();
      });
    });

    // Bind Color Checkboxes
    document.querySelectorAll('input[name="filter-color"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.colors = Array.from(
          document.querySelectorAll('input[name="filter-color"]:checked')
        ).map((el) => el.value);
        applyFiltersAndRender();
      });
    });

    // Bind Price Radios
    document.querySelectorAll('input[name="filter-price"]').forEach((rb) => {
      rb.addEventListener('change', () => {
        state.maxPrice = rb.value === 'all' ? null : Number(rb.value);
        applyFiltersAndRender();
      });
    });

    // Sort
    sortEl?.addEventListener('change', () => {
      state.sort = sortEl.value;
      applyFiltersAndRender();
    });

    // Clear
    clearBtn?.addEventListener('click', resetFilters);

    // Mobile filter toggle
    mobileFilterBtn?.addEventListener('click', () => {
      filterSidebar?.classList.toggle('is-open');
    });

    applyFiltersAndRender();
  }

  window.BCShop = { initShopPage };
})(window, document);
