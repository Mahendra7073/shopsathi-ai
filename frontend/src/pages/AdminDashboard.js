/**
 * ShopSathi Admin Dashboard
 * Secure live management portal for Metrics, Inventory/Products, Orders & Customers.
 */
import {
  createAdminProduct,
  deleteAdminProduct,
  formatCategoryDisplay,
  getAdminAiInsights,
  getAdminCategories,
  getAdminCustomerOrders,
  getAdminCustomers,
  getAdminDashboard,
  getAdminOrders,
  getAdminPaymentsOverview,
  getAdminProducts,
  getAdminWhatsAppOverview,
  retryAdminWhatsAppMessage,
  updateAdminCodPayment,
  updateAdminCustomerStatus,
  updateAdminOrderStatus,
  updateAdminProduct,
  updateAdminProductStock,
} from '../services/api.js';
import { isAdmin, isAuthenticated } from '../store/index.js';
import { showToast } from '../components/common/Toast.js';
import { escapeHtml, escapeAttr } from '../utils/html.js';

const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export async function renderAdminDashboard(container) {
  if (!isAuthenticated()) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Administrator Sign-In Required</h3>
            <p>Please sign in with an administrator account to access the ShopSathi Admin Portal.</p>
            <a href="#/login?redirect=/admin" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;
    return;
  }

  if (!isAdmin()) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;" id="admin-forbidden-state">
            <div class="empty-state-icon">⛔</div>
            <h3>403 — Access Denied</h3>
            <p>Your account does not have administrator privileges. Admin actions are protected on the backend.</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Return to Storefront</a>
          </div>
        </div>
      </div>`;
    return;
  }

  let activeTab = 'overview';
  let dashboard = null;
  let categories = [];

  // Filter states
  const prodState = { query: '', category: '', lowStockOnly: false, page: 1 };
  const orderState = { query: '', status: 'ALL', paymentMethod: 'ALL', paymentStatus: 'ALL', dateFrom: '', dateTo: '', page: 1 };
  let custQuery = '';

  let editingProduct = null;
  let showAddForm = false;
  let selectedOrder = null;
  let selectedCustomerOrders = null;

  container.innerHTML = `
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading Admin Dashboard...</p></div>
      </div>
    </div>`;

  try {
    [dashboard, categories] = await Promise.all([
      getAdminDashboard(10),
      getAdminCategories().catch(() => []),
    ]);
  } catch (err) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load Admin Dashboard</h3>
            <p>${escapeHtml(err.message)}</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Back Home</a>
          </div>
        </div>
      </div>`;
    return;
  }

  async function renderShell() {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="admin-header">
            <div>
              <span class="badge badge-primary" style="margin-bottom:6px;">Admin Portal</span>
              <h1>ShopSathi Control Center</h1>
              <p class="text-secondary text-sm">Real-time database metrics, inventory control, order fulfillment &amp; customer management.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn">Refresh Data</button>
              <a href="#/products" class="btn btn-ghost btn-sm">View Storefront →</a>
            </div>
          </div>

          <!-- KPI Metrics Cards -->
          <section class="admin-kpi-grid" id="admin-kpi-grid">
            <div class="card admin-kpi-card">
              <span class="kpi-label">Total Revenue</span>
              <strong class="kpi-value">₹${Number(dashboard.total_revenue || 0).toLocaleString('en-IN')}</strong>
              <span class="kpi-sub">Excluding cancelled/returned</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Total Orders</span>
              <strong class="kpi-value">${dashboard.total_orders}</strong>
              <span class="kpi-sub">${dashboard.pending_orders} pending • ${dashboard.delivered_orders} delivered</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Catalog Products</span>
              <strong class="kpi-value">${dashboard.total_products}</strong>
              <span class="kpi-sub">${dashboard.active_products} active SKUs</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Registered Customers</span>
              <strong class="kpi-value">${dashboard.total_customers}</strong>
              <span class="kpi-sub">${dashboard.active_customers} active accounts</span>
            </div>
            <div class="card admin-kpi-card ${dashboard.low_stock_count > 0 ? 'kpi-alert' : ''}">
              <span class="kpi-label">Low-Stock Alerts (&le;${dashboard.low_stock_threshold})</span>
              <strong class="kpi-value">${dashboard.low_stock_count}</strong>
              <span class="kpi-sub">Active items needing restock</span>
            </div>
          </section>

          <!-- Navigation Tabs -->
          <div class="admin-tabs" role="tablist">
            <button type="button" class="admin-tab ${activeTab === 'overview' ? 'active' : ''}" data-tab="overview">Overview</button>
            <button type="button" class="admin-tab ${activeTab === 'products' ? 'active' : ''}" data-tab="products">Products &amp; Inventory</button>
            <button type="button" class="admin-tab ${activeTab === 'orders' ? 'active' : ''}" data-tab="orders">Orders (${dashboard.total_orders})</button>
            <button type="button" class="admin-tab ${activeTab === 'payments' ? 'active' : ''}" data-tab="payments">Payments &amp; Demo</button>
            <button type="button" class="admin-tab ${activeTab === 'whatsapp' ? 'active' : ''}" data-tab="whatsapp">WhatsApp Support</button>
            <button type="button" class="admin-tab ${activeTab === 'customers' ? 'active' : ''}" data-tab="customers">Customers (${dashboard.total_customers})</button>
            <button type="button" class="admin-tab ${activeTab === 'ai-insights' ? 'active' : ''}" data-tab="ai-insights">AI Insights</button>
          </div>

          <div id="admin-tab-body"></div>
        </div>
      </div>`;

    container.querySelector('#admin-refresh-btn')?.addEventListener('click', async () => {
      dashboard = await getAdminDashboard(10);
      await renderShell();
      showToast('Dashboard metrics refreshed', 'info');
    });

    container.querySelectorAll('.admin-tab').forEach(btn => {
      btn.addEventListener('click', async () => {
        activeTab = btn.dataset.tab;
        container.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === activeTab));
        await renderTabBody();
      });
    });

    await renderTabBody();
  }

  async function renderTabBody() {
    const body = container.querySelector('#admin-tab-body');
    if (!body) return;
    body.innerHTML = `<div class="loading-container" style="padding:var(--space-8);"><div class="spinner"></div></div>`;

    if (activeTab === 'overview') {
      await renderOverviewTab(body);
    } else if (activeTab === 'products') {
      await renderProductsTab(body);
    } else if (activeTab === 'orders') {
      await renderOrdersTab(body);
    } else if (activeTab === 'payments') {
      await renderPaymentsTab(body);
    } else if (activeTab === 'whatsapp') {
      await renderWhatsAppTab(body);
    } else if (activeTab === 'customers') {
      await renderCustomersTab(body);
    } else if (activeTab === 'ai-insights') {
      await renderAiInsightsTab(body);
    }
  }

  async function renderOverviewTab(body) {
    const statusEntries = Object.entries(dashboard.status_breakdown || {});
    body.innerHTML = `
      <div class="admin-kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Collected (Real)</span>
          <strong class="kpi-value" style="color:#059669;">₹${Number(dashboard.cod_collected_amount || 0).toLocaleString('en-IN')}</strong>
          <span class="kpi-sub">${dashboard.cod_collected_count || 0} COD order(s) marked Collected</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Payment Pending</span>
          <strong class="kpi-value" style="color:#D97706;">₹${Number(dashboard.cod_pending_amount || 0).toLocaleString('en-IN')}</strong>
          <span class="kpi-sub">${dashboard.cod_pending_count || 0} active COD order(s) awaiting collection</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">Demo Online Attempts (Non-Revenue)</span>
          <strong class="kpi-value">${dashboard.demo_attempts_total || 0}</strong>
          <span class="kpi-sub">${dashboard.demo_success_count || 0} demo ok • ${dashboard.demo_failed_count || 0} demo failed (₹0 real revenue)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Order Status Breakdown</h3>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${statusEntries.map(([st, count]) => `
              <div class="status-stat-pill">
                <span>${escapeHtml(st)}</span>
                <strong>${count}</strong>
              </div>
            `).join('')}
          </div>

          <div class="divider"></div>
          <h3 style="margin-bottom:var(--space-3);">Recent Orders</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${(dashboard.recent_orders || []).map(o => `
                  <tr>
                    <td><strong>${escapeHtml(o.order_id)}</strong></td>
                    <td>${escapeHtml(o.customer_id)}</td>
                    <td>₹${Number(o.amount).toLocaleString('en-IN')}</td>
                    <td><span class="badge badge-neutral">${escapeHtml(o.status)}</span></td>
                    <td><button type="button" class="btn btn-ghost btn-sm quick-manage-order" data-id="${o.order_id}">Manage</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Low-Stock Inventory (&le; ${dashboard.low_stock_threshold} units)</h3>
          ${dashboard.low_stock_products.length === 0
            ? `<p class="text-secondary text-sm">All active products are well stocked.</p>`
            : `<div class="admin-table-wrap">
                <table class="admin-table">
                  <thead><tr><th>Product</th><th>Stock</th><th>Quick Restock</th></tr></thead>
                  <tbody>
                    ${dashboard.low_stock_products.map(p => `
                      <tr>
                        <td>
                          <strong>${escapeHtml(p.name)}</strong>
                          <div class="text-secondary" style="font-size:0.75rem;">${p.product_id} • ${escapeHtml(formatCategoryDisplay(p.category))}</div>
                        </td>
                        <td><span class="badge ${p.stock <= 0 ? 'badge-error' : 'badge-warning'}">${p.stock}</span></td>
                        <td>
                          <div class="flex gap-1">
                            <input type="number" min="0" value="${p.stock}" class="form-input admin-stock-input" data-pid="${p.product_id}" style="width:70px;padding:4px 8px;">
                            <button type="button" class="btn btn-primary btn-sm save-quick-stock" data-pid="${p.product_id}">Save</button>
                          </div>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`;

    body.querySelectorAll('.quick-manage-order').forEach(btn => {
      btn.addEventListener('click', async () => {
        orderState.query = btn.dataset.id;
        activeTab = 'orders';
        await renderShell();
      });
    });

    body.querySelectorAll('.save-quick-stock').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.pid;
        const input = body.querySelector(`.admin-stock-input[data-pid="${pid}"]`);
        const val = parseInt(input?.value, 10);
        if (isNaN(val) || val < 0) {
          showToast('Stock must be >= 0', 'warning');
          return;
        }
        try {
          await updateAdminProductStock(pid, val);
          dashboard = await getAdminDashboard(10);
          showToast(`Stock for ${pid} updated to ${val}`, 'success');
          await renderShell();
        } catch (err) {
          showToast(err.message || 'Failed to update stock', 'error');
        }
      });
    });
  }

  async function renderProductsTab(body) {
    let data;
    try {
      data = await getAdminProducts(prodState);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message)}</p></div>`;
      return;
    }

    const catOptions = (categories.length > 0
      ? categories
      : [
          { name: 'Electronics', display_name: 'Electronics' },
          { name: 'Fashion', display_name: 'Fashion' },
          { name: 'Footwear', display_name: 'Footwear' },
          { name: 'Home', display_name: 'Home & Kitchen' },
          { name: 'Beauty & Personal Care', display_name: 'Beauty & Personal Care' },
          { name: 'Sports & Fitness', display_name: 'Sports & Fitness' },
        ]);

    body.innerHTML = `
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-prod-search" class="form-input" value="${escapeAttr(prodState.query)}" placeholder="Search product ID, name, brand..." style="max-width:260px;">
            <select id="admin-prod-cat" class="form-input" style="max-width:200px;">
              <option value="">All Categories</option>
              ${catOptions.map(c => `<option value="${escapeAttr(c.name)}" ${prodState.category === c.name ? 'selected' : ''}>${escapeHtml(c.display_name)}</option>`).join('')}
            </select>
            <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
              <input type="checkbox" id="admin-prod-lowstock" ${prodState.lowStockOnly ? 'checked' : ''}> Low Stock (&le;10)
            </label>
          </div>
          <button type="button" class="btn btn-primary" id="admin-toggle-add-prod">${showAddForm ? 'Close Form' : '+ Add Product'}</button>
        </div>

        <!-- Add or Edit Product Form -->
        ${showAddForm || editingProduct ? `
          <form id="admin-product-form" class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <h3 style="margin-bottom:var(--space-4);">${editingProduct ? `Edit Product (${editingProduct.product_id})` : 'Add New Catalog Product'}</h3>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" id="ap-name" class="form-input" value="${escapeAttr(editingProduct?.name || '')}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select id="ap-category" class="form-input" required>
                  ${catOptions.map(c => `<option value="${escapeAttr(c.name)}" ${(editingProduct?.category || 'Electronics') === c.name ? 'selected' : ''}>${escapeHtml(c.display_name)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Brand</label>
                <input type="text" id="ap-brand" class="form-input" value="${escapeAttr(editingProduct?.brand || 'ShopSathi')}">
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <input type="text" id="ap-subcat" class="form-input" value="${escapeAttr(editingProduct?.subcategory || '')}" placeholder="e.g. Headphones">
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Selling Price (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-price" class="form-input" value="${editingProduct?.price || ''}" required>
              </div>
              <div class="form-group">
                <label class="form-label">MRP (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-mrp" class="form-input" value="${editingProduct?.mrp || ''}" required>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Stock Quantity *</label>
                <input type="number" min="0" id="ap-stock" class="form-input" value="${editingProduct?.stock ?? 25}" required>
              </div>
              <div class="form-group" style="display:flex;align-items:flex-end;gap:16px;padding-bottom:8px;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-returnable" ${(editingProduct?.returnable ?? true) ? 'checked' : ''}> 7-Day Returnable
                </label>
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-featured" ${editingProduct?.is_featured ? 'checked' : ''}> Featured
                </label>
              </div>
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label">Description</label>
              <textarea id="ap-desc" class="form-input" rows="2">${escapeHtml(editingProduct?.description || '')}</textarea>
            </div>
            <div class="flex gap-2" style="margin-top:var(--space-4);">
              <button type="submit" class="btn btn-primary" id="ap-submit-btn">${editingProduct ? 'Save Changes' : 'Create Product'}</button>
              <button type="button" class="btn btn-ghost" id="ap-cancel-btn">Cancel</button>
            </div>
          </form>
        ` : ''}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${data.items.length} of ${data.total} products (Page ${data.page}/${data.total_pages})
        </p>

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price / MRP</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${data.items.map(p => `
                <tr class="${!p.is_active ? 'row-inactive' : ''}">
                  <td><strong>${escapeHtml(p.product_id)}</strong></td>
                  <td>
                    <strong>${escapeHtml(p.name)}</strong>
                    <div class="text-secondary" style="font-size:0.75rem;">${escapeHtml(p.brand || '')}</div>
                  </td>
                  <td>${escapeHtml(formatCategoryDisplay(p.category))}</td>
                  <td>
                    <strong>₹${Number(p.price).toLocaleString('en-IN')}</strong>
                    ${p.mrp && p.mrp > p.price ? `<span class="text-secondary text-sm" style="text-decoration:line-through;margin-left:4px;">₹${Number(p.mrp).toLocaleString('en-IN')}</span>` : ''}
                  </td>
                  <td>
                    <div class="flex items-center gap-1">
                      <input type="number" min="0" value="${p.stock}" class="form-input admin-row-stock" data-pid="${p.product_id}" style="width:70px;padding:4px 6px;">
                      <button type="button" class="btn btn-outline btn-sm update-stock-btn" data-pid="${p.product_id}">✓</button>
                    </div>
                  </td>
                  <td><span class="badge ${p.is_active ? 'badge-success' : 'badge-error'}">${p.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-ghost btn-sm edit-prod-btn" data-prod='${escapeAttr(JSON.stringify(p))}'>Edit</button>
                      ${p.is_active
                        ? `<button type="button" class="btn btn-ghost btn-sm deactivate-prod-btn" style="color:var(--color-error);" data-pid="${p.product_id}">Deactivate</button>`
                        : `<button type="button" class="btn btn-ghost btn-sm reactivate-prod-btn" style="color:var(--color-success);" data-pid="${p.product_id}">Activate</button>`}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${data.total_pages > 1 ? `
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ap-prev-page" ${data.page <= 1 ? 'disabled' : ''}>← Prev</button>
            <span class="text-sm text-secondary">Page ${data.page} of ${data.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ap-next-page" ${data.page >= data.total_pages ? 'disabled' : ''}>Next →</button>
          </div>
        ` : ''}
      </div>`;

    let searchTimer = null;
    body.querySelector('#admin-prod-search')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(async () => {
        prodState.query = e.target.value.trim();
        prodState.page = 1;
        await renderProductsTab(body);
      }, 250);
    });

    body.querySelector('#admin-prod-cat')?.addEventListener('change', async (e) => {
      prodState.category = e.target.value;
      prodState.page = 1;
      await renderProductsTab(body);
    });

    body.querySelector('#admin-prod-lowstock')?.addEventListener('change', async (e) => {
      prodState.lowStockOnly = e.target.checked;
      prodState.page = 1;
      await renderProductsTab(body);
    });

    body.querySelector('#admin-toggle-add-prod')?.addEventListener('click', async () => {
      editingProduct = null;
      showAddForm = !showAddForm;
      await renderProductsTab(body);
    });

    body.querySelector('#ap-cancel-btn')?.addEventListener('click', async () => {
      editingProduct = null;
      showAddForm = false;
      await renderProductsTab(body);
    });

    body.querySelector('#admin-product-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: body.querySelector('#ap-name').value.trim(),
        category: body.querySelector('#ap-category').value,
        brand: body.querySelector('#ap-brand').value.trim() || 'ShopSathi',
        subcategory: body.querySelector('#ap-subcat').value.trim() || null,
        price: parseFloat(body.querySelector('#ap-price').value),
        mrp: parseFloat(body.querySelector('#ap-mrp').value),
        stock: parseInt(body.querySelector('#ap-stock').value, 10),
        returnable: body.querySelector('#ap-returnable').checked,
        is_featured: body.querySelector('#ap-featured').checked,
        description: body.querySelector('#ap-desc').value.trim(),
      };
      try {
        if (editingProduct) {
          await updateAdminProduct(editingProduct.product_id, payload);
          showToast(`Updated ${editingProduct.product_id}`, 'success');
        } else {
          const created = await createAdminProduct(payload);
          showToast(`Created product ${created.product_id}`, 'success');
        }
        editingProduct = null;
        showAddForm = false;
        dashboard = await getAdminDashboard(10);
        await renderShell();
      } catch (err) {
        showToast(err.message || 'Product save failed', 'error');
      }
    });

    body.querySelectorAll('.update-stock-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.pid;
        const val = parseInt(body.querySelector(`.admin-row-stock[data-pid="${pid}"]`)?.value, 10);
        if (isNaN(val) || val < 0) {
          showToast('Invalid stock quantity', 'warning');
          return;
        }
        try {
          await updateAdminProductStock(pid, val);
          dashboard = await getAdminDashboard(10);
          showToast(`Stock for ${pid} set to ${val}`, 'success');
          await renderProductsTab(body);
        } catch (err) {
          showToast(err.message || 'Stock update failed', 'error');
        }
      });
    });

    body.querySelectorAll('.edit-prod-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        editingProduct = JSON.parse(btn.dataset.prod);
        showAddForm = false;
        await renderProductsTab(body);
      });
    });

    body.querySelectorAll('.deactivate-prod-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.pid;
        try {
          await deleteAdminProduct(pid, false);
          dashboard = await getAdminDashboard(10);
          showToast(`Product ${pid} deactivated`, 'info');
          await renderProductsTab(body);
        } catch (err) {
          showToast(err.message || 'Deactivation failed', 'error');
        }
      });
    });

    body.querySelectorAll('.reactivate-prod-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.pid;
        try {
          await updateAdminProduct(pid, { is_active: true });
          dashboard = await getAdminDashboard(10);
          showToast(`Product ${pid} activated`, 'success');
          await renderProductsTab(body);
        } catch (err) {
          showToast(err.message || 'Activation failed', 'error');
        }
      });
    });

    body.querySelector('#ap-prev-page')?.addEventListener('click', async () => {
      prodState.page = Math.max(1, prodState.page - 1);
      await renderProductsTab(body);
    });
    body.querySelector('#ap-next-page')?.addEventListener('click', async () => {
      prodState.page++;
      await renderProductsTab(body);
    });
  }

  async function renderOrdersTab(body) {
    let data;
    try {
      data = await getAdminOrders(orderState);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message)}</p></div>`;
      return;
    }

    body.innerHTML = `
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-ord-search" class="form-input" value="${escapeAttr(orderState.query)}" placeholder="Search Order ID, customer, tracking..." style="max-width:240px;">
            <select id="admin-ord-status" class="form-input" style="max-width:170px;">
              <option value="ALL">All Statuses</option>
              ${ORDER_STATUSES.map(s => `<option value="${s}" ${orderState.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <select id="admin-ord-pay-method" class="form-input" style="max-width:150px;">
              <option value="ALL" ${orderState.paymentMethod === 'ALL' ? 'selected' : ''}>All Methods</option>
              <option value="cod" ${orderState.paymentMethod === 'cod' ? 'selected' : ''}>COD Only</option>
            </select>
            <select id="admin-ord-pay-status" class="form-input" style="max-width:175px;">
              <option value="ALL" ${orderState.paymentStatus === 'ALL' ? 'selected' : ''}>All Pay States</option>
              <option value="Pending" ${orderState.paymentStatus === 'Pending' ? 'selected' : ''}>Pending Collection</option>
              <option value="Paid" ${orderState.paymentStatus === 'Paid' ? 'selected' : ''}>Collected (Paid)</option>
              <option value="Cancelled" ${orderState.paymentStatus === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
              <option value="Refunded" ${orderState.paymentStatus === 'Refunded' ? 'selected' : ''}>Refunded</option>
            </select>
            <input type="date" id="admin-ord-from" class="form-input" value="${escapeAttr(orderState.dateFrom)}" title="From Date" style="max-width:145px;">
            <input type="date" id="admin-ord-to" class="form-input" value="${escapeAttr(orderState.dateTo)}" title="To Date" style="max-width:145px;">
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="admin-ord-reset">Reset</button>
        </div>

        ${selectedOrder ? `
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-order-inspector">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Manage Order ${escapeHtml(selectedOrder.order_id)}</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-ord-inspector">Close</button>
            </div>
            <div class="order-detail-grid">
              <div>
                <p class="text-sm"><strong>Customer:</strong> ${escapeHtml(selectedOrder.customer_id)} • <strong>Total:</strong> ₹${Number(selectedOrder.amount).toLocaleString('en-IN')} (${escapeHtml((selectedOrder.payment_method || 'cod').toUpperCase())} / ${selectedOrder.payment_status === 'Paid' ? 'Collected' : escapeHtml(selectedOrder.payment_status || 'Pending')})</p>
                ${selectedOrder.shipping_address ? `
                  <p class="text-secondary text-sm" style="margin-top:4px;">
                    <strong>Shipping:</strong> ${escapeHtml(selectedOrder.shipping_address.full_name || '')},
                    ${escapeHtml(selectedOrder.shipping_address.address_line1 || '')},
                    ${escapeHtml(selectedOrder.shipping_address.city || '')} ${escapeHtml(selectedOrder.shipping_address.pincode || '')}
                  </p>
                ` : ''}
                ${(selectedOrder.payment_method || 'cod').toLowerCase() === 'cod' && !['Cancelled', 'Returned', 'Return Requested'].includes(selectedOrder.status) ? `
                  <div class="flex gap-2" style="margin-top:var(--space-3);flex-wrap:wrap;align-items:center;">
                    <span class="text-xs text-secondary">COD Collection:</span>
                    ${selectedOrder.payment_status !== 'Paid'
                      ? `<button type="button" class="btn btn-primary btn-sm" id="ao-mark-cod-paid-btn">Mark COD Collected (Paid)</button>`
                      : `<button type="button" class="btn btn-outline btn-sm" id="ao-mark-cod-pending-btn">Reset COD to Pending</button>`}
                  </div>
                ` : ''}
              </div>
              <form id="admin-update-order-form" class="flex gap-2" style="flex-wrap:wrap;align-items:flex-end;">
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">New Status</label>
                  <select id="ao-status" class="form-input">
                    ${ORDER_STATUSES.map(s => `<option value="${s}" ${selectedOrder.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group" style="min-width:150px;">
                  <label class="form-label">Courier</label>
                  <input type="text" id="ao-courier" class="form-input" value="${escapeAttr(selectedOrder.courier_name || '')}" placeholder="e.g. Delhivery">
                </div>
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">Tracking #</label>
                  <input type="text" id="ao-tracking" class="form-input" value="${escapeAttr(selectedOrder.tracking_number || '')}" placeholder="e.g. DL892101">
                </div>
                <button type="submit" class="btn btn-primary" id="ao-save-btn">Update Order</button>
              </form>
            </div>
          </div>
        ` : ''}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${data.items.length} of ${data.total} orders (Page ${data.page}/${data.total_pages})
        </p>

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Tracking</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${data.items.map(o => `
                <tr>
                  <td><strong>${escapeHtml(o.order_id)}</strong><div class="text-secondary" style="font-size:0.72rem;">${new Date(o.order_date).toLocaleDateString('en-IN')}</div></td>
                  <td>${escapeHtml(o.customer_id)}</td>
                  <td>${escapeHtml(o.product_name)} <span class="text-secondary text-sm">(×${o.quantity})</span></td>
                  <td><strong>₹${Number(o.amount).toLocaleString('en-IN')}</strong></td>
                  <td><span class="text-sm">${escapeHtml((o.payment_method || 'cod').toUpperCase())}</span> <span class="badge ${o.payment_status === 'Paid' ? 'badge-success' : 'badge-neutral'}">${escapeHtml(o.payment_status || 'Pending')}</span></td>
                  <td><span class="badge badge-primary">${escapeHtml(o.status)}</span></td>
                  <td class="text-sm">${o.tracking_number ? `${escapeHtml(o.courier_name || '')} #${escapeHtml(o.tracking_number)}` : '<span class="text-secondary">—</span>'}</td>
                  <td><button type="button" class="btn btn-outline btn-sm manage-ord-btn" data-order='${escapeAttr(JSON.stringify(o))}'>Manage</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${data.total_pages > 1 ? `
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ao-prev-page" ${data.page <= 1 ? 'disabled' : ''}>← Prev</button>
            <span class="text-sm text-secondary">Page ${data.page} of ${data.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ao-next-page" ${data.page >= data.total_pages ? 'disabled' : ''}>Next →</button>
          </div>
        ` : ''}
      </div>`;

    let searchTimer = null;
    body.querySelector('#admin-ord-search')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(async () => {
        orderState.query = e.target.value.trim();
        orderState.page = 1;
        await renderOrdersTab(body);
      }, 250);
    });

    body.querySelector('#admin-ord-status')?.addEventListener('change', async (e) => {
      orderState.status = e.target.value;
      orderState.page = 1;
      await renderOrdersTab(body);
    });
    body.querySelector('#admin-ord-pay-method')?.addEventListener('change', async (e) => {
      orderState.paymentMethod = e.target.value;
      orderState.page = 1;
      await renderOrdersTab(body);
    });
    body.querySelector('#admin-ord-pay-status')?.addEventListener('change', async (e) => {
      orderState.paymentStatus = e.target.value;
      orderState.page = 1;
      await renderOrdersTab(body);
    });
    body.querySelector('#admin-ord-from')?.addEventListener('change', async (e) => {
      orderState.dateFrom = e.target.value;
      orderState.page = 1;
      await renderOrdersTab(body);
    });
    body.querySelector('#admin-ord-to')?.addEventListener('change', async (e) => {
      orderState.dateTo = e.target.value;
      orderState.page = 1;
      await renderOrdersTab(body);
    });
    body.querySelector('#admin-ord-reset')?.addEventListener('click', async () => {
      orderState.query = '';
      orderState.status = 'ALL';
      orderState.paymentMethod = 'ALL';
      orderState.paymentStatus = 'ALL';
      orderState.dateFrom = '';
      orderState.dateTo = '';
      orderState.page = 1;
      selectedOrder = null;
      await renderOrdersTab(body);
    });

    body.querySelector('#ao-mark-cod-paid-btn')?.addEventListener('click', async () => {
      if (!selectedOrder) return;
      try {
        const updated = await updateAdminCodPayment(selectedOrder.order_id, 'Paid', 'Marked collected in Admin Portal');
        selectedOrder = updated;
        dashboard = await getAdminDashboard(10);
        showToast(`Order ${updated.order_id} COD marked Collected`, 'success');
        await renderOrdersTab(body);
      } catch (err) {
        showToast(err.message || 'Unable to mark COD collected', 'error');
      }
    });

    body.querySelector('#ao-mark-cod-pending-btn')?.addEventListener('click', async () => {
      if (!selectedOrder) return;
      try {
        const updated = await updateAdminCodPayment(selectedOrder.order_id, 'Pending', 'Reset to Pending in Admin Portal');
        selectedOrder = updated;
        dashboard = await getAdminDashboard(10);
        showToast(`Order ${updated.order_id} COD reset to Pending`, 'info');
        await renderOrdersTab(body);
      } catch (err) {
        showToast(err.message || 'Unable to reset COD status', 'error');
      }
    });

    body.querySelectorAll('.manage-ord-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        selectedOrder = JSON.parse(btn.dataset.order);
        await renderOrdersTab(body);
      });
    });

    body.querySelector('#close-ord-inspector')?.addEventListener('click', async () => {
      selectedOrder = null;
      await renderOrdersTab(body);
    });

    body.querySelector('#admin-update-order-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!selectedOrder) return;
      try {
        const updated = await updateAdminOrderStatus(selectedOrder.order_id, {
          status: body.querySelector('#ao-status').value,
          courier_name: body.querySelector('#ao-courier').value.trim(),
          tracking_number: body.querySelector('#ao-tracking').value.trim(),
        });
        selectedOrder = updated;
        dashboard = await getAdminDashboard(10);
        showToast(`Order ${updated.order_id} updated to ${updated.status}`, 'success');
        await renderOrdersTab(body);
      } catch (err) {
        showToast(err.message || 'Status update rejected', 'error');
      }
    });

    body.querySelector('#ao-prev-page')?.addEventListener('click', async () => {
      orderState.page = Math.max(1, orderState.page - 1);
      await renderOrdersTab(body);
    });
    body.querySelector('#ao-next-page')?.addEventListener('click', async () => {
      orderState.page++;
      await renderOrdersTab(body);
    });
  }

  async function renderPaymentsTab(body) {
    let ov;
    try {
      ov = await getAdminPaymentsOverview();
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message || 'Unable to load payment overview')}</p></div>`;
      return;
    }

    const cod = ov.real_cod || {};
    const demo = ov.demo_online || {};
    body.innerHTML = `
      <div class="card" style="margin-bottom:var(--space-6);">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
          <div>
            <h3>Real Cash on Delivery (COD) Collections</h3>
            <p class="text-secondary text-sm">Only active real payment method. Pending COD orders turn Collected (Paid) upon delivery or authorized collection.</p>
          </div>
          <span class="badge badge-success">Active Payment Method: COD</span>
        </div>

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Orders Total</span>
            <strong class="kpi-value">${cod.cod_orders_count || 0}</strong>
            <span class="kpi-sub">${cod.cod_cancelled_returned_count || 0} cancelled / returned</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Pending</span>
            <strong class="kpi-value" style="color:#D97706;">${cod.cod_pending_count || 0}</strong>
            <span class="kpi-sub">₹${Number(cod.cod_pending_amount || 0).toLocaleString('en-IN')} awaiting collection</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Collected (Paid)</span>
            <strong class="kpi-value" style="color:#059669;">${cod.cod_collected_count || 0}</strong>
            <span class="kpi-sub">₹${Number(cod.cod_collected_amount || 0).toLocaleString('en-IN')} real collected revenue</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Gateway Integration</span>
            <strong class="kpi-value" style="font-size:1.1rem;">Deferred</strong>
            <span class="kpi-sub">No external payment gateway connected</span>
          </div>
        </div>

        <h4 style="margin-bottom:var(--space-3);">Recent COD Orders</h4>
        <div class="admin-table-wrap">
          <table class="admin-table" id="admin-cod-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Order Status</th><th>Amount</th><th>COD Payment</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${(cod.recent_cod_orders || []).map(o => `
                <tr>
                  <td><strong>${escapeHtml(o.order_id)}</strong></td>
                  <td>${escapeHtml(o.customer_id)}</td>
                  <td><span class="badge badge-neutral">${escapeHtml(o.status)}</span></td>
                  <td><strong>₹${Number(o.amount).toLocaleString('en-IN')}</strong></td>
                  <td>
                    <span class="badge ${o.payment_status === 'Paid' ? 'badge-success' : 'badge-warning'}">
                      ${o.payment_status === 'Paid' ? 'Collected (Paid)' : escapeHtml(o.payment_status || 'Pending')}
                    </span>
                  </td>
                  <td>
                    ${o.payment_status !== 'Paid'
                      ? `<button type="button" class="btn btn-primary btn-sm quick-collect-cod-btn" data-oid="${escapeAttr(o.order_id)}">Mark Collected</button>`
                      : `<span class="text-secondary text-xs">Collected</span>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="border-color:#F59E0B;" id="admin-demo-telemetry-card">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
          <div>
            <div class="flex items-center gap-2" style="flex-wrap:wrap;">
              <h3>Online Payment Simulation Telemetry</h3>
              <span class="demo-mode-pill">DEMO MODE ONLY • EXCLUDED FROM REVENUE</span>
            </div>
            <p class="text-secondary text-sm" style="margin-top:4px;">Educational checkout simulations logged separately in <code>demo_payment_attempts</code>. Zero real money charged; never counted toward COD revenue.</p>
          </div>
        </div>

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Online Attempts</span>
            <strong class="kpi-value">${demo.total_attempts || 0}</strong>
            <span class="kpi-sub">Isolated educational simulations</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Success</span>
            <strong class="kpi-value" style="color:#2563EB;">${demo.success_count || 0}</strong>
            <span class="kpi-sub">₹0 real revenue credited</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Failures</span>
            <strong class="kpi-value" style="color:#DC2626;">${demo.failed_count || 0}</strong>
            <span class="kpi-sub">UI error-handling demos</span>
          </div>
        </div>

        <h4 style="margin-bottom:var(--space-3);">Recent Demo Simulation Attempts</h4>
        ${(demo.recent_attempts || []).length === 0
          ? `<p class="text-secondary text-sm">No demo payment simulations logged yet.</p>`
          : `<div class="admin-table-wrap">
              <table class="admin-table" id="admin-demo-table">
                <thead>
                  <tr><th>Attempt ID</th><th>Customer</th><th>Channel</th><th>Demo Outcome</th><th>Simulated Amount</th><th>Real Payment?</th></tr>
                </thead>
                <tbody>
                  ${demo.recent_attempts.map(a => `
                    <tr>
                      <td><code>${escapeHtml(a.attempt_id)}</code></td>
                      <td>${escapeHtml(a.customer_id)}</td>
                      <td>${escapeHtml(a.channel)}</td>
                      <td><span class="badge ${a.simulated_outcome === 'DEMO_SUCCESS' ? 'badge-primary' : 'badge-error'}">${escapeHtml(a.simulated_outcome)}</span></td>
                      <td>₹${Number(a.amount).toLocaleString('en-IN')}</td>
                      <td><span class="badge badge-neutral">No (Demo Only)</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>`}
      </div>`;

    body.querySelectorAll('.quick-collect-cod-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const oid = btn.dataset.oid;
        try {
          await updateAdminCodPayment(oid, 'Paid', 'Collected from Payments & Demo tab');
          dashboard = await getAdminDashboard(10);
          showToast(`COD payment marked Collected for ${oid}`, 'success');
          await renderPaymentsTab(body);
        } catch (err) {
          showToast(err.message || 'Collection failed', 'error');
        }
      });
    });
  }

  async function renderCustomersTab(body) {
    let customers = [];
    try {
      customers = await getAdminCustomers(custQuery);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message)}</p></div>`;
      return;
    }

    body.innerHTML = `
      <div class="card">
        <div class="admin-toolbar">
          <input type="search" id="admin-cust-search" class="form-input" value="${escapeAttr(custQuery)}" placeholder="Search customer name, email, phone, ID..." style="max-width:320px;">
        </div>

        ${selectedCustomerOrders ? `
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Order History for ${escapeHtml(selectedCustomerOrders.customerId)} (${selectedCustomerOrders.orders.length})</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-cust-orders">Close</button>
            </div>
            ${selectedCustomerOrders.orders.length === 0
              ? `<p class="text-secondary text-sm">This customer has not placed any orders yet.</p>`
              : `<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead><tr><th>Order ID</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      ${selectedCustomerOrders.orders.map(o => `
                        <tr>
                          <td><strong>${escapeHtml(o.order_id)}</strong></td>
                          <td>${escapeHtml(o.product_name)}</td>
                          <td>₹${Number(o.amount).toLocaleString('en-IN')}</td>
                          <td><span class="badge badge-primary">${escapeHtml(o.status)}</span></td>
                          <td>${new Date(o.order_date).toLocaleDateString('en-IN')}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>`}
          </div>
        ` : ''}

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Account</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${customers.map(c => `
                <tr class="${!c.is_active ? 'row-inactive' : ''}">
                  <td><strong>${escapeHtml(c.customer_id)}</strong></td>
                  <td><strong>${escapeHtml(c.name)}</strong></td>
                  <td>
                    <div class="text-sm">${escapeHtml(c.email)}</div>
                    <div class="text-secondary" style="font-size:0.75rem;">${escapeHtml(c.phone)}</div>
                  </td>
                  <td><span class="badge ${c.role === 'admin' ? 'badge-warning' : 'badge-neutral'}">${escapeHtml(c.role)}</span></td>
                  <td>${c.order_count}</td>
                  <td>₹${Number(c.total_spent).toLocaleString('en-IN')}</td>
                  <td><span class="badge ${c.is_active ? 'badge-success' : 'badge-error'}">${c.is_active ? 'Active' : 'Disabled'}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-outline btn-sm view-cust-orders-btn" data-cid="${c.customer_id}">Orders</button>
                      ${c.customer_id !== 'CUST102'
                        ? `<button type="button" class="btn btn-ghost btn-sm toggle-cust-status-btn" data-cid="${c.customer_id}" data-next="${!c.is_active}">${c.is_active ? 'Disable' : 'Activate'}</button>`
                        : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    let searchTimer = null;
    body.querySelector('#admin-cust-search')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(async () => {
        custQuery = e.target.value.trim();
        await renderCustomersTab(body);
      }, 250);
    });

    body.querySelectorAll('.view-cust-orders-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const cid = btn.dataset.cid;
        try {
          const orders = await getAdminCustomerOrders(cid);
          selectedCustomerOrders = { customerId: cid, orders };
          await renderCustomersTab(body);
        } catch (err) {
          showToast(err.message || 'Failed to fetch customer orders', 'error');
        }
      });
    });

    body.querySelector('#close-cust-orders')?.addEventListener('click', async () => {
      selectedCustomerOrders = null;
      await renderCustomersTab(body);
    });

    body.querySelectorAll('.toggle-cust-status-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const cid = btn.dataset.cid;
        const nextActive = btn.dataset.next === 'true';
        try {
          await updateAdminCustomerStatus(cid, nextActive);
          dashboard = await getAdminDashboard(10);
          showToast(`Customer ${cid} ${nextActive ? 'activated' : 'disabled'}`, 'info');
          await renderCustomersTab(body);
        } catch (err) {
          showToast(err.message || 'Failed to update customer status', 'error');
        }
      });
    });
  }

  async function renderAiInsightsTab(body) {
    let insights;
    try {
      insights = await getAdminAiInsights(true);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message || 'Unable to load AI Insights')}</p></div>`;
      return;
    }

    const trend = insights.sales_trend || {};
    body.innerHTML = `
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-ai-summary-card">
        <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);flex-wrap:wrap;gap:8px;">
          <h3>AI Executive Store Summary</h3>
          <span class="badge ${insights.used_gemini ? 'badge-primary' : 'badge-neutral'}">
            ${insights.used_gemini ? 'Gemini Summarized' : 'Grounded DB Analytics'}
          </span>
        </div>
        <div class="text-sm" style="line-height:1.7;">${escapeHtml(insights.executive_summary).replace(/\n/g, '<br>')}</div>
      </div>

      <div class="admin-kpi-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">7-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(trend.revenue_7d || 0).toLocaleString('en-IN')}</strong>
          <span class="kpi-sub">${trend.orders_7d || 0} non-cancelled order(s)</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">30-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(trend.revenue_30d || 0).toLocaleString('en-IN')}</strong>
          <span class="kpi-sub">${trend.orders_30d || 0} non-cancelled order(s)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Most Purchased Products (Real Orders)</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(insights.most_purchased || []).map(p => `
                  <tr>
                    <td><strong>${escapeHtml(p.name)}</strong><div class="text-secondary text-xs">${escapeHtml(p.product_id)} • ${escapeHtml(formatCategoryDisplay(p.category))}</div></td>
                    <td><strong>${p.units_sold}</strong></td>
                    <td>₹${Number(p.revenue).toLocaleString('en-IN')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Category Demand &amp; Most Viewed</h3>
          <div class="admin-table-wrap" style="margin-bottom:var(--space-4);">
            <table class="admin-table">
              <thead><tr><th>Category</th><th>Units Sold</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(insights.category_demand || []).map(c => `
                  <tr>
                    <td><strong>${escapeHtml(formatCategoryDisplay(c.category))}</strong></td>
                    <td>${c.units_sold}</td>
                    <td>₹${Number(c.revenue).toLocaleString('en-IN')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <h4 style="margin-bottom:var(--space-2);">Most Viewed Products</h4>
          ${(insights.most_viewed || []).length === 0
            ? `<p class="text-secondary text-sm">No product detail views recorded yet.</p>`
            : `<ul style="padding-left:18px;font-size:0.85rem;line-height:1.7;">
                ${insights.most_viewed.map(v => `<li><strong>${escapeHtml(v.name)}</strong> (${escapeHtml(v.product_id)}) — ${v.views} view(s)</li>`).join('')}
              </ul>`}
        </div>
      </div>`;
  }

  async function renderWhatsAppTab(body) {
    let wa;
    try {
      wa = await getAdminWhatsAppOverview();
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message || 'Unable to load WhatsApp overview')}</p></div>`;
      return;
    }

    const conn = wa.connection || {};
    const m = wa.metrics || {};
    const msgs = wa.recent_messages || [];
    const notifs = wa.notifications || [];
    const escalations = wa.escalations || [];
    const convs = wa.conversations || [];
    const templates = wa.approved_templates || [];

    body.innerHTML = `
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-whatsapp-status-card">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-3);flex-wrap:wrap;">
          <div>
            <h3>Kipps.AI &amp; WhatsApp Integration Status</h3>
            <p class="text-secondary text-sm">${escapeHtml(conn.note || '')}</p>
          </div>
          <span class="badge ${conn.live_configured ? 'badge-success' : 'badge-warning'}">
            ${conn.live_configured ? 'Live Kipps Connected' : 'Adapter Foundation (Credentials Pending)'}
          </span>
        </div>

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(5,minmax(0,1fr));margin-top:var(--space-4);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Inbound Messages</span>
            <strong class="kpi-value">${m.inbound_count || 0}</strong>
            <span class="kpi-sub">${convs.length} phone thread(s)</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Outbound Messages</span>
            <strong class="kpi-value">${m.outbound_count || 0}</strong>
            <span class="kpi-sub">${m.sent_count || 0} delivered live</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Failed / Mocked Outbound</span>
            <strong class="kpi-value" style="color:#D97706;">${m.failed_or_mocked_count || 0}</strong>
            <span class="kpi-sub">Retryable from log below</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Human Escalations</span>
            <strong class="kpi-value">${m.escalations_count || 0}</strong>
            <span class="kpi-sub">WhatsApp support tickets</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Order Notifications</span>
            <strong class="kpi-value">${m.notifications_count || 0}</strong>
            <span class="kpi-sub">${templates.length} approved templates</span>
          </div>
        </div>

        ${(conn.missing_credentials || []).length > 0 ? `
          <p class="text-xs text-secondary" style="margin-top:var(--space-3);">
            <strong>Required env keys for live Kipps delivery:</strong> ${conn.missing_credentials.map(k => `<code>${escapeHtml(k)}</code>`).join(', ')}
          </p>
        ` : ''}
      </div>

      <div class="admin-overview-grid" style="margin-bottom:var(--space-6);">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Incoming &amp; Outgoing Message Logs</h3>
          ${msgs.length === 0
            ? `<p class="text-secondary text-sm">No WhatsApp webhook messages or outbound notifications recorded yet.</p>`
            : `<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-messages-table">
                  <thead>
                    <tr><th>Dir</th><th>Phone / Customer</th><th>Intent / Event</th><th>Message</th><th>Delivery</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    ${msgs.map(row => `
                      <tr>
                        <td><span class="badge ${row.direction === 'inbound' ? 'badge-primary' : 'badge-neutral'}">${escapeHtml(row.direction)}</span></td>
                        <td>
                          <div class="text-sm"><strong>${escapeHtml(row.phone_number)}</strong></div>
                          <div class="text-xs text-secondary">${escapeHtml(row.customer_id || 'Unlinked')}</div>
                        </td>
                        <td class="text-xs">${escapeHtml(row.intent || row.event_type || '-')}</td>
                        <td class="text-xs" style="max-width:240px;">${escapeHtml(String(row.body || '').slice(0, 120))}</td>
                        <td>
                          <span class="badge ${row.delivery_status === 'sent' ? 'badge-success' : row.delivery_status === 'failed' ? 'badge-error' : 'badge-neutral'}">
                            ${escapeHtml(row.delivery_status)}
                          </span>
                          ${row.retry_count > 0 ? `<div class="text-xs text-secondary">Retries: ${row.retry_count}</div>` : ''}
                        </td>
                        <td>
                          ${row.direction === 'outbound' && ['failed', 'mocked_not_configured'].includes(row.delivery_status)
                            ? `<button type="button" class="btn btn-outline btn-sm wa-retry-btn" data-mid="${row.id}">Retry</button>`
                            : `<span class="text-xs text-secondary">—</span>`}
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>`}
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Support Conversations &amp; Escalations</h3>
          ${escalations.length === 0
            ? `<p class="text-secondary text-sm" style="margin-bottom:var(--space-4);">No WhatsApp human escalations open.</p>`
            : `<div class="admin-table-wrap" style="margin-bottom:var(--space-4);">
                <table class="admin-table">
                  <thead><tr><th>Ticket</th><th>Customer</th><th>Order</th><th>Status</th></tr></thead>
                  <tbody>
                    ${escalations.map(t => `
                      <tr>
                        <td><strong>${escapeHtml(t.ticket_id)}</strong></td>
                        <td>${escapeHtml(t.customer_id)}</td>
                        <td>${escapeHtml(t.order_id || 'General')}</td>
                        <td><span class="badge badge-warning">${escapeHtml(t.status)}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>`}

          <h4 style="margin-bottom:var(--space-2);">Notification Delivery Log &amp; Templates</h4>
          ${notifs.length === 0
            ? `<p class="text-secondary text-sm">No automated state notifications triggered yet.</p>`
            : `<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-notifs-table">
                  <thead><tr><th>Order</th><th>Event</th><th>Template</th><th>Status</th></tr></thead>
                  <tbody>
                    ${notifs.map(n => `
                      <tr>
                        <td><strong>${escapeHtml(n.order_id || '-')}</strong></td>
                        <td>${escapeHtml(n.event_type)}</td>
                        <td><code style="font-size:0.72rem;">${escapeHtml(n.template_name)}</code></td>
                        <td><span class="badge badge-neutral">${escapeHtml(n.status)}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`;

    body.querySelectorAll('.wa-retry-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const mid = parseInt(btn.dataset.mid, 10);
        try {
          const updated = await retryAdminWhatsAppMessage(mid);
          showToast(`Retry #${updated.retry_count} completed (${updated.delivery_status})`, 'info');
          await renderWhatsAppTab(body);
        } catch (err) {
          showToast(err.message || 'Retry failed', 'error');
        }
      });
    });
  }

  await renderShell();
}
