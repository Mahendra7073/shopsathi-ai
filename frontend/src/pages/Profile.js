/**
 * ShopSathi Profile & Saved Addresses Page
 */
import {
  clearCart,
  getAuthToken,
  getCurrentUser,
  isAdmin,
  isAuthenticated,
  logout,
  updateStoredUser,
} from '../store/index.js';
import {
  createAddress,
  deleteAddress,
  getAddresses,
  getMe,
  getOrders,
  getWhatsAppPreferences,
  logoutAccount,
  updateAddress,
  updateProfile,
  updateWhatsAppPreferences,
  verifyWhatsAppIdentity,
} from '../services/api.js';
import { showToast } from '../components/common/Toast.js';
import { escapeHtml, escapeAttr } from '../utils/html.js';

export async function renderProfile(container) {
  const user = getCurrentUser();

  if (!isAuthenticated() || !user) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your account profile and saved addresses.</p>
            <a href="#/login?redirect=/profile" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;
    return;
  }

  const hasJwt = Boolean(getAuthToken());
  let profileData = user;
  let addresses = [];
  let orderCount = 0;
  let waPref = null;

  container.innerHTML = `
    <div class="page-content">
      <div class="container" style="max-width:880px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading profile...</p></div>
      </div>
    </div>`;

  if (hasJwt) {
    try {
      const [me, addrList, myOrders, waData] = await Promise.all([
        getMe(),
        getAddresses().catch(() => []),
        getOrders().catch(() => []),
        getWhatsAppPreferences().catch(() => null),
      ]);
      profileData = me;
      updateStoredUser(me);
      addresses = addrList || [];
      orderCount = Array.isArray(myOrders) ? myOrders.length : 0;
      waPref = waData;
    } catch {
      // Fall back cleanly if legacy session without JWT
    }
  } else {
    try {
      const myOrders = await getOrders();
      orderCount = Array.isArray(myOrders) ? myOrders.length : 0;
    } catch {
      orderCount = 0;
    }
  }

  function renderView() {
    const roleLower = (profileData.role || 'customer').toLowerCase();
    const isEnterpriseEmployee = Boolean(profileData.employee_id || profileData.staff_id || roleLower === 'staff' || roleLower === 'admin');
    const roleText = profileData.position || profileData.staff_role_name || (roleLower === 'admin' ? 'Super Admin' : (isEnterpriseEmployee ? 'Enterprise Staff' : 'Verified Customer'));

    container.innerHTML = `
      <div class="page-content">
        <div class="container" style="max-width:900px;">
          <div class="page-header flex items-center justify-between" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h1>My Account</h1>
              <p class="text-secondary text-sm">Manage your profile details, saved delivery addresses, and orders.</p>
            </div>
            ${isAdmin() ? `<a href="#/admin" class="btn btn-primary" id="profile-admin-btn">Open Admin Dashboard →</a>` : ''}
          </div>

          <div class="profile-grid">
            <!-- Account Overview + Edit Form -->
            <section class="card">
              <div class="profile-header">
                <div class="profile-avatar">
                  <span>${escapeHtml((profileData.name || '?').charAt(0).toUpperCase())}</span>
                </div>
                <div>
                  <h2 id="profile-display-name">${escapeHtml(profileData.name)}</h2>
                  <div class="flex items-center gap-2" style="margin-top:var(--space-1);flex-wrap:wrap;">
                    <span class="badge badge-primary">${escapeHtml(profileData.employee_id || profileData.customer_id)}</span>
                    ${profileData.username ? `<span class="badge badge-info">@${escapeHtml(profileData.username)}</span>` : ''}
                    <span class="badge ${isAdmin() ? 'badge-warning' : 'badge-accent'}">${escapeHtml(roleText)}</span>
                    <span class="badge badge-neutral">${orderCount} Orders</span>
                  </div>
                </div>
              </div>

              <div class="divider"></div>

              <form id="profile-update-form" style="margin-top:var(--space-4);">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label" for="prof-name">Full Name</label>
                    <input type="text" id="prof-name" class="form-input" value="${escapeAttr(profileData.name)}" required minlength="2" ${!hasJwt ? 'disabled' : ''}>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="prof-phone">Mobile Number</label>
                    <input type="tel" id="prof-phone" class="form-input" value="${escapeAttr(profileData.phone || '')}" required minlength="10" ${!hasJwt ? 'disabled' : ''}>
                  </div>
                </div>
                <div class="form-group" style="margin-top:var(--space-3);">
                  <label class="form-label">Email Address</label>
                  <input type="email" class="form-input" value="${escapeAttr(profileData.email || '')}" disabled>
                </div>
                ${hasJwt
                  ? `<button type="submit" class="btn btn-primary" id="save-profile-btn" style="margin-top:var(--space-4);">Save Profile Changes</button>`
                  : `<p class="text-secondary text-sm" style="margin-top:var(--space-3);">Sign in via password to edit your profile and manage saved addresses.</p>`}
              </form>
            </section>

            <!-- Address Book -->
            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h3>Saved Delivery Addresses</h3>
                ${hasJwt ? `<button type="button" class="btn btn-outline btn-sm" id="toggle-add-addr-btn">+ Add Address</button>` : ''}
              </div>

              ${hasJwt ? `
                <form id="add-address-form" class="card" style="display:none;background:var(--color-bg);margin-bottom:var(--space-4);padding:var(--space-4);">
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label">Label</label>
                      <select id="addr-label" class="form-input">
                        <option value="Home">Home</option>
                        <option value="Work">Work</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Recipient Name *</label>
                      <input type="text" id="addr-name" class="form-input" value="${escapeAttr(profileData.name)}" required>
                    </div>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">Phone (10 digits) *</label>
                      <input type="tel" id="addr-phone" class="form-input" value="${escapeAttr(profileData.phone || '')}" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label">PIN Code (6 digits) *</label>
                      <input type="text" id="addr-pin" class="form-input" maxlength="6" placeholder="342001" required>
                    </div>
                  </div>
                  <div class="form-group" style="margin-top:var(--space-3);">
                    <label class="form-label">Address Line 1 *</label>
                    <input type="text" id="addr-line1" class="form-input" placeholder="House/Flat No., Street" required>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">City *</label>
                      <input type="text" id="addr-city" class="form-input" placeholder="Jodhpur" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label">State *</label>
                      <input type="text" id="addr-state" class="form-input" value="Rajasthan" required>
                    </div>
                  </div>
                  <label class="flex items-center gap-2 text-sm" style="margin-top:var(--space-3);cursor:pointer;">
                    <input type="checkbox" id="addr-default" checked> Set as default address
                  </label>
                  <div class="flex gap-2" style="margin-top:var(--space-4);">
                    <button type="submit" class="btn btn-primary btn-sm" id="save-address-btn">Save Address</button>
                    <button type="button" class="btn btn-ghost btn-sm" id="cancel-add-addr-btn">Cancel</button>
                  </div>
                </form>

                <div id="addresses-list" class="addresses-list">
                  ${addresses.length === 0
                    ? `<p class="text-secondary text-sm">No saved addresses yet. Add one above for faster checkout.</p>`
                    : addresses.map(a => `
                      <div class="address-card ${a.is_default ? 'default' : ''}" data-addr-id="${a.address_id}">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="badge badge-neutral">${escapeHtml(a.label)}</span>
                            <strong>${escapeHtml(a.full_name)}</strong>
                            ${a.is_default ? '<span class="badge badge-success">Default</span>' : ''}
                          </div>
                          <div class="flex gap-2">
                            ${!a.is_default ? `<button type="button" class="btn btn-ghost btn-sm set-default-addr" data-id="${a.address_id}">Make Default</button>` : ''}
                            <button type="button" class="btn btn-ghost btn-sm delete-addr-btn" style="color:var(--color-error);" data-id="${a.address_id}">Delete</button>
                          </div>
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:6px;">
                          ${escapeHtml(a.address_line1)}${a.address_line2 ? `, ${escapeHtml(a.address_line2)}` : ''},
                          ${escapeHtml(a.city)}, ${escapeHtml(a.state)} — <strong>${escapeHtml(a.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Phone: ${escapeHtml(a.phone)}</p>
                      </div>
                    `).join('')}
                </div>
              ` : `<p class="text-secondary text-sm">Address book requires a signed-in JWT session.</p>`}
            </section>
          </div>

          ${hasJwt && waPref ? `
            <section class="card" style="margin-top:var(--space-6);" id="profile-whatsapp-card">
              <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
                <div>
                  <h3>WhatsApp Order Alerts &amp; Support Verification</h3>
                  <p class="text-secondary text-sm">Registered Mobile: <strong>${escapeHtml(waPref.phone_number)}</strong> — Manage verified WhatsApp order updates &amp; opt-out preferences.</p>
                </div>
                <span class="badge ${waPref.verified_identity ? 'badge-success' : 'badge-neutral'}">
                  ${waPref.verified_identity ? 'Phone Verified' : 'Unverified for Orders'}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="wa-optin-toggle" ${waPref.opted_in ? 'checked' : ''}>
                  Receive automated order, COD collection, return &amp; refund updates on WhatsApp
                </label>
                ${!waPref.verified_identity
                  ? `<button type="button" class="btn btn-outline btn-sm" id="wa-verify-phone-btn">Verify My Phone for WhatsApp Support</button>`
                  : `<span class="text-success text-xs" style="font-weight:600;">✓ Linked securely to ${escapeHtml(profileData.customer_id)}</span>`}
              </div>
            </section>
          ` : ''}

          <!-- Quick Links -->
          <div class="profile-links-grid" style="margin-top:var(--space-6);">
            <a href="#/orders" class="card card-hover profile-link">
              <span>📦</span>
              <strong>My Orders (${orderCount})</strong>
            </a>
            <a href="#/returns" class="card card-hover profile-link">
              <span>↩️</span>
              <strong>Returns &amp; Refunds</strong>
            </a>
            <a href="#/wishlist" class="card card-hover profile-link">
              <span>❤️</span>
              <strong>My Wishlist</strong>
            </a>
            <a href="#/support" class="card card-hover profile-link">
              <span>🎫</span>
              <strong>Customer Support</strong>
            </a>
          </div>

          <button type="button" class="btn btn-outline" style="margin-top:var(--space-6);width:100%;" id="logout-btn">
            Log Out
          </button>
        </div>
      </div>`;

    container.querySelector('#profile-update-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!hasJwt) return;
      const name = container.querySelector('#prof-name').value.trim();
      const phone = container.querySelector('#prof-phone').value.trim();
      const btn = container.querySelector('#save-profile-btn');
      btn.disabled = true;
      try {
        const updated = await updateProfile({ name, phone });
        profileData = updated;
        updateStoredUser(updated);
        showToast('Profile updated successfully', 'success');
        renderView();
      } catch (err) {
        showToast(err.message || 'Failed to update profile', 'error');
        btn.disabled = false;
      }
    });

    const addForm = container.querySelector('#add-address-form');
    container.querySelector('#toggle-add-addr-btn')?.addEventListener('click', () => {
      addForm.style.display = addForm.style.display === 'none' ? 'block' : 'none';
    });
    container.querySelector('#cancel-add-addr-btn')?.addEventListener('click', () => {
      addForm.style.display = 'none';
    });

    addForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = container.querySelector('#save-address-btn');
      btn.disabled = true;
      try {
        await createAddress({
          label: container.querySelector('#addr-label').value,
          full_name: container.querySelector('#addr-name').value.trim(),
          phone: container.querySelector('#addr-phone').value.trim(),
          address_line1: container.querySelector('#addr-line1').value.trim(),
          city: container.querySelector('#addr-city').value.trim(),
          state: container.querySelector('#addr-state').value.trim(),
          pincode: container.querySelector('#addr-pin').value.trim(),
          is_default: container.querySelector('#addr-default').checked,
        });
        addresses = await getAddresses();
        showToast('Delivery address saved', 'success');
        renderView();
      } catch (err) {
        showToast(err.message || 'Invalid address details', 'error');
        btn.disabled = false;
      }
    });

    container.querySelectorAll('.set-default-addr').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await updateAddress(btn.dataset.id, { is_default: true });
          addresses = await getAddresses();
          showToast('Default delivery address updated', 'success');
          renderView();
        } catch (err) {
          showToast(err.message || 'Failed to update default address', 'error');
        }
      });
    });

    container.querySelector('#wa-optin-toggle')?.addEventListener('change', async (e) => {
      try {
        waPref = await updateWhatsAppPreferences({ opted_in: e.target.checked });
        showToast(waPref.opted_in ? 'WhatsApp notifications enabled' : 'Opted out of WhatsApp notifications', 'info');
      } catch (err) {
        showToast(err.message || 'Could not update WhatsApp preference', 'error');
      }
    });

    container.querySelector('#wa-verify-phone-btn')?.addEventListener('click', async () => {
      try {
        waPref = await verifyWhatsAppIdentity();
        showToast('WhatsApp phone verified for your orders', 'success');
        renderView();
      } catch (err) {
        showToast(err.message || 'Verification failed', 'error');
      }
    });

    container.querySelectorAll('.delete-addr-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await deleteAddress(btn.dataset.id);
          addresses = await getAddresses();
          showToast('Address removed', 'info');
          renderView();
        } catch (err) {
          showToast(err.message || 'Failed to delete address', 'error');
        }
      });
    });

    container.querySelector('#logout-btn')?.addEventListener('click', async () => {
      if (hasJwt) {
        try {
          await logoutAccount();
        } catch {
          // Proceed with local logout even if token expired
        }
      }
      logout();
      clearCart();
      showToast('Logged out successfully', 'info');
      window.location.hash = '/login';
    });
  }

  renderView();
}
