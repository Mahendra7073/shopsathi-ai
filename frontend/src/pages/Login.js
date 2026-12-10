/**
 * ShopSathi Login & Registration Page (Real JWT Authentication + Demo Quick Sign-In)
 */
import {
  getCart,
  replaceCartFromBackend,
  setAuthSession,
  setCurrentUser,
} from '../store/index.js';
import {
  loginAccount,
  registerAccount,
  syncServerCart,
} from '../services/api.js';
import { showToast } from '../components/common/Toast.js';
import { logoFull } from '../components/common/Logo.js';

const DEMO_ACCOUNTS = [
  {
    id: 'CUST101',
    identifier: 'mahendra.gurjar@shopsathi.ai',
    name: 'Mahendra Gurjar',
    roleLabel: 'Customer',
    hint: 'ShopSathi@123',
  },
  {
    id: 'CUST102',
    identifier: 'admin@shopsathi.ai',
    name: 'ShopSathi Admin',
    roleLabel: 'Admin',
    hint: 'Admin@123',
  },
  {
    id: 'CUST103',
    identifier: 'hr@shopsathi.ai',
    name: 'ShopSathi HR',
    roleLabel: 'Operations',
    hint: 'ShopSathi@123',
  },
];

export async function renderLogin(container) {
  const hash = window.location.hash;
  const qIndex = hash.indexOf('?');
  const params = qIndex !== -1 ? new URLSearchParams(hash.slice(qIndex)) : new URLSearchParams();
  const redirectTarget = params.get('redirect') || null;
  const initialMode = params.get('mode') === 'register' ? 'register' : 'login';

  container.innerHTML = `
    <div class="page-content">
      <div class="login-page">
        <div class="login-card card card-elevated">
          <div class="text-center" style="margin-bottom:var(--space-5);">
            ${logoFull(170)}
            <p class="text-secondary text-sm" style="margin-top:var(--space-2);">Smart Shopping. Better Choices.</p>
          </div>

          <!-- Auth Tabs -->
          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${initialMode === 'login' ? 'active' : ''}" data-tab="login" id="tab-login">Sign In</button>
            <button type="button" class="auth-tab ${initialMode === 'register' ? 'active' : ''}" data-tab="register" id="tab-register">Create Account</button>
          </div>

          <!-- Sign In Form -->
          <form id="login-form" style="display:${initialMode === 'login' ? 'block' : 'none'};">
            <div class="form-group">
              <label class="form-label" for="login-identifier">Email or Customer ID</label>
              <input type="text" id="login-identifier" class="form-input" placeholder="e.g. mahendra.gurjar@shopsathi.ai or CUST101" required autocomplete="username">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="login-password">Password</label>
              <input type="password" id="login-password" class="form-input" placeholder="Enter your password" required autocomplete="current-password">
            </div>
            <div id="login-error" class="auth-error-msg" style="display:none;"></div>
            <button type="submit" class="btn btn-primary btn-lg" id="login-submit-btn" style="width:100%;margin-top:var(--space-5);">
              Sign In
            </button>
          </form>

          <!-- Registration Form -->
          <form id="register-form" style="display:${initialMode === 'register' ? 'block' : 'none'};">
            <div class="form-group">
              <label class="form-label" for="reg-name">Full Name *</label>
              <input type="text" id="reg-name" class="form-input" placeholder="e.g. Priya Sharma" required minlength="2">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-email">Email Address *</label>
              <input type="email" id="reg-email" class="form-input" placeholder="priya@example.com" required autocomplete="email">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-phone">10-Digit Mobile Number *</label>
              <input type="tel" id="reg-phone" class="form-input" placeholder="9876543210" required minlength="10">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-password">Password (min 6 characters) *</label>
              <input type="password" id="reg-password" class="form-input" placeholder="Create a strong password" required minlength="6" autocomplete="new-password">
            </div>
            <div id="register-error" class="auth-error-msg" style="display:none;"></div>
            <button type="submit" class="btn btn-primary btn-lg" id="register-submit-btn" style="width:100%;margin-top:var(--space-5);">
              Create Account
            </button>
          </form>

          <div class="divider" style="margin:var(--space-6) 0;"></div>

          <div>
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <span class="text-secondary text-sm" style="font-weight:600;">Quick Demo Sign-In (JWT)</span>
              <button type="button" class="btn btn-ghost btn-sm" id="guest-browse-btn">Browse as Guest</button>
            </div>
            <div class="login-customers">
              ${DEMO_ACCOUNTS.map(c => `
                <button type="button" class="login-customer-btn card card-hover" data-ident="${escapeAttr(c.identifier)}" data-pw="${escapeAttr(c.hint)}">
                  <div class="profile-avatar" style="width:38px;height:38px;font-size:0.95rem;">
                    <span>${c.name.charAt(0)}</span>
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div class="flex items-center justify-between gap-2">
                      <strong style="font-size:0.9rem;">${c.name}</strong>
                      <span class="badge ${c.roleLabel === 'Admin' ? 'badge-warning' : 'badge-primary'}" style="font-size:0.68rem;">${c.roleLabel}</span>
                    </div>
                    <span class="text-secondary" style="font-size:0.75rem;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${c.id} • ${c.identifier}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const loginTab = container.querySelector('#tab-login');
  const regTab = container.querySelector('#tab-register');
  const loginForm = container.querySelector('#login-form');
  const regForm = container.querySelector('#register-form');
  const loginErr = container.querySelector('#login-error');
  const regErr = container.querySelector('#register-error');

  function switchTab(mode) {
    loginTab.classList.toggle('active', mode === 'login');
    regTab.classList.toggle('active', mode === 'register');
    loginForm.style.display = mode === 'login' ? 'block' : 'none';
    regForm.style.display = mode === 'register' ? 'block' : 'none';
    loginErr.style.display = 'none';
    regErr.style.display = 'none';
  }

  loginTab?.addEventListener('click', () => switchTab('login'));
  regTab?.addEventListener('click', () => switchTab('register'));

  async function finalizeSession(authRes, welcomeVerb = 'Welcome back') {
    const guestCart = getCart();
    setAuthSession(authRes.access_token, authRes.customer);

    if (guestCart.length > 0) {
      try {
        const synced = await syncServerCart(
          guestCart.map(i => ({ product_id: i.product_id, quantity: i.quantity }))
        );
        replaceCartFromBackend(synced);
      } catch {
        // Ignore sync error without failing login
      }
    }

    showToast(`${welcomeVerb}, ${authRes.customer.name}!`, 'success');
    if (redirectTarget) {
      window.location.hash = redirectTarget;
    } else if ((authRes.customer.role || '').toLowerCase() === 'admin') {
      window.location.hash = '/admin';
    } else {
      window.location.hash = '/';
    }
  }

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginErr.style.display = 'none';
    const identifier = container.querySelector('#login-identifier').value.trim();
    const password = container.querySelector('#login-password').value;
    const btn = container.querySelector('#login-submit-btn');

    btn.disabled = true;
    btn.textContent = 'Signing in...';
    try {
      const authRes = await loginAccount({ identifier, password });
      await finalizeSession(authRes, 'Welcome back');
    } catch (err) {
      loginErr.textContent = err.message || 'Invalid credentials.';
      loginErr.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Sign In';
    }
  });

  regForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    regErr.style.display = 'none';
    const name = container.querySelector('#reg-name').value.trim();
    const email = container.querySelector('#reg-email').value.trim();
    const phone = container.querySelector('#reg-phone').value.trim();
    const password = container.querySelector('#reg-password').value;
    const btn = container.querySelector('#register-submit-btn');

    btn.disabled = true;
    btn.textContent = 'Creating account...';
    try {
      const authRes = await registerAccount({ name, email, phone, password });
      await finalizeSession(authRes, 'Account created');
    } catch (err) {
      regErr.textContent = err.message || 'Could not create account.';
      regErr.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Create Account';
    }
  });

  container.querySelectorAll('.login-customer-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const identifier = btn.dataset.ident;
      const password = btn.dataset.pw;
      btn.disabled = true;
      try {
        const authRes = await loginAccount({ identifier, password });
        await finalizeSession(authRes, 'Signed in');
      } catch (err) {
        showToast(err.message || 'Demo login failed', 'error');
        btn.disabled = false;
      }
    });
  });

  container.querySelector('#guest-browse-btn')?.addEventListener('click', () => {
    setCurrentUser({
      customer_id: 'CUST105',
      name: 'Guest',
      role: 'Guest User',
      email: 'guest@shopsathi.ai',
      isGuest: true,
    });
    showToast('Browsing as Guest', 'info');
    window.location.hash = '/products';
  });
}

function escapeAttr(str) {
  return String(str || '').replace(/"/g, '&quot;');
}
