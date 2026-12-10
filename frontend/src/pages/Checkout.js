/**
 * ShopSathi Real Checkout Page
 * Connects to backend /orders/checkout with atomic stock validation,
 * saved address selection, server-side pricing & idempotency protection.
 */
import {
  clearCart,
  getAuthToken,
  getCart,
  getCartTotal,
  getCurrentUser,
  isAuthenticated,
  replaceCartFromBackend,
} from '../store/index.js';
import {
  checkoutOrder,
  createAddress,
  getAddresses,
  getServerCart,
  syncServerCart,
} from '../services/api.js';
import { showToast } from '../components/common/Toast.js';

function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `chk-${crypto.randomUUID()}`;
  }
  return `chk-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function renderCheckout(container) {
  if (!isAuthenticated()) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required for Checkout</h3>
            <p>Please sign in to place your order securely.</p>
            <a href="#/login?redirect=/checkout" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In to Continue</a>
          </div>
        </div>
      </div>`;
    return;
  }

  const hasJwt = Boolean(getAuthToken());
  const user = getCurrentUser();
  let addresses = [];

  if (hasJwt) {
    try {
      const localItems = getCart();
      let serverCart = await getServerCart();
      if (serverCart.items.length === 0 && localItems.length > 0) {
        serverCart = await syncServerCart(
          localItems.map(i => ({ product_id: i.product_id, quantity: i.quantity }))
        );
      }
      replaceCartFromBackend(serverCart);
      addresses = await getAddresses().catch(() => []);
    } catch {
      // Fallback gracefully
    }
  }

  const cart = getCart();
  const total = getCartTotal();
  const freeShipping = total >= 499;
  const deliveryFee = freeShipping ? 0 : 49;
  const finalTotal = total + deliveryFee;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🛒</div>
            <h3>Nothing to checkout</h3>
            <p>Add some products to your cart before checking out.</p>
            <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`;
    return;
  }

  const idempotencyKey = createIdempotencyKey();
  const defaultAddr = addresses.find(a => a.is_default) || addresses[0] || null;

  container.innerHTML = `
    <div class="page-content">
      <div class="container">
        <a href="#/cart" class="back-link">&larr; Back to Cart</a>
        <div class="page-header">
          <h1>Secure Checkout</h1>
          <p class="text-secondary text-sm">All prices, totals, and stock availability are verified securely on the backend.</p>
        </div>

        <div class="checkout-layout">
          <div class="checkout-form-col">
            <!-- Saved Addresses -->
            ${addresses.length > 0 ? `
              <div class="card card-elevated" style="margin-bottom:var(--space-6);">
                <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                  <h3>Select Saved Delivery Address</h3>
                  <a href="#/profile" class="btn btn-ghost btn-sm">Manage Addresses</a>
                </div>
                <div class="saved-address-options">
                  ${addresses.map(a => `
                    <label class="saved-address-option">
                      <input type="radio" name="selected_address" value="${a.address_id}" ${defaultAddr && defaultAddr.address_id === a.address_id ? 'checked' : ''}>
                      <div class="address-card" style="width:100%;">
                        <div class="flex items-center gap-2">
                          <span class="badge badge-neutral">${escapeHtml(a.label)}</span>
                          <strong>${escapeHtml(a.full_name)}</strong>
                          ${a.is_default ? '<span class="badge badge-success">Default</span>' : ''}
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:4px;">
                          ${escapeHtml(a.address_line1)}, ${escapeHtml(a.city)}, ${escapeHtml(a.state)} — <strong>${escapeHtml(a.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Mobile: ${escapeHtml(a.phone)}</p>
                      </div>
                    </label>
                  `).join('')}
                  <label class="saved-address-option">
                    <input type="radio" name="selected_address" value="__NEW__" ${addresses.length === 0 ? 'checked' : ''}>
                    <div class="address-card" style="width:100%;">
                      <strong>+ Use a New Shipping Address</strong>
                    </div>
                  </label>
                </div>
              </div>
            ` : ''}

            <!-- Custom Shipping Address Form -->
            <div class="card card-elevated" id="new-address-section" style="margin-bottom:var(--space-6);${addresses.length > 0 ? 'display:none;' : ''}">
              <h3 style="margin-bottom:var(--space-4);">Delivery Address Details</h3>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="checkout-name">Full Name *</label>
                  <input type="text" id="checkout-name" class="form-input" value="${escapeAttr(user?.name || '')}" placeholder="e.g. Mahendra Gurjar">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-phone">Mobile Number (10 digits) *</label>
                  <input type="tel" id="checkout-phone" class="form-input" value="${escapeAttr(user?.phone || '')}" placeholder="9876543210">
                </div>
              </div>
              <div class="form-group" style="margin-top:var(--space-4);">
                <label class="form-label" for="checkout-address">Address Line 1 *</label>
                <input type="text" id="checkout-address" class="form-input" placeholder="House / Flat No., Building, Street">
              </div>
              <div class="form-row" style="margin-top:var(--space-4);">
                <div class="form-group">
                  <label class="form-label" for="checkout-city">City *</label>
                  <input type="text" id="checkout-city" class="form-input" placeholder="Jodhpur">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-state">State *</label>
                  <input type="text" id="checkout-state" class="form-input" value="Rajasthan">
                </div>
              </div>
              <div class="form-row" style="margin-top:var(--space-4);">
                <div class="form-group">
                  <label class="form-label" for="checkout-pin">PIN Code (6 digits) *</label>
                  <input type="text" id="checkout-pin" class="form-input" maxlength="6" placeholder="342001">
                </div>
                ${hasJwt ? `
                  <div class="form-group" style="display:flex;align-items:flex-end;">
                    <label class="flex items-center gap-2 text-sm" style="cursor:pointer;padding-bottom:8px;">
                      <input type="checkbox" id="save-new-address-cb" checked> Save address to my profile
                    </label>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Payment Selection -->
            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Payment Method</h3>
              <div class="payment-options">
                <label class="payment-option">
                  <input type="radio" name="payment" value="cod" checked>
                  <div class="payment-card">
                    <span>💵</span>
                    <div>
                      <strong>Cash on Delivery (COD)</strong>
                      <span class="text-secondary text-sm">Instant order confirmation — pay ₹${finalTotal.toLocaleString('en-IN')} at delivery</span>
                    </div>
                  </div>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="upi">
                  <div class="payment-card">
                    <span>📱</span>
                    <div>
                      <strong>UPI / Razorpay Gateway (Pending Verification Mode)</strong>
                      <span class="text-secondary text-sm">Creates a Pending payment intent ready for Razorpay webhook/signature verification</span>
                    </div>
                  </div>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="card">
                  <div class="payment-card">
                    <span>💳</span>
                    <div>
                      <strong>Card via Razorpay (Pending Verification Mode)</strong>
                      <span class="text-secondary text-sm">Card credentials are never stored on ShopSathi servers</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="checkout-summary">
            <div class="card card-elevated" style="position:sticky;top:140px;">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              ${cart.map(item => `
                <div class="summary-item">
                  <div>
                    <span class="text-sm">${escapeHtml(item.name)}</span>
                    <span class="text-secondary text-sm"> × ${item.quantity}</span>
                  </div>
                  <span class="text-sm">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>`).join('')}
              <div class="divider"></div>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${freeShipping ? 'text-success' : ''}" style="font-weight:600;">${freeShipping ? 'Free' : '₹49'}</span>
              </div>
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total Payable</span>
                <span>₹${finalTotal.toLocaleString('en-IN')}</span>
              </div>
              <div id="checkout-error" class="auth-error-msg" style="display:none;margin-top:var(--space-3);"></div>
              <button type="button" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-5);" id="place-order-btn">
                Place Order — ₹${finalTotal.toLocaleString('en-IN')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const newAddrSection = container.querySelector('#new-address-section');
  container.querySelectorAll('input[name="selected_address"]').forEach(radio => {
    radio.addEventListener('change', () => {
      if (newAddrSection) {
        newAddrSection.style.display = radio.value === '__NEW__' ? 'block' : 'none';
      }
    });
  });

  const placeBtn = container.querySelector('#place-order-btn');
  const errBox = container.querySelector('#checkout-error');

  placeBtn?.addEventListener('click', async () => {
    errBox.style.display = 'none';
    const selectedAddrRadio = container.querySelector('input[name="selected_address"]:checked');
    const selectedAddressId = selectedAddrRadio ? selectedAddrRadio.value : '__NEW__';
    const paymentMethod = container.querySelector('input[name="payment"]:checked')?.value || 'cod';

    const payload = {
      payment_method: paymentMethod,
      idempotency_key: idempotencyKey,
      items: cart.map(i => ({ product_id: i.product_id, quantity: i.quantity })),
    };

    if (selectedAddressId && selectedAddressId !== '__NEW__') {
      payload.address_id = selectedAddressId;
    } else {
      const fullName = container.querySelector('#checkout-name').value.trim();
      const phone = container.querySelector('#checkout-phone').value.trim();
      const line1 = container.querySelector('#checkout-address').value.trim();
      const city = container.querySelector('#checkout-city').value.trim();
      const state = container.querySelector('#checkout-state').value.trim();
      const pincode = container.querySelector('#checkout-pin').value.trim();

      if (!fullName || !phone || !line1 || !city || !state || !/^\d{6}$/.test(pincode)) {
        errBox.textContent = 'Please complete all shipping fields including a valid 6-digit PIN code.';
        errBox.style.display = 'block';
        return;
      }

      if (hasJwt && container.querySelector('#save-new-address-cb')?.checked) {
        try {
          const savedAddr = await createAddress({
            label: 'Home',
            full_name: fullName,
            phone,
            address_line1: line1,
            city,
            state,
            pincode,
            is_default: addresses.length === 0,
          });
          payload.address_id = savedAddr.address_id;
        } catch {
          payload.shipping_address = { full_name: fullName, phone, address_line1: line1, city, state, pincode };
        }
      } else {
        payload.shipping_address = { full_name: fullName, phone, address_line1: line1, city, state, pincode };
      }
    }

    placeBtn.disabled = true;
    placeBtn.textContent = 'Placing Order...';
    try {
      const order = await checkoutOrder(payload);
      clearCart();
      showToast(`Order ${order.order_id} placed successfully!`, 'success');
      window.location.hash = `/order-confirmation/${order.order_id}`;
    } catch (err) {
      errBox.textContent = err.message || 'Unable to place order. Please check stock and try again.';
      errBox.style.display = 'block';
      showToast(err.message || 'Checkout failed', 'error');
      placeBtn.disabled = false;
      placeBtn.textContent = `Place Order — ₹${finalTotal.toLocaleString('en-IN')}`;
    }
  });
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return String(str || '').replace(/"/g, '&quot;');
}
