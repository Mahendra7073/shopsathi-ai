/**
 * Enterprise Admin Sections: Analytics Charts (16), Inventory/Suppliers/POs, Returns/Refunds, Finance/Expenses
 */
import {
  adjustAdminInventory,
  createAdminExpense,
  createAdminPurchaseOrder,
  createAdminRefund,
  createAdminSupplier,
  downloadAuthorizedCsv,
  getAdminFinanceSummary,
  getAdminInventoryOverview,
  getAdminPurchaseOrders,
  getAdminRefunds,
  getAdminReturns,
  getAdminSuppliers,
  getEnterpriseCharts,
  receiveAdminPurchaseOrder,
  reviewAdminReturn,
  updateAdminRefund,
  updateAdminSupplier,
} from '../../services/api.js';
import { hasPermission } from '../../store/index.js';
import { showToast } from '../../components/common/Toast.js';
import { escapeHtml, escapeAttr } from '../../utils/html.js';
import {
  formatInr,
  renderBarChartSvg,
  renderDonutChartSvg,
  renderHorizontalProgressList,
  renderLineChartSvg,
} from './chartsRenderer.js';

export async function renderAnalyticsChartsSection(body, dateState) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading 16 live analytics charts...</p></div>`;
  try {
    const res = await getEnterpriseCharts(dateState);
    const ch = res.charts || {};
    body.innerHTML = `
      <div class="ea-card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <h3 style="margin:0;">Analytics &amp; Business Intelligence (${escapeHtml(res.window_label || '')})</h3>
          <p style="margin:2px 0 0;color:var(--ea-muted);font-size:0.82rem;">All 16 visualizations computed live from SQLAlchemy database records. No fabricated figures.</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <label for="ea-granularity" style="font-size:0.8rem;font-weight:600;">Granularity:</label>
          <select id="ea-granularity" class="ea-select">
            <option value="daily" ${dateState.granularity === 'daily' ? 'selected' : ''}>Daily</option>
            <option value="weekly" ${dateState.granularity === 'weekly' ? 'selected' : ''}>Weekly</option>
            <option value="monthly" ${dateState.granularity === 'monthly' ? 'selected' : ''}>Monthly</option>
            <option value="yearly" ${dateState.granularity === 'yearly' ? 'selected' : ''}>Yearly</option>
          </select>
        </div>
      </div>

      <div class="ea-charts-grid">
        <div class="ea-chart-card">
          <div class="ea-chart-title">1. Sales Revenue Trend</div>
          <div class="ea-chart-sub">Active gross revenue across selected ${escapeHtml(res.granularity)} buckets</div>
          ${renderLineChartSvg(ch.sales_trend, { labelKey: 'period', valueKey: 'revenue', formatVal: formatInr, color: '#4f46e5' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">2. Revenue vs COGS &amp; Expenses</div>
          <div class="ea-chart-sub">Solid green: revenue · Dashed amber: recorded cost &amp; expenses</div>
          ${renderLineChartSvg(ch.sales_trend, { labelKey: 'period', valueKey: 'revenue', secondaryKey: 'cost_and_expense', formatVal: formatInr, color: '#059669', secondaryColor: '#d97706' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">3. Category-Wise Sales Revenue</div>
          <div class="ea-chart-sub">Gross sales grouped by catalog category</div>
          ${renderDonutChartSvg(ch.category_sales, { labelKey: 'category', valueKey: 'revenue', formatVal: formatInr })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">4. Top Selling Products</div>
          <div class="ea-chart-sub">Highest revenue-generating active SKUs</div>
          ${renderHorizontalProgressList(ch.top_products, { labelKey: 'name', valueKey: 'revenue', formatVal: formatInr, color: '#059669' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">5. Lowest Performing SKUs (by Stock Left vs Units Sold)</div>
          <div class="ea-chart-sub">Slow-moving inventory candidates</div>
          ${renderHorizontalProgressList(ch.least_products, { labelKey: 'name', valueKey: 'stock', formatVal: (v) => `${v} in stock`, color: '#d97706' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">6. Real COD vs Online Demo Simulations</div>
          <div class="ea-chart-sub">Demo attempts never contribute to real revenue</div>
          ${renderBarChartSvg(ch.payment_mix, { labelKey: 'label', valueKey: 'count', formatVal: (v) => `${v} tx`, color: '#0ea5e9' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">7. Order Status Distribution</div>
          <div class="ea-chart-sub">Fulfillment lifecycle mix</div>
          ${renderDonutChartSvg(ch.order_status_dist, { labelKey: 'status', valueKey: 'count', formatVal: (v) => `${v} orders` })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">8. New vs Returning Customer Orders</div>
          <div class="ea-chart-sub">Solid: Returning buyers · Dashed: First-time buyers</div>
          ${renderLineChartSvg(ch.customer_retention_trend, { labelKey: 'period', valueKey: 'returning', secondaryKey: 'new', formatVal: (v) => `${v} orders`, color: '#6366f1', secondaryColor: '#10b981' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">9. Customer Lifetime Value Segments</div>
          <div class="ea-chart-sub">VIP (&ge; ₹5,000), Repeat, and Starter cohorts</div>
          ${renderDonutChartSvg(ch.customer_segments, { labelKey: 'segment', valueKey: 'count', formatVal: (v) => `${v} customers` })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">10. Returns Status Breakdown</div>
          <div class="ea-chart-sub">Requested vs Approved vs Completed returns</div>
          ${renderBarChartSvg(ch.returns_breakdown, { labelKey: 'status', valueKey: 'count', formatVal: (v) => `${v} returns`, color: '#dc2626' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">11. Inventory Stock Health</div>
          <div class="ea-chart-sub">Active SKU counts per stock threshold band</div>
          ${renderBarChartSvg(ch.stock_health, { labelKey: 'bucket', valueKey: 'count', formatVal: (v) => `${v} SKUs`, color: '#8b5cf6' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">12. AI Resolution vs Human Escalation</div>
          <div class="ea-chart-sub">Automated AI audit logs vs Tier-2 escalations</div>
          ${renderDonutChartSvg(ch.support_ai_split, { labelKey: 'label', valueKey: 'count', formatVal: (v) => `${v} calls` })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">13. Support Tickets by Category</div>
          <div class="ea-chart-sub">Customer issue concentration</div>
          ${renderBarChartSvg(ch.ticket_categories, { labelKey: 'category', valueKey: 'count', formatVal: (v) => `${v} tickets`, color: '#f59e0b' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">14. Weekday Order Velocity</div>
          <div class="ea-chart-sub">Order volume across Monday-Sunday</div>
          ${renderBarChartSvg(ch.weekday_activity, { labelKey: 'day', valueKey: 'orders', formatVal: (v) => `${v} orders`, color: '#4f46e5' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">15. Department Headcount</div>
          <div class="ea-chart-sub">Staff allocation across enterprise departments</div>
          ${renderHorizontalProgressList(ch.department_headcount, { labelKey: 'department', valueKey: 'staff_count', formatVal: (v) => `${v} staff`, color: '#0ea5e9' })}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">16. Revenue Realization &amp; Operational Expenses</div>
          <div class="ea-chart-sub">Gross active orders vs COD collected vs pending vs refunds</div>
          ${renderHorizontalProgressList(ch.revenue_funnel, { labelKey: 'stage', valueKey: 'amount', formatVal: formatInr, color: '#059669' })}
        </div>
      </div>`;

    document.getElementById('ea-granularity')?.addEventListener('change', (e) => {
      dateState.granularity = e.target.value;
      renderAnalyticsChartsSection(body, dateState);
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderInventorySection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Inventory, Suppliers &amp; Purchase Orders...</p></div>`;
  try {
    const [inv, suppliers, pos] = await Promise.all([
      getAdminInventoryOverview(),
      getAdminSuppliers().catch(() => []),
      getAdminPurchaseOrders().catch(() => []),
    ]);
    const canAdjust = hasPermission('inventory.adjust');

    body.innerHTML = `
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Active SKUs</span><div class="ea-kpi-value">${inv.active_skus} / ${inv.total_skus}</div><span class="ea-kpi-sub">Total units: ${inv.total_units}</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Low / Out of Stock</span><div class="ea-kpi-value">${inv.low_stock_count} (${inv.out_of_stock_count} OOS)</div><span class="ea-kpi-sub">Below reorder threshold</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Retail Stock Value</span><div class="ea-kpi-value">${formatInr(inv.retail_inventory_value)}</div><span class="ea-kpi-sub">Selling price valuation</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Verified Cost Value</span><div class="ea-kpi-value">${inv.verified_cost_value !== null ? formatInr(inv.verified_cost_value) : 'N/A'}</div><span class="ea-kpi-sub">SKUs w/ cost: ${escapeHtml(inv.cost_sku_coverage)}</span></div>
      </div>

      ${canAdjust ? `
      <div class="ea-card">
        <h3 style="margin-top:0;">Stock Adjustment Ledger &amp; Purchase Orders</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;">
          <form id="ea-inv-adjust-form" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
            <strong style="font-size:0.88rem;">Quick Stock Adjustment (+/-)</strong>
            <div class="ea-form-grid" style="margin-top:8px;">
              <input class="ea-search-input" name="product_id" placeholder="Product ID (e.g. PRD101)" required>
              <input class="ea-search-input" name="change_qty" type="number" placeholder="Change (+/- e.g. 10 or -2)" required>
              <select class="ea-select" name="reason">
                <option value="manual_adjustment">Manual Adjustment</option>
                <option value="cycle_count">Cycle Count</option>
                <option value="damaged">Damaged / Shrinkage</option>
              </select>
              <input class="ea-search-input" name="note" placeholder="Audit note">
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top:10px;" type="submit">Record Adjustment</button>
          </form>

          <form id="ea-po-form" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
            <strong style="font-size:0.88rem;">Create Purchase Order</strong>
            <div class="ea-form-grid" style="margin-top:8px;">
              <select class="ea-select" name="supplier_id" required>
                <option value="">Select Supplier...</option>
                ${suppliers.map((s) => `<option value="${escapeAttr(s.supplier_id)}">${escapeHtml(s.name)} (${escapeHtml(s.supplier_id)})</option>`).join('')}
              </select>
              <input class="ea-search-input" name="product_id" placeholder="Product ID (e.g. PRD101)" required>
              <input class="ea-search-input" name="quantity" type="number" min="1" placeholder="Quantity" required>
              <input class="ea-search-input" name="unit_cost" type="number" min="1" step="0.01" placeholder="Unit Cost (₹)" required>
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top:10px;" type="submit">Submit Purchase Order</button>
          </form>
        </div>
      </div>` : ''}

      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">Purchase Orders (${pos.length})</h3>
        </div>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>PO ID</th><th>Supplier</th><th>Product</th><th>Qty</th><th>Total Cost</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${pos.length ? pos.map((po) => `
                <tr>
                  <td><strong>${escapeHtml(po.po_id)}</strong></td>
                  <td>${escapeHtml(po.supplier_name)}</td>
                  <td>${escapeHtml(po.product_name)} (${escapeHtml(po.product_id)})</td>
                  <td>${po.quantity}</td>
                  <td>${formatInr(po.total_cost)}</td>
                  <td><span class="badge ${po.status === 'Received' ? 'badge-success' : 'badge-warning'}">${escapeHtml(po.status)}</span></td>
                  <td>${po.status === 'Ordered' && canAdjust ? `<button type="button" class="btn btn-primary btn-sm ea-receive-po" data-po="${escapeAttr(po.po_id)}">Mark Received</button>` : '—'}</td>
                </tr>`).join('') : '<tr><td colspan="7">No purchase orders created yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">Suppliers (${suppliers.length})</h3>
        </div>
        ${canAdjust ? `
          <form id="ea-supplier-form" class="ea-form-grid" style="margin-bottom:12px;">
            <input class="ea-search-input" name="name" placeholder="Supplier Name" required>
            <input class="ea-search-input" name="contact_person" placeholder="Contact Person">
            <input class="ea-search-input" name="phone" placeholder="Phone">
            <input class="ea-search-input" name="city" placeholder="City">
            <button type="submit" class="btn btn-secondary btn-sm">+ Add Supplier</button>
          </form>` : ''}
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Supplier</th><th>Contact</th><th>Phone</th><th>City</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${suppliers.map((s) => `
                <tr>
                  <td>${escapeHtml(s.supplier_id)}</td>
                  <td><strong>${escapeHtml(s.name)}</strong></td>
                  <td>${escapeHtml(s.contact_person || '—')}</td>
                  <td>${escapeHtml(s.phone || '—')}</td>
                  <td>${escapeHtml(s.city || '—')}</td>
                  <td><span class="badge ${s.status === 'active' ? 'badge-success' : 'badge-danger'}">${escapeHtml(s.status || 'active')}</span></td>
                  <td>${canAdjust ? `<button type="button" class="btn btn-secondary btn-sm ea-toggle-sup-status" data-sup="${escapeAttr(s.supplier_id)}" data-status="${escapeAttr(s.status || 'active')}">${s.status === 'active' ? 'Disable' : 'Activate'}</button>` : '—'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Recent Stock Movement Ledger</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Movement</th><th>Product</th><th>Delta</th><th>Before &rarr; After</th><th>Reason</th><th>Actor</th></tr></thead>
            <tbody>
              ${inv.recent_movements.length ? inv.recent_movements.map((m) => `
                <tr>
                  <td><code>${escapeHtml(m.movement_id)}</code></td>
                  <td>${escapeHtml(m.product_name)} (${escapeHtml(m.product_id)})</td>
                  <td><strong style="color:${m.change_qty >= 0 ? 'var(--ea-success)' : 'var(--ea-danger)'};">${m.change_qty >= 0 ? '+' : ''}${m.change_qty}</strong></td>
                  <td>${m.previous_stock} &rarr; ${m.new_stock}</td>
                  <td>${escapeHtml(m.reason)} ${m.note ? `— <small>${escapeHtml(m.note)}</small>` : ''}</td>
                  <td>${escapeHtml(m.actor_id || 'System')}</td>
                </tr>`).join('') : '<tr><td colspan="6">No stock movements logged yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    document.getElementById('ea-inv-adjust-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await adjustAdminInventory({
          product_id: String(fd.get('product_id') || ''),
          change_qty: Number(fd.get('change_qty')),
          reason: String(fd.get('reason') || 'manual_adjustment'),
          note: String(fd.get('note') || '') || undefined,
        });
        showToast('Inventory adjusted & logged.', 'success');
        await renderInventorySection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('ea-po-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await createAdminPurchaseOrder({
          supplier_id: String(fd.get('supplier_id') || ''),
          product_id: String(fd.get('product_id') || ''),
          quantity: Number(fd.get('quantity')),
          unit_cost: Number(fd.get('unit_cost')),
        });
        showToast('Purchase Order created.', 'success');
        await renderInventorySection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('ea-supplier-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await createAdminSupplier({
          name: String(fd.get('name') || ''),
          contact_person: String(fd.get('contact_person') || '') || undefined,
          phone: String(fd.get('phone') || '') || undefined,
          city: String(fd.get('city') || '') || undefined,
        });
        showToast('Supplier added.', 'success');
        await renderInventorySection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    body.querySelectorAll('.ea-receive-po').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await receiveAdminPurchaseOrder(btn.dataset.po);
          showToast(`Purchase Order ${btn.dataset.po} received & stock updated.`, 'success');
          await renderInventorySection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });

    body.querySelectorAll('.ea-toggle-sup-status').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const nextStatus = btn.dataset.status === 'active' ? 'inactive' : 'active';
        try {
          await updateAdminSupplier(btn.dataset.sup, { status: nextStatus });
          showToast(`Supplier ${btn.dataset.sup} marked ${nextStatus}.`, 'success');
          await renderInventorySection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderReturnsRefundsSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Returns &amp; Refunds...</p></div>`;
  try {
    const [returnsList, refundsList] = await Promise.all([
      getAdminReturns().catch(() => []),
      getAdminRefunds().catch(() => []),
    ]);
    const canManageReturns = hasPermission('returns.manage');
    const canRefund = hasPermission('orders.refund');

    body.innerHTML = `
      <div class="ea-card">
        <h3 style="margin-top:0;">Return Requests (${returnsList.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Return ID</th><th>Order ID</th><th>Customer</th><th>Amount</th><th>Reason</th><th>Status</th><th>Review Action</th></tr></thead>
            <tbody>
              ${returnsList.map((r) => `
                <tr>
                  <td><strong>${escapeHtml(r.return_id)}</strong></td>
                  <td>${escapeHtml(r.order_id)}</td>
                  <td>${escapeHtml(r.customer_id || '—')}</td>
                  <td>${formatInr(r.order_amount)}</td>
                  <td>${escapeHtml(r.reason)}</td>
                  <td><span class="badge ${r.status === 'Completed' ? 'badge-success' : r.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${escapeHtml(r.status)}</span></td>
                  <td>
                    ${canManageReturns ? `
                      <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button class="btn btn-secondary btn-sm ea-ret-btn" data-id="${escapeAttr(r.return_id)}" data-status="Approved">Approve</button>
                        <button class="btn btn-primary btn-sm ea-ret-btn" data-id="${escapeAttr(r.return_id)}" data-status="Completed">Complete &amp; Restock</button>
                        <button class="btn btn-danger btn-sm ea-ret-btn" data-id="${escapeAttr(r.return_id)}" data-status="Rejected">Reject</button>
                      </div>` : '—'}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Refunds Ledger (${refundsList.length})</h3>
        ${canRefund ? `
          <form id="ea-create-refund-form" class="ea-form-grid" style="margin-bottom:12px;">
            <input class="ea-search-input" name="order_id" placeholder="Order ID (duplicate-protected)" required>
            <input class="ea-search-input" name="amount" type="number" step="0.01" placeholder="Amount (optional, defaults to order total)">
            <input class="ea-search-input" name="admin_notes" placeholder="Reason / Notes">
            <button class="btn btn-primary btn-sm" type="submit">Initiate Refund</button>
          </form>` : ''}
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Refund ID</th><th>Order</th><th>Customer</th><th>Method</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              ${refundsList.map((rf) => `
                <tr>
                  <td><strong>${escapeHtml(rf.refund_id)}</strong></td>
                  <td>${escapeHtml(rf.order_id)}</td>
                  <td>${escapeHtml(rf.customer_id || '—')}</td>
                  <td>${escapeHtml((rf.payment_method || 'cod').toUpperCase())}</td>
                  <td><strong>${formatInr(rf.amount)}</strong></td>
                  <td><span class="badge ${rf.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${escapeHtml(rf.status)}</span></td>
                  <td>
                    ${canRefund && rf.status !== 'Completed' ? `<button class="btn btn-primary btn-sm ea-ref-complete" data-id="${escapeAttr(rf.refund_id)}">Mark Completed</button>` : 'Done'}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    body.querySelectorAll('.ea-ret-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await reviewAdminReturn(btn.dataset.id, { status: btn.dataset.status, restock_product: btn.dataset.status === 'Completed' });
          showToast(`Return ${btn.dataset.id} -> ${btn.dataset.status}`, 'success');
          await renderReturnsRefundsSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });

    document.getElementById('ea-create-refund-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const amtRaw = String(fd.get('amount') || '').trim();
      try {
        await createAdminRefund({
          order_id: String(fd.get('order_id') || ''),
          amount: amtRaw ? Number(amtRaw) : undefined,
          admin_notes: String(fd.get('admin_notes') || '') || undefined,
        });
        showToast('Refund initiated.', 'success');
        await renderReturnsRefundsSection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    body.querySelectorAll('.ea-ref-complete').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await updateAdminRefund(btn.dataset.id, { status: 'Completed' });
          showToast(`Refund ${btn.dataset.id} completed.`, 'success');
          await renderReturnsRefundsSection(body);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}

export async function renderFinanceSection(body) {
  body.innerHTML = `<div class="loading-container"><div class="spinner"></div><p>Loading Financial Summary...</p></div>`;
  try {
    const fin = await getAdminFinanceSummary();
    const canManage = hasPermission('finance.manage');
    const canExport = hasPermission('reports.export');
    const vp = fin.verified_profit || {};

    body.innerHTML = `
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Gross Active Revenue</span><div class="ea-kpi-value">${formatInr(fin.gross_revenue)}</div><span class="ea-kpi-sub">Excludes Cancelled &amp; Returned</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">COD Collected (Paid)</span><div class="ea-kpi-value" style="color:var(--ea-success);">${formatInr(fin.cod_collected)}</div><span class="ea-kpi-sub">Real settled cash</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">COD Pending Collection</span><div class="ea-kpi-value" style="color:var(--ea-warning);">${formatInr(fin.cod_pending)}</div><span class="ea-kpi-sub">Awaiting delivery/collection</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Operational Expenses</span><div class="ea-kpi-value">${formatInr(fin.expenses_total)}</div><span class="ea-kpi-sub">Refunds: ${formatInr(fin.refunds_total)}</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Verified Net Profit</span><div class="ea-kpi-value">${vp.available ? formatInr(vp.value) : 'N/A'}</div><span class="ea-kpi-sub">${escapeHtml(vp.note || '')}</span></div>
      </div>

      <div class="ea-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <span class="badge badge-warning">DEMO_ONLY Online Simulations Isolated</span>
          <p style="margin:6px 0 0;font-size:0.84rem;color:var(--ea-muted);">Demo attempts (${fin.demo_online.attempts_total} total, ${fin.demo_online.success_count} simulated success) are strictly excluded from revenue &amp; accounting.</p>
        </div>
        ${canExport ? `<button id="ea-export-finance-csv" class="btn btn-primary btn-sm">Export Finance CSV</button>` : ''}
      </div>

      ${canManage ? `
      <div class="ea-card">
        <h3 style="margin-top:0;">Record Operational Expense</h3>
        <form id="ea-expense-form" class="ea-form-grid">
          <select class="ea-select" name="category">
            <option value="Logistics">Logistics</option>
            <option value="Packaging">Packaging</option>
            <option value="Marketing">Marketing</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Salaries">Salaries</option>
            <option value="Other">Other</option>
          </select>
          <input class="ea-search-input" name="title" placeholder="Expense Title" required>
          <input class="ea-search-input" name="amount" type="number" step="0.01" min="1" placeholder="Amount (₹)" required>
          <input class="ea-date-input" name="expense_date" type="date">
          <button type="submit" class="btn btn-primary btn-sm">+ Add Expense</button>
        </form>
      </div>` : ''}

      <div class="ea-card">
        <h3 style="margin-top:0;">Recent Expenses</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Category</th><th>Title</th><th>Amount</th><th>Date</th><th>Recorded By</th></tr></thead>
            <tbody>
              ${fin.recent_expenses.length ? fin.recent_expenses.map((e) => `
                <tr>
                  <td><code>${escapeHtml(e.expense_id)}</code></td>
                  <td>${escapeHtml(e.category)}</td>
                  <td>${escapeHtml(e.title)}</td>
                  <td><strong>${formatInr(e.amount)}</strong></td>
                  <td>${e.expense_date ? new Date(e.expense_date).toLocaleDateString('en-IN') : '—'}</td>
                  <td>${escapeHtml(e.recorded_by || '—')}</td>
                </tr>`).join('') : '<tr><td colspan="6">No operational expenses recorded yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    document.getElementById('ea-export-finance-csv')?.addEventListener('click', async () => {
      try {
        await downloadAuthorizedCsv('/admin/finance/export.csv', 'shopsathi_finance_ledger.csv');
        showToast('Finance CSV exported.', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('ea-expense-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await createAdminExpense({
          category: String(fd.get('category') || 'Other'),
          title: String(fd.get('title') || ''),
          amount: Number(fd.get('amount')),
          expense_date: String(fd.get('expense_date') || '') || undefined,
        });
        showToast('Expense recorded.', 'success');
        await renderFinanceSection(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  } catch (err) {
    body.innerHTML = `<div class="ea-card"><p style="color:var(--ea-danger);">${escapeHtml(err.message)}</p></div>`;
  }
}
