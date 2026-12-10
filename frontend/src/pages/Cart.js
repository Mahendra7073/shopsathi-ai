/**
 * ShopSathi Cart Page (Synced with Backend /cart when logged in via JWT)
 */
import {
  getCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  getCartTotal,
  getAuthToken,
  replaceCartFromBackend,
} from '../store/index.js';
import {
  resolveImageUrl,
  FALLBACK_PRODUCT_IMAGE,
  formatCategoryDisplay,
  getServerCart,
  updateServerCartItem,
  removeServerCartItem,
  clearServerCart,
  syncServerCart,
} from '../services/api.js';
import { showToast } from '../components/common/Toast.js';
import { showModal } from '../components/common/Modal.js';

export async function renderCart(container) {
  const hasJwt = Boolean(getAuthToken());

  if (hasJwt) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your cart...</p></div>
        </div>
      </div>`;
    try {
      const localItems = getCart();
      let serverCart = await getServerCart();
      // If user added guest items before logging in, merge them safely
      if (serverCart.items.length === 0 && localItems.length > 0) {
        serverCart = await syncServerCart(
          localItems.map(i => ({ product_id: i.product_id, quantity: i.quantity }))
        );
      }
      replaceCartFromBackend(serverCart);
    } catch {
      // Keep cached items if transient network issue
    }
  }

  function render() {
    const cart = getCart();
    const total = getCartTotal();
    const freeDeliveryThreshold = 499;
    const freeShipping = total >= freeDeliveryThreshold;

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="page-content">
          <div class="container">
            <div class="empty-state" style="min-height:60vh;">
              <div class="empty-state-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Explore Products</a>
            </div>
          </div>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="page-header">
            <h1>Shopping Cart</h1>
            <p>${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart</p>
          </div>

          <div class="cart-layout">
            <div class="cart-items">
              ${cart.map(item => `
                <div class="cart-item card" data-id="${item.product_id}">
                  <div class="cart-item-image">
                    <img
                      src="${resolveImageUrl(item.image_url)}"
                      alt="${escapeHtml(item.name)}"
                      style="width:56px;height:56px;object-fit:contain;border-radius:8px;"
                      onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';"
                    />
                  </div>
                  <div class="cart-item-info">
                    <h4><a href="#/products/${item.product_id}">${escapeHtml(item.name)}</a></h4>
                    <p class="text-secondary text-sm">${escapeHtml(item.brand || formatCategoryDisplay(item.category) || '')}</p>
                    <span class="product-price">₹${Number(item.price).toLocaleString('en-IN')}</span>
                    ${typeof item.stock === 'number' && item.stock <= 10 ? `<span class="text-sm" style="color:var(--color-warning);margin-left:8px;">(${item.stock} left)</span>` : ''}
                  </div>
                  <div class="cart-item-qty">
                    <div class="qty-selector">
                      <button type="button" class="btn btn-ghost qty-btn qty-dec" data-id="${item.product_id}" aria-label="Decrease">−</button>
                      <span class="qty-value">${item.quantity}</span>
                      <button type="button" class="btn btn-ghost qty-btn qty-inc" data-id="${item.product_id}" aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div class="cart-item-total">
                    <strong>₹${(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                  </div>
                  <button type="button" class="btn btn-ghost cart-remove-btn" data-id="${item.product_id}" aria-label="Remove">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>`).join('')}
            </div>

            <div class="cart-summary card card-elevated">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${freeShipping ? 'text-success' : ''}" style="font-weight:600;">${freeShipping ? 'Free' : '₹49'}</span>
              </div>
              ${!freeShipping ? `<p class="text-secondary text-sm" style="margin-top:4px;">Add ₹${(freeDeliveryThreshold - total).toLocaleString('en-IN')} more for Free Delivery.</p>` : ''}
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total</span>
                <span>₹${(total + (freeShipping ? 0 : 49)).toLocaleString('en-IN')}</span>
              </div>
              <a href="#/checkout" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-4);" id="proceed-checkout-btn">Proceed to Checkout</a>
              <button type="button" class="btn btn-ghost" style="width:100%;margin-top:var(--space-2);font-size:var(--font-sm);" id="clear-cart-btn">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>`;

    container.querySelectorAll('.qty-dec').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const item = getCart().find(i => i.product_id === id);
        if (item && item.quantity > 1) {
          const nextQty = item.quantity - 1;
          if (getAuthToken()) {
            try {
              const serverCart = await updateServerCartItem(id, nextQty);
              replaceCartFromBackend(serverCart);
            } catch (err) {
              showToast(err.message || 'Failed to update quantity', 'error');
              return;
            }
          } else {
            updateCartQuantity(id, nextQty);
          }
          render();
        }
      });
    });

    container.querySelectorAll('.qty-inc').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const item = getCart().find(i => i.product_id === id);
        if (item) {
          if (typeof item.stock === 'number' && item.quantity >= item.stock) {
            showToast(`Maximum available stock (${item.stock}) reached`, 'warning');
            return;
          }
          const nextQty = item.quantity + 1;
          if (getAuthToken()) {
            try {
              const serverCart = await updateServerCartItem(id, nextQty);
              replaceCartFromBackend(serverCart);
            } catch (err) {
              showToast(err.message || 'Failed to update quantity', 'error');
              return;
            }
          } else {
            updateCartQuantity(id, nextQty);
          }
          render();
        }
      });
    });

    container.querySelectorAll('.cart-remove-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        if (getAuthToken()) {
          try {
            const serverCart = await removeServerCartItem(id);
            replaceCartFromBackend(serverCart);
          } catch (err) {
            showToast(err.message || 'Failed to remove item', 'error');
            return;
          }
        } else {
          removeFromCart(id);
        }
        showToast('Item removed from cart', 'info');
        render();
      });
    });

    container.querySelector('#clear-cart-btn')?.addEventListener('click', async () => {
      const confirmed = await showModal({
        title: 'Clear Cart',
        message: 'Are you sure you want to remove all items from your cart?',
        confirmText: 'Clear All',
        type: 'danger',
      });
      if (confirmed) {
        if (getAuthToken()) {
          try {
            const serverCart = await clearServerCart();
            replaceCartFromBackend(serverCart);
          } catch (err) {
            showToast(err.message || 'Failed to clear cart', 'error');
            return;
          }
        } else {
          clearCart();
        }
        showToast('Cart cleared', 'info');
        render();
      }
    });
  }

  render();
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
