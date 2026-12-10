/**
 * ShopSathi Order Confirmation Page
 * Displays confirmed backend order summary, shipping snapshot, and tracking CTAs.
 */
import { getOrderStatus } from '../services/api.js';
import { isAuthenticated } from '../store/index.js';
import { escapeHtml } from '../utils/html.js';

export async function renderOrderConfirmation(container, params) {
  const orderId = (params.id || '').toUpperCase();

  if (!isAuthenticated()) {
    window.location.hash = `/login?redirect=/order-confirmation/${orderId}`;
    return;
  }

  container.innerHTML = `
    <div class="page-content">
      <div class="container" style="max-width:780px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your confirmation...</p></div>
      </div>
    </div>`;

  try {
    const order = await getOrderStatus(orderId);
    const addr = order.shipping_address || {};
    const items = order.items && order.items.length > 0
      ? order.items
      : [{ product_id: order.product_id, product_name: order.product_name, quantity: order.quantity, unit_price: order.amount / Math.max(1, order.quantity), line_total: order.amount }];

    const payStatus = order.payment_status || 'Pending';
    const payLabel = payStatus === 'Paid'
      ? 'COD • Payment Collected'
      : payStatus === 'Cancelled'
        ? 'COD • Cancelled'
        : 'COD • Payment Pending (Pay on Delivery)';
    const payBadgeClass = payStatus === 'Paid'
      ? 'badge-success'
      : payStatus === 'Cancelled'
        ? 'badge-error'
        : 'badge-warning';

    container.innerHTML = `
      <div class="page-content">
        <div class="container" style="max-width:820px;">
          <div class="card card-elevated confirmation-hero" style="text-align:center;margin-bottom:var(--space-6);">
            <div class="confirmation-check">✓</div>
            <h1 style="margin-bottom:var(--space-2);">Order Placed Successfully!</h1>
            <p class="text-secondary">Thank you for shopping with ShopSathi AI. Your order has been saved to your account.</p>
            <div class="flex items-center justify-center gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
              <span class="badge badge-primary" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-order-id">Order ID: ${escapeHtml(order.order_id)}</span>
              <span class="badge badge-success" style="font-size:0.9rem;padding:6px 14px;">Status: ${escapeHtml(order.status)}</span>
              <span class="badge ${payBadgeClass}" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-payment-badge">${escapeHtml(payLabel)}</span>
            </div>
          </div>

          <div class="order-detail-grid">
            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Items Ordered</h3>
              ${items.map(it => `
                <div class="detail-row">
                  <div>
                    <a href="#/products/${it.product_id}"><strong>${escapeHtml(it.product_name)}</strong></a>
                    <div class="text-secondary text-sm">Qty: ${it.quantity} × ₹${Number(it.unit_price).toLocaleString('en-IN')}</div>
                  </div>
                  <strong>₹${Number(it.line_total).toLocaleString('en-IN')}</strong>
                </div>
              `).join('')}
              <div class="divider"></div>
              <div class="detail-row">
                <span>Subtotal</span>
                <span>₹${Number(order.subtotal ?? order.amount).toLocaleString('en-IN')}</span>
              </div>
              <div class="detail-row">
                <span>Delivery Fee</span>
                <span>${Number(order.delivery_fee || 0) === 0 ? '<strong class="text-success">Free</strong>' : `₹${Number(order.delivery_fee).toLocaleString('en-IN')}`}</span>
              </div>
              <div class="detail-row" style="font-size:1.05rem;">
                <strong>Total Payable</strong>
                <strong>₹${Number(order.amount).toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Delivery &amp; Payment</h3>
              <div class="detail-rows">
                <div class="detail-row">
                  <span>Expected Delivery</span>
                  <strong>${escapeHtml(order.expected_delivery || '3-5 business days')}</strong>
                </div>
                <div class="detail-row">
                  <span>Recipient</span>
                  <span>${escapeHtml(addr.full_name || order.customer_id)}</span>
                </div>
                ${addr.address_line1 ? `
                  <div class="detail-row" style="align-items:flex-start;">
                    <span>Address</span>
                    <span style="text-align:right;max-width:240px;">
                      ${escapeHtml(addr.address_line1)}, ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} - ${escapeHtml(addr.pincode)}
                    </span>
                  </div>
                ` : ''}
                ${order.payment_reference ? `
                  <div class="detail-row">
                    <span>Reference</span>
                    <span class="text-sm">${escapeHtml(order.payment_reference)}</span>
                  </div>
                ` : ''}
              </div>

              <div class="flex flex-col gap-3" style="margin-top:var(--space-5);">
                <a href="#/orders/${order.order_id}" class="btn btn-primary" style="width:100%;" id="track-confirmed-order-btn">Track Order Status</a>
                <a href="#/orders" class="btn btn-outline" style="width:100%;">View All Orders</a>
                <a href="#/products" class="btn btn-ghost" style="width:100%;">Continue Shopping</a>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  } catch (err) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load order confirmation</h3>
            <p>${escapeHtml(err.message)}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">Go to My Orders</a>
          </div>
        </div>
      </div>`;
  }
}
