/* ==========================================================================
   BANIYA COLLECTION — DEMO ACCOUNT, AUTH, ORDERS & SUPPORT FORMS
   ========================================================================== */

(function (window, document) {
  'use strict';

  function initAuthPages() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.textContent = isPass ? 'Hide' : 'Show';
      });
    });

    const loginForm = document.getElementById('demo-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.email.value.trim();
        const password = loginForm.password.value.trim();
        const err = document.getElementById('login-error');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 4) {
          err.textContent = 'Enter a valid email and demo password (min 4 characters).';
          return;
        }
        window.BCStore.saveDemoUser({ isLoggedIn: true, email });
        window.BCUI.showToast('Signed in (Demo Mode)');
        setTimeout(() => (window.location.href = 'account.html'), 450);
      });
    }

    const regForm = document.getElementById('demo-register-form');
    if (regForm) {
      regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = regForm.fullName.value.trim();
        const email = regForm.email.value.trim();
        const phone = regForm.phone.value.trim();
        const pass = regForm.password.value;
        const confirm = regForm.confirmPassword.value;
        const err = document.getElementById('register-error');

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || pass.length < 4 || pass !== confirm) {
          err.textContent = 'Please fill all fields and ensure passwords match (min 4 characters).';
          return;
        }
        window.BCStore.saveDemoUser({ isLoggedIn: true, name, email, phone });
        window.BCUI.showToast('Demo profile created');
        setTimeout(() => (window.location.href = 'account.html'), 450);
      });
    }
  }

  function initAccountPage() {
    const profileMount = document.getElementById('account-profile-mount');
    if (!profileMount) return;

    const user = window.BCStore.getDemoUser();
    profileMount.innerHTML = `
      <div class="demo-notice">
        <strong>Frontend Demo Account:</strong> Profile &amp; saved address data are stored locally in your browser (localStorage) for preview only.
      </div>
      <div class="prose-content" style="margin-bottom:24px;">
        <h2 style="margin-top:0;">Profile Information</h2>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Session Status:</strong> ${user.isLoggedIn ? 'Signed In (Demo)' : 'Guest Demo Preview'}</p>
        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <a href="login.html" class="btn btn-secondary btn-sm">Switch Demo Account</a>
          <button type="button" class="btn btn-primary btn-sm" id="demo-logout-btn">Reset Demo Session</button>
        </div>
      </div>
      <div class="prose-content">
        <h2 style="margin-top:0;">Saved Address (Demo)</h2>
        <p>${user.address}</p>
        <p>${user.city}, ${user.state} – ${user.pin}</p>
      </div>
    `;

    document.getElementById('demo-logout-btn')?.addEventListener('click', () => {
      window.BCStore.saveDemoUser({ isLoggedIn: false });
      window.BCUI.showToast('Demo session reset');
      initAccountPage();
    });
  }

  function initOrdersPage() {
    const mount = document.getElementById('orders-list-mount');
    if (!mount) return;

    const orders = window.BCStore.getDemoOrders();
    mount.innerHTML = orders
      .map((order) => {
        const itemsHtml = order.items
          .map((item) => {
            const p = window.BCData.getProductById(item.id);
            const title = p ? p.name : item.id;
            return `<li style="margin-bottom:4px;">${title} &middot; Size ${item.size} &middot; ${item.color} &times; ${item.qty} (${window.BCData.formatINR(item.price)})</li>`;
          })
          .join('');

        return `
          <div class="prose-content" style="margin-bottom:18px;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--border-light);padding-bottom:12px;margin-bottom:12px;">
              <div>
                <span class="eyebrow" style="margin-bottom:2px;">Order ${order.id}</span>
                <div style="font-size:0.85rem;color:var(--text-muted);">Placed: ${order.date}</div>
              </div>
              <div style="text-align:right;">
                <span style="font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--accent-gold);">${order.status}</span>
                <div style="font-weight:600;">${window.BCData.formatINR(order.total)}</div>
              </div>
            </div>
            <ul style="font-size:0.875rem;color:var(--text-muted);">${itemsHtml}</ul>
          </div>
        `;
      })
      .join('');
  }

  function initSupportPages() {
    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const message = contactForm.message.value.trim();
        const msgBox = document.getElementById('contact-status');

        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 8) {
          msgBox.style.color = 'var(--danger)';
          msgBox.textContent = 'Please provide your name, a valid email, and a message (min 8 characters).';
          return;
        }
        msgBox.style.color = 'var(--success)';
        msgBox.textContent = 'Thank you. Your inquiry has been validated (frontend demo — no email dispatched).';
        contactForm.reset();
      });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-accordion .accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.accordion-item');
        const isOpen = item.classList.toggle('is-open');
        btn.querySelector('span').textContent = isOpen ? '−' : '+';
      });
    });
  }

  window.BCAccount = { initAuthPages, initAccountPage, initOrdersPage, initSupportPages };
})(window, document);
