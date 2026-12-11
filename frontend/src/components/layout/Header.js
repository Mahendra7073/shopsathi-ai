/**
 * ShopSathi Modern E-Commerce Header, Global Search, Category Bar & Mobile Bottom Nav
 */
import { logoFull, logoCompact } from '../common/Logo.js';
import {
  getCartCount,
  getWishlistCount,
  getCurrentUser,
  isAdmin,
  isAuthenticated,
  subscribe,
} from '../../store/index.js';

const CATEGORY_LINKS = [
  { label: 'All Products', href: '#/products' },
  { label: 'Electronics', href: '#/products?category=Electronics' },
  { label: 'Fashion', href: '#/products?category=Fashion' },
  { label: 'Footwear', href: '#/products?category=Footwear' },
  { label: 'Home & Kitchen', href: '#/products?category=Home' },
  { label: 'Beauty & Personal Care', href: '#/products?category=Beauty+%26+Personal+Care' },
  { label: 'Sports & Fitness', href: '#/products?category=Sports+%26+Fitness' },
  { label: 'Deals', href: '#/products?sort=discount_desc' },
  { label: 'Best Sellers', href: '#/products?sort=rating_desc' },
  { label: 'Track Order', href: '#/orders' },
];

export function renderHeader() {
  const wrapper = document.createElement('div');
  wrapper.className = 'header-shell';

  function updateHeaderContent() {
    const authed = isAuthenticated();
    const admin = isAdmin();
    const user = getCurrentUser();

    const adminLabelTitle = user?.employee_id
      ? `Admin Dashboard (${user.position || user.staff_role_name || 'Staff'} · ${user.employee_id})`
      : 'Admin Dashboard';
    const adminNavLink = admin
      ? `<a href="#/admin" class="btn btn-outline btn-sm header-admin-btn" title="${escapeAttr(adminLabelTitle)}">Admin${user?.employee_id ? ` · ${escapeAttr(user.employee_id)}` : ''}</a>`
      : '';

    const accountTitle = user?.employee_id
      ? `${user.name} (@${user.username || user.customer_id}) · ${user.position || user.staff_role_name || 'Staff'} · ${user.employee_id}`
      : `Account (${user?.name || 'Profile'})`;
    const accountHtml = authed
      ? `${adminNavLink}<a href="#/profile" class="header-account-btn" title="${escapeAttr(accountTitle)}">
           <span class="account-avatar-sm">${(user?.name || 'U').charAt(0).toUpperCase()}</span>
           <span class="account-label-text">${escapeAttr((user?.name || 'Account').split(' ')[0])}${admin && user?.position ? ` <small style="opacity:0.75;">(${escapeAttr(user.employee_id || user.position)})</small>` : ''}</span>
         </a>`
      : `<a href="#/login" class="btn btn-outline btn-sm header-login-btn">Login</a>`;

    const mobileNavLinksHtml = authed
      ? `
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/orders" class="mobile-nav-link">My Orders</a>
        <a href="#/returns" class="mobile-nav-link">Returns &amp; Refunds</a>
        <a href="#/support" class="mobile-nav-link">Customer Support</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        ${admin ? `<a href="#/admin" class="mobile-nav-link" style="color:var(--color-primary);font-weight:700;">Admin Dashboard</a>` : ''}
        <a href="#/profile" class="mobile-nav-link">Account (${escapeAttr(user?.name || 'Profile')})</a>
      `
      : `
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        <a href="#/orders" class="mobile-nav-link">Track Order</a>
        <a href="#/login" class="mobile-nav-link mobile-nav-login">Login / Demo Profiles</a>
      `;

    wrapper.innerHTML = `
      <!-- Top Utility Strip -->
      <div class="top-utility-bar">
        <div class="container utility-inner">
          <div class="utility-items">
            <span>Free Delivery on orders above ₹499</span>
            <span class="utility-sep">•</span>
            <span>7-Day Easy Returns</span>
            <span class="utility-sep hide-sm">•</span>
            <span class="hide-sm">24/7 AI &amp; Customer Support</span>
          </div>
          <div class="utility-right hide-md">
            <a href="#/orders">Track Order</a>
            <a href="#/support">Help Center</a>
          </div>
        </div>
      </div>

      <!-- Main Sticky Header -->
      <header class="site-header">
        <div class="header-inner container">
          <a href="#/" class="header-logo" aria-label="ShopSathi AI Home">
            <span class="header-logo-full">${logoFull(150, 'dark')}</span>
            <span class="header-logo-compact">${logoCompact(34)}</span>
          </a>

          <!-- Global Search Bar -->
          <form class="header-search-form" id="header-search-form" role="search">
            <div class="header-search-wrap">
              <svg class="header-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="search"
                id="header-search-input"
                class="header-search-input"
                placeholder="Search electronics, shoes, kurtas, skincare..."
                aria-label="Search products"
                autocomplete="off"
              />
              <button type="button" class="header-search-clear" id="header-search-clear" aria-label="Clear search" style="display:none;">&times;</button>
              <button type="button" class="header-ai-search-btn" id="header-ai-search-btn" title="Ask ShopSathi AI to find products">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
                <span class="hide-sm">AI Find</span>
              </button>
            </div>
          </form>

          <!-- Header Actions -->
          <div class="header-actions">
            <a href="#/wishlist" class="btn-icon header-action-icon" aria-label="Wishlist" title="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="action-badge action-badge-cyan" id="header-wishlist-badge" style="display:none;">0</span>
            </a>

            <a href="#/cart" class="btn-icon header-action-icon" aria-label="Shopping Cart" title="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="action-badge" id="header-cart-badge" style="display:none;">0</span>
            </a>

            ${accountHtml}

            <button type="button" class="btn btn-primary btn-sm header-ai-btn" id="header-ai-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Ask AI</span>
            </button>

            <button type="button" class="header-hamburger" id="hamburger-btn" aria-label="Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <!-- Category Navigation Bar -->
        <nav class="category-subnav" aria-label="Store categories">
          <div class="container category-subnav-inner">
            ${CATEGORY_LINKS.map(link => `
              <a href="${link.href}" class="subnav-link" data-href="${link.href}">${link.label}</a>
            `).join('')}
          </div>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-nav" id="mobile-nav">
          ${mobileNavLinksHtml}
          <div class="divider" style="margin:var(--space-3) 0;"></div>
          <button type="button" class="btn btn-primary" style="width:100%;" id="mobile-ai-btn">Ask ShopSathi AI</button>
        </div>
      </header>

      <!-- Mobile Sticky Bottom Navigation -->
      <nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <a href="#/" class="mb-nav-item" data-mb="/">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>Home</span>
        </a>
        <a href="#/products" class="mb-nav-item" data-mb="/products">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          <span>Shop</span>
        </a>
        <a href="#/wishlist" class="mb-nav-item" data-mb="/wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span>Saved</span>
        </a>
        <a href="#/cart" class="mb-nav-item" data-mb="/cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Cart</span>
        </a>
        <a href="#/orders" class="mb-nav-item" data-mb="/orders">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          <span>Orders</span>
        </a>
      </nav>
    `;

    bindEvents();
  }

  function bindEvents() {
    updateBadges();
    updateActiveNav();

    const searchForm = wrapper.querySelector('#header-search-form');
    const searchInput = wrapper.querySelector('#header-search-input');
    const clearBtn = wrapper.querySelector('#header-search-clear');

    // Sync input from hash query param
    const hash = window.location.hash;
    const qIndex = hash.indexOf('?');
    if (qIndex !== -1 && searchInput) {
      const params = new URLSearchParams(hash.slice(qIndex));
      const q = params.get('query') || '';
      if (q) {
        searchInput.value = q;
        if (clearBtn) clearBtn.style.display = 'flex';
      }
    }

    searchInput?.addEventListener('input', () => {
      if (clearBtn) clearBtn.style.display = searchInput.value ? 'flex' : 'none';
    });

    clearBtn?.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      if (window.location.hash.startsWith('#/products')) {
        window.location.hash = '/products';
      } else {
        searchInput.focus();
      }
    });

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (q) {
        window.location.hash = `/products?query=${encodeURIComponent(q)}`;
      } else {
        window.location.hash = '/products';
      }
    });

    wrapper.querySelector('#header-ai-search-btn')?.addEventListener('click', () => {
      const q = searchInput?.value.trim();
      window.dispatchEvent(new CustomEvent('open-ai-panel', {
        detail: q ? { mode: 'chat', prefill: q } : { mode: 'chat' }
      }));
    });

    const hamburger = wrapper.querySelector('#hamburger-btn');
    const mobileNav = wrapper.querySelector('#mobile-nav');
    hamburger?.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      hamburger.classList.toggle('open');
      mobileNav?.classList.toggle('open');
    });

    mobileNav?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.setAttribute('aria-expanded', 'false');
        hamburger?.classList.remove('open');
        mobileNav?.classList.remove('open');
      });
    });

    const openAI = () => {
      window.dispatchEvent(new CustomEvent('open-ai-panel'));
      hamburger?.setAttribute('aria-expanded', 'false');
      hamburger?.classList.remove('open');
      mobileNav?.classList.remove('open');
    };
    wrapper.querySelector('#header-ai-btn')?.addEventListener('click', openAI);
    wrapper.querySelector('#mobile-ai-btn')?.addEventListener('click', openAI);
  }

  function updateBadges() {
    const cartCount = getCartCount();
    const cartBadge = wrapper.querySelector('#header-cart-badge');
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.style.display = cartCount > 0 ? 'flex' : 'none';
    }

    const wishCount = getWishlistCount();
    const wishBadge = wrapper.querySelector('#header-wishlist-badge');
    if (wishBadge) {
      wishBadge.textContent = String(wishCount);
      wishBadge.style.display = wishCount > 0 ? 'flex' : 'none';
    }
  }

  function updateActiveNav() {
    const fullHash = window.location.hash || '#/';
    const route = fullHash.slice(1).split('?')[0] || '/';
    wrapper.querySelectorAll('.subnav-link').forEach(link => {
      const href = link.getAttribute('data-href') || '';
      link.classList.toggle('active', fullHash === href);
    });
    wrapper.querySelectorAll('.mb-nav-item').forEach(link => {
      const target = link.getAttribute('data-mb');
      link.classList.toggle('active', route === target || (target !== '/' && route.startsWith(target)));
    });
  }

  updateHeaderContent();

  subscribe((event) => {
    if (event === 'cart-changed' || event === 'wishlist-changed') updateBadges();
    if (event === 'user-changed') updateHeaderContent();
  });

  window.addEventListener('hashchange', updateActiveNav);

  return wrapper;
}

function escapeAttr(str) {
  if (!str) return '';
  return String(str).replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
