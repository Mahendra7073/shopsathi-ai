/**
 * ShopSathi Admin Dashboard
 * Secure live management portal for Metrics, Inventory/Products, Orders & Customers.
 */
import {
  addAdminOrderNote,
  createAdminProduct,
  deleteAdminProduct,
  downloadAuthorizedCsv,
  formatCategoryDisplay,
  getAdminAiInsights,
  getAdminAiOpsOverview,
  getAdminCategories,
  getAdminCrmCustomers,
  getAdminCustomerOrders,
  getAdminCustomers,
  getAdminDashboard,
  getAdminNotifications,
  getAdminOrderInvoice,
  getAdminOrders,
  getAdminPaymentsOverview,
  getAdminProducts,
  getAdminRbacMe,
  getAdminWhatsAppOverview,
  getEnterpriseOverview,
  logoutAccount,
  markAllAdminNotificationsRead,
  retryAdminWhatsAppMessage,
  updateAdminCodPayment,
  updateAdminCustomerStatus,
  updateAdminOrderStatus,
  updateAdminProduct,
  updateAdminProductStock,
} from '../services/api.js';
import {
  clearCart,
  getAuthToken,
  getCurrentUser,
  hasAnyPermission,
  hasPermission,
  isAdmin,
  isAuthenticated,
  logout,
  setCurrentUser,
} from '../store/index.js';
import { showToast } from '../components/common/Toast.js';
import { escapeHtml, escapeAttr } from '../utils/html.js';
import {
  renderAnalyticsChartsSection,
  renderFinanceSection,
  renderInventorySection,
  renderReturnsRefundsSection,
} from './admin/enterpriseSections.js';
import {
  renderAuditLogsSettingsSection,
  renderHrSection,
  renderNotificationsApprovalsSection,
  renderStaffRbacSection,
  renderSupportQueueSection,
} from './admin/operationsSections.js';

const ADMIN_NAV_GROUPS = [
  {
    group: 'Executive & BI',
    items: [
      { id: 'overview', label: 'Overview', icon: '📊', perms: ['dashboard.view'] },
      { id: 'analytics', label: 'Analytics & 16 Charts', icon: '📈', perms: ['analytics.view'] },
    ],
  },
  {
    group: 'Commerce & ERP',
    items: [
      { id: 'products', label: 'Products & Pricing', icon: '📦', perms: ['products.view'] },
      { id: 'inventory', label: 'Inventory & Suppliers', icon: '🏭', perms: ['inventory.view'] },
      { id: 'orders', label: 'Sales & Orders', icon: '🛒', perms: ['orders.view'] },
      { id: 'payments', label: 'Payments & Demo', icon: '💳', perms: ['finance.view', 'orders.refund'] },
      { id: 'returns', label: 'Returns & Refunds', icon: '↩️', perms: ['returns.manage', 'finance.view'] },
    ],
  },
  {
    group: 'CRM, Support & AI',
    items: [
      { id: 'customers', label: 'Customer CRM', icon: '👥', perms: ['customers.view'] },
      { id: 'support', label: 'Support Queue', icon: '🎧', perms: ['support.view'] },
      { id: 'whatsapp', label: 'WhatsApp Support', icon: '💬', perms: ['support.manage', 'support.view'] },
      { id: 'ai-insights', label: 'AI Insights & Ops', icon: '🤖', perms: ['ai_ops.view'] },
    ],
  },
  {
    group: 'Finance, People & Security',
    items: [
      { id: 'finance', label: 'Finance & Expenses', icon: '💰', perms: ['finance.view'] },
      { id: 'staff', label: 'Staff & RBAC Roles', icon: '🛡️', perms: ['staff.view', 'roles.manage'] },
      { id: 'hr', label: 'HRMS & Attendance', icon: '🗓️', perms: ['hr.view'] },
      { id: 'notifications', label: 'Alerts & Approvals', icon: '🔔', perms: ['dashboard.view', 'notifications.manage'] },
      { id: 'audit-logs', label: 'Security Audit Logs', icon: '📜', perms: ['audit_logs.view'] },
      { id: 'settings', label: 'Security Posture', icon: '⚙️', perms: ['settings.manage'] },
    ],
  },
];

function formatDeltaBadge(deltaPct) {
  if (deltaPct === null || deltaPct === undefined) return '';
  const num = Number(deltaPct);
  const cls = num >= 0 ? 'ea-delta-up' : 'ea-delta-down';
  return `<span class="${cls}">${num >= 0 ? '▲' : '▼'} ${Math.abs(num).toFixed(1)}% vs prev</span>`;
}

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
  let enterpriseOverview = null;
  let rbacMe = null;
  let notificationsState = { unread_count: 0, items: [] };
  let categories = [];

  // Enterprise shell & filter states
  const dateState = { preset: '30d', dateFrom: '', dateTo: '', granularity: 'daily' };
  let adminTheme = (typeof localStorage !== 'undefined' && localStorage.getItem('shopsathi_admin_theme')) || 'light';
  let sidebarCollapsed = false;
  let mobileNavOpen = false;
  let notifPopoverOpen = false;
  let globalSearch = '';

  const prodState = { query: '', category: '', lowStockOnly: false, page: 1 };
  const orderState = { query: '', status: 'ALL', paymentMethod: 'ALL', paymentStatus: 'ALL', dateFrom: '', dateTo: '', page: 1 };
  let custQuery = '';

  let editingProduct = null;
  let showAddForm = false;
  let selectedOrder = null;
  let selectedInvoice = null;
  let selectedCustomerOrders = null;

  container.innerHTML = `
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading Enterprise Admin Control Center...</p></div>
      </div>
    </div>`;

  try {
    [dashboard, enterpriseOverview, categories, rbacMe, notificationsState] = await Promise.all([
      getAdminDashboard(10),
      getEnterpriseOverview(dateState).catch(() => null),
      getAdminCategories().catch(() => []),
      getAdminRbacMe().catch(() => null),
      getAdminNotifications().catch(() => ({ unread_count: 0, items: [] })),
    ]);

    // Synchronize stored user identity strictly with JWT-verified backend /admin/rbac/me
    if (rbacMe?.customer_id) {
      const existing = getCurrentUser();
      const sameAccount = existing && existing.customer_id === rbacMe.customer_id;
      setCurrentUser({
        ...(sameAccount ? existing : {}),
        customer_id: rbacMe.customer_id,
        name: rbacMe.name,
        email: rbacMe.email,
        role: rbacMe.is_super_admin ? 'admin' : 'staff',
        is_active: true,
        staff_id: rbacMe.staff_id,
        username: rbacMe.username,
        employee_id: rbacMe.employee_id,
        position: rbacMe.position,
        staff_role: rbacMe.role_slug,
        staff_role_name: rbacMe.role_name,
        is_super_admin: Boolean(rbacMe.is_super_admin),
        last_login_at: rbacMe.last_login_at,
        permissions: Array.isArray(rbacMe.permissions) ? rbacMe.permissions : [],
      });
    }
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

  function getVisibleNavGroups() {
    return ADMIN_NAV_GROUPS.map((grp) => ({
      group: grp.group,
      items: grp.items.filter((item) => hasAnyPermission(item.perms)),
    })).filter((grp) => grp.items.length > 0);
  }

  function findActiveNavLabel() {
    for (const grp of ADMIN_NAV_GROUPS) {
      const hit = grp.items.find((it) => it.id === activeTab);
      if (hit) return `${grp.group} / ${hit.label}`;
    }
    return 'Executive Overview';
  }

  async function refreshAllDashboardData() {
    [dashboard, enterpriseOverview, notificationsState] = await Promise.all([
      getAdminDashboard(10),
      getEnterpriseOverview(dateState).catch(() => null),
      getAdminNotifications().catch(() => ({ unread_count: 0, items: [] })),
    ]);
  }

  async function renderShell() {
    const visibleGroups = getVisibleNavGroups();
    const visibleIds = visibleGroups.flatMap((g) => g.items.map((i) => i.id));
    if (visibleIds.length && !visibleIds.includes(activeTab)) {
      activeTab = visibleIds[0];
    }

    const user = getCurrentUser();
    const empDisplayName = rbacMe?.name || user?.name || 'Enterprise Staff';
    const positionLabel = rbacMe?.position || user?.position || rbacMe?.role_name || user?.staff_role_name || (user?.role === 'admin' ? 'Super Admin' : 'Staff');
    const roleLabel = rbacMe?.role_name || user?.staff_role_name || positionLabel;
    const empCodeLabel = rbacMe?.employee_id || user?.employee_id || '';
    const empUsernameLabel = rbacMe?.username || user?.username || '';
    const empPermsCount = (rbacMe?.permissions || user?.permissions || []).length;
    const isSuperActor = Boolean(rbacMe?.is_super_admin ?? user?.is_super_admin);
    const scopeHint = isSuperActor
      ? 'Full Super Admin Governance'
      : 'Role-Scoped Access (Super Admin Governance Restricted)';
    const kpis = enterpriseOverview?.kpis || {};
    const trail = findActiveNavLabel();
    const activeTitle = trail.split(' / ').pop() || 'Overview';

    container.innerHTML = `
      <div class="ea-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${mobileNavOpen ? 'mobile-nav-open' : ''}" data-admin-theme="${escapeAttr(adminTheme)}">
        <div class="ea-drawer-backdrop" id="ea-drawer-backdrop"></div>

        <aside class="ea-sidebar" aria-label="Enterprise Admin Navigation">
          <div class="ea-sidebar-header">
            <div class="ea-brand-text">
              <div class="ea-brand-title">ShopSathi Enterprise</div>
              <div class="ea-brand-sub">${escapeHtml(positionLabel)}${empCodeLabel ? ` · ${escapeHtml(empCodeLabel)}` : ''}</div>
              <div style="font-size:0.72rem;opacity:0.84;margin-top:2px;">${escapeHtml(empDisplayName)}${empUsernameLabel ? ` (@${escapeHtml(empUsernameLabel)})` : ''}</div>
            </div>
            <button type="button" class="ea-icon-btn" id="ea-collapse-sidebar" title="Toggle sidebar" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.12);">☰</button>
          </div>
          <nav class="ea-sidebar-nav" role="tablist">
            ${visibleGroups.map((grp) => `
              <div class="ea-nav-group-title">${escapeHtml(grp.group)}</div>
              ${grp.items.map((item) => `
                <button type="button"
                  class="ea-nav-btn admin-tab ${activeTab === item.id ? 'active' : ''}"
                  data-tab="${escapeAttr(item.id)}">
                  <span class="ea-nav-icon">${item.icon}</span>
                  <span class="ea-nav-label">${escapeHtml(item.label)}${item.id === 'orders' ? ` (${dashboard.total_orders})` : item.id === 'customers' ? ` (${dashboard.total_customers})` : ''}</span>
                </button>`).join('')}
            `).join('')}
          </nav>
        </aside>

        <div class="ea-main">
          <header class="ea-topbar">
            <div class="ea-topbar-left">
              <button type="button" class="ea-icon-btn ea-mobile-only" id="ea-mobile-menu-btn" aria-label="Open navigation">☰</button>
              <div class="ea-breadcrumb">
                <span class="ea-breadcrumb-trail">Admin Control Center / ${escapeHtml(trail)}</span>
                <span class="ea-breadcrumb-title">${escapeHtml(activeTitle)}</span>
              </div>
              <div id="ea-topbar-identity" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid var(--ea-border);background:var(--ea-surface-alt);font-size:0.78rem;font-weight:600;">
                <span>${escapeHtml(empDisplayName)}</span>
                ${empCodeLabel ? `<span class="badge badge-info">${escapeHtml(empCodeLabel)}</span>` : ''}
                ${empUsernameLabel ? `<code>@${escapeHtml(empUsernameLabel)}</code>` : ''}
              </div>
            </div>

            <div class="ea-topbar-right">
              <input type="search" id="ea-global-search" class="ea-search-input" value="${escapeAttr(globalSearch)}" placeholder="Quick search SKU / Order / Customer..." style="min-width:190px;">
              <select id="ea-date-preset" class="ea-select" title="Date Window">
                <option value="today" ${dateState.preset === 'today' ? 'selected' : ''}>Today</option>
                <option value="7d" ${dateState.preset === '7d' ? 'selected' : ''}>Last 7 Days</option>
                <option value="30d" ${dateState.preset === '30d' ? 'selected' : ''}>Last 30 Days</option>
                <option value="90d" ${dateState.preset === '90d' ? 'selected' : ''}>Last 90 Days</option>
                <option value="all" ${dateState.preset === 'all' ? 'selected' : ''}>All Time</option>
              </select>
              <input type="date" id="ea-date-from" class="ea-date-input" value="${escapeAttr(dateState.dateFrom)}" title="Custom Start Date">
              <input type="date" id="ea-date-to" class="ea-date-input" value="${escapeAttr(dateState.dateTo)}" title="Custom End Date">
              <button type="button" class="ea-icon-btn" id="ea-notif-btn" title="Notifications">
                🔔 ${notificationsState.unread_count > 0 ? `<span class="ea-badge-count">${notificationsState.unread_count}</span>` : ''}
              </button>
              <button type="button" class="ea-icon-btn" id="ea-theme-toggle" title="Toggle Dark/Light Theme">
                ${adminTheme === 'dark' ? '☀️ Light' : '🌙 Dark'}
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn">Refresh</button>
              <a href="#/products" class="btn btn-ghost btn-sm">Storefront →</a>
              <button type="button" class="btn btn-ghost btn-sm" id="ea-logout-btn">Logout</button>
            </div>
          </header>

          ${notifPopoverOpen ? `
            <div class="ea-notif-popover" id="ea-notif-popover">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <strong style="font-size:0.88rem;">Notifications (${notificationsState.unread_count})</strong>
                <button type="button" class="btn btn-ghost btn-sm" id="ea-popover-read-all">Mark read</button>
              </div>
              ${(notificationsState.items || []).slice(0, 6).map((n) => `
                <div style="padding:8px 0;border-bottom:1px solid var(--ea-border);font-size:0.8rem;">
                  <strong>${escapeHtml(n.title)}</strong>
                  <div style="color:var(--ea-muted);margin-top:2px;">${escapeHtml(n.message)}</div>
                </div>`).join('') || '<p style="font-size:0.8rem;color:var(--ea-muted);">No alerts.</p>'}
              <button type="button" class="btn btn-primary btn-sm" id="ea-open-notif-tab" style="width:100%;margin-top:10px;">Open Alerts &amp; Approvals</button>
            </div>` : ''}

          <div class="ea-content">
            <div id="ea-employee-identity-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 14px;margin-bottom:14px;border:1px solid var(--ea-border);border-radius:10px;background:var(--ea-surface-alt);font-size:0.84rem;">
              <div>
                <strong>${escapeHtml(empDisplayName)}</strong>
                ${empCodeLabel ? ` · <span class="badge badge-info">${escapeHtml(empCodeLabel)}</span>` : ''}
                ${empUsernameLabel ? ` · <code>@${escapeHtml(empUsernameLabel)}</code>` : ''}
                · Position: <strong>${escapeHtml(positionLabel)}</strong>
              </div>
              <div style="color:var(--ea-muted);font-size:0.8rem;">
                Role: <strong>${escapeHtml(roleLabel)}</strong> · ${empPermsCount} Active Permissions · <span class="badge ${isSuperActor ? 'badge-warning' : 'badge-neutral'}">${escapeHtml(scopeHint)}</span>
              </div>
            </div>

            <!-- Executive KPI Strip (Preserves legacy #admin-kpi-grid IDs + delta comparison) -->
            <section class="ea-kpi-grid" id="admin-kpi-grid">
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Total Revenue (${escapeHtml(enterpriseOverview?.window_label || 'All')})</span>
                <strong class="ea-kpi-value">₹${Number(dashboard.total_revenue || 0).toLocaleString('en-IN')}</strong>
                <span class="ea-kpi-sub">
                  <span>Window: ₹${Number(kpis.gross_revenue?.value ?? dashboard.total_revenue ?? 0).toLocaleString('en-IN')}</span>
                  ${formatDeltaBadge(kpis.gross_revenue?.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Total Orders</span>
                <strong class="ea-kpi-value">${dashboard.total_orders}</strong>
                <span class="ea-kpi-sub">
                  <span>${dashboard.pending_orders} pending • ${dashboard.delivered_orders} delivered</span>
                  ${formatDeltaBadge(kpis.orders?.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Avg Order Value &amp; Net</span>
                <strong class="ea-kpi-value">₹${Number(kpis.aov?.value || 0).toLocaleString('en-IN')}</strong>
                <span class="ea-kpi-sub">
                  <span>Net: ₹${Number(kpis.net_revenue?.value || 0).toLocaleString('en-IN')}</span>
                  ${formatDeltaBadge(kpis.aov?.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Registered Customers</span>
                <strong class="ea-kpi-value">${dashboard.total_customers}</strong>
                <span class="ea-kpi-sub">
                  <span>${dashboard.active_customers} active accounts</span>
                  ${formatDeltaBadge(kpis.new_customers?.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card ${dashboard.low_stock_count > 0 ? 'kpi-alert' : ''}">
                <span class="ea-kpi-label">Low-Stock Alerts (&le;${dashboard.low_stock_threshold})</span>
                <strong class="ea-kpi-value">${dashboard.low_stock_count}</strong>
                <span class="ea-kpi-sub">
                  <span>${dashboard.active_products}/${dashboard.total_products} active SKUs</span>
                  <span>Conv: ${kpis.conversion_rate?.available ? `${kpis.conversion_rate.value}%` : 'N/A'}</span>
                </span>
              </div>
            </section>

            <div id="admin-tab-body"></div>
          </div>
        </div>
      </div>`;

    container.querySelector('#ea-collapse-sidebar')?.addEventListener('click', () => {
      sidebarCollapsed = !sidebarCollapsed;
      container.querySelector('.ea-shell')?.classList.toggle('sidebar-collapsed', sidebarCollapsed);
    });

    container.querySelector('#ea-mobile-menu-btn')?.addEventListener('click', () => {
      mobileNavOpen = !mobileNavOpen;
      container.querySelector('.ea-shell')?.classList.toggle('mobile-nav-open', mobileNavOpen);
    });

    container.querySelector('#ea-drawer-backdrop')?.addEventListener('click', () => {
      mobileNavOpen = false;
      container.querySelector('.ea-shell')?.classList.remove('mobile-nav-open');
    });

    container.querySelector('#ea-theme-toggle')?.addEventListener('click', () => {
      adminTheme = adminTheme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('shopsathi_admin_theme', adminTheme); } catch {}
      renderShell();
    });

    container.querySelector('#ea-notif-btn')?.addEventListener('click', () => {
      notifPopoverOpen = !notifPopoverOpen;
      renderShell();
    });

    container.querySelector('#ea-popover-read-all')?.addEventListener('click', async () => {
      await markAllAdminNotificationsRead().catch(() => {});
      notificationsState = await getAdminNotifications().catch(() => ({ unread_count: 0, items: [] }));
      notifPopoverOpen = false;
      renderShell();
    });

    container.querySelector('#ea-open-notif-tab')?.addEventListener('click', async () => {
      notifPopoverOpen = false;
      activeTab = 'notifications';
      await renderShell();
    });

    container.querySelector('#ea-date-preset')?.addEventListener('change', async (e) => {
      dateState.preset = e.target.value;
      dateState.dateFrom = '';
      dateState.dateTo = '';
      await refreshAllDashboardData();
      await renderShell();
    });

    const handleCustomDateChange = async () => {
      const df = container.querySelector('#ea-date-from')?.value || '';
      const dt = container.querySelector('#ea-date-to')?.value || '';
      dateState.dateFrom = df;
      dateState.dateTo = dt;
      if (df && dt) {
        if (dt < df) {
          showToast('End date must be on or after start date.', 'warning');
          return;
        }
        await refreshAllDashboardData();
        await renderShell();
      }
    };
    container.querySelector('#ea-date-from')?.addEventListener('change', handleCustomDateChange);
    container.querySelector('#ea-date-to')?.addEventListener('change', handleCustomDateChange);

    container.querySelector('#ea-global-search')?.addEventListener('keydown', async (e) => {
      if (e.key !== 'Enter') return;
      const q = e.target.value.trim();
      globalSearch = q;
      if (q.toUpperCase().startsWith('ORD')) {
        orderState.query = q;
        orderState.page = 1;
        activeTab = 'orders';
      } else if (q.toUpperCase().startsWith('CUST')) {
        custQuery = q;
        activeTab = 'customers';
      } else {
        prodState.query = q;
        prodState.page = 1;
        activeTab = 'products';
      }
      await renderShell();
    });

    container.querySelector('#ea-logout-btn')?.addEventListener('click', async () => {
      if (getAuthToken()) {
        try {
          await logoutAccount();
        } catch {
          // Proceed with client logout cleanly even if token expired
        }
      }
      logout();
      clearCart();
      window.location.hash = '#/login';
    });

    container.querySelector('#admin-refresh-btn')?.addEventListener('click', async () => {
      await refreshAllDashboardData();
      await renderShell();
      showToast('Dashboard metrics refreshed', 'info');
    });

    container.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.addEventListener('click', async () => {
        activeTab = btn.dataset.tab;
        mobileNavOpen = false;
        notifPopoverOpen = false;
        await renderShell();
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
    } else if (activeTab === 'analytics') {
      await renderAnalyticsChartsSection(body, dateState);
    } else if (activeTab === 'products') {
      await renderProductsTab(body);
    } else if (activeTab === 'inventory') {
      await renderInventorySection(body);
    } else if (activeTab === 'orders') {
      await renderOrdersTab(body);
    } else if (activeTab === 'payments') {
      await renderPaymentsTab(body);
    } else if (activeTab === 'returns') {
      await renderReturnsRefundsSection(body);
    } else if (activeTab === 'customers') {
      await renderCustomersTab(body);
    } else if (activeTab === 'support') {
      await renderSupportQueueSection(body);
    } else if (activeTab === 'whatsapp') {
      await renderWhatsAppTab(body);
    } else if (activeTab === 'ai-insights') {
      await renderAiInsightsTab(body);
    } else if (activeTab === 'finance') {
      await renderFinanceSection(body);
    } else if (activeTab === 'staff') {
      await renderStaffRbacSection(body);
    } else if (activeTab === 'hr') {
      await renderHrSection(body);
    } else if (activeTab === 'notifications') {
      await renderNotificationsApprovalsSection(body);
    } else if (activeTab === 'audit-logs' || activeTab === 'settings') {
      await renderAuditLogsSettingsSection(body, activeTab);
    }
  }

  async function renderOverviewTab(body) {
    const statusEntries = Object.entries(dashboard.status_breakdown || {});
    body.innerHTML = `
      <div class="admin-kpi-grid admin-kpi-grid-3" style="margin-bottom:var(--space-6);">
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
          ${hasPermission('reports.export') ? `<button type="button" class="btn btn-primary btn-sm" id="admin-ord-export-csv">Export CSV</button>` : ''}
        </div>

        ${selectedInvoice ? `
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-invoice-modal">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Tax Invoice ${escapeHtml(selectedInvoice.invoice_number)}</h3>
              <div class="flex gap-2">
                <button type="button" class="btn btn-primary btn-sm" id="ao-print-invoice">Print Invoice</button>
                <button type="button" class="btn btn-ghost btn-sm" id="close-invoice-modal">Close</button>
              </div>
            </div>
            <p class="text-sm"><strong>Seller:</strong> ${escapeHtml(selectedInvoice.seller?.name || 'ShopSathi AI Retail')} (${escapeHtml(selectedInvoice.seller?.city || '')})</p>
            <p class="text-sm"><strong>Billed To:</strong> ${escapeHtml(selectedInvoice.customer?.name || '')} (${escapeHtml(selectedInvoice.customer?.customer_id || '')}) · ${escapeHtml(selectedInvoice.customer?.email || '')}</p>
            <p class="text-sm" style="margin-top:6px;"><strong>Total:</strong> ₹${Number(selectedInvoice.order?.amount || 0).toLocaleString('en-IN')} (${escapeHtml(selectedInvoice.payment_disclaimer || '')})</p>
            <div class="text-xs text-secondary" style="margin-top:6px;">Items: ${(selectedInvoice.order?.items || []).map(it => `${escapeHtml(it.product_name)} ×${it.quantity} (₹${it.line_total})`).join(', ') || `${escapeHtml(selectedInvoice.order?.product_name || '')} ×${selectedInvoice.order?.quantity || 1}`}</div>
          </div>
        ` : ''}

        ${selectedOrder ? `
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-order-inspector">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Manage Order ${escapeHtml(selectedOrder.order_id)}</h3>
              <div class="flex gap-2">
                <button type="button" class="btn btn-secondary btn-sm" id="ao-view-invoice-btn">View Invoice</button>
                <button type="button" class="btn btn-ghost btn-sm" id="close-ord-inspector">Close</button>
              </div>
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
              <form id="ao-note-form" class="flex gap-2" style="margin-top:var(--space-3);flex-wrap:wrap;width:100%;">
                <input type="text" id="ao-note-input" class="form-input" placeholder="Add internal admin note..." style="flex:1;min-width:220px;" required>
                <button type="submit" class="btn btn-outline btn-sm">Add Internal Note</button>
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
      selectedInvoice = null;
      await renderOrdersTab(body);
    });

    body.querySelector('#admin-ord-export-csv')?.addEventListener('click', async () => {
      try {
        await downloadAuthorizedCsv('/admin/orders/export.csv', 'shopsathi_orders_report.csv');
        showToast('Orders CSV downloaded.', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    body.querySelector('#ao-view-invoice-btn')?.addEventListener('click', async () => {
      if (!selectedOrder) return;
      try {
        selectedInvoice = await getAdminOrderInvoice(selectedOrder.order_id);
        await renderOrdersTab(body);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    body.querySelector('#close-invoice-modal')?.addEventListener('click', async () => {
      selectedInvoice = null;
      await renderOrdersTab(body);
    });

    body.querySelector('#ao-print-invoice')?.addEventListener('click', () => {
      if (typeof window !== 'undefined' && window.print) window.print();
    });

    body.querySelector('#ao-note-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!selectedOrder) return;
      const noteText = body.querySelector('#ao-note-input')?.value?.trim();
      if (!noteText) return;
      try {
        await addAdminOrderNote(selectedOrder.order_id, noteText);
        showToast('Internal order note saved.', 'success');
        body.querySelector('#ao-note-input').value = '';
      } catch (err) {
        showToast(err.message, 'error');
      }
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

        <div class="admin-kpi-grid admin-kpi-grid-4" style="margin-bottom:var(--space-5);">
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

        <div class="admin-kpi-grid admin-kpi-grid-3" style="margin-bottom:var(--space-5);">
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
    let crmList = [];
    try {
      [customers, crmList] = await Promise.all([
        getAdminCustomers(custQuery),
        getAdminCrmCustomers(custQuery, 'ALL').catch(() => []),
      ]);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message)}</p></div>`;
      return;
    }
    const segmentByCid = new Map(crmList.map((r) => [r.customer_id, r.segment]));

    body.innerHTML = `
      <div class="card">
        <div class="admin-toolbar" style="justify-content:space-between;">
          <input type="search" id="admin-cust-search" class="form-input" value="${escapeAttr(custQuery)}" placeholder="Search customer name, email, phone, ID..." style="max-width:320px;">
          ${hasPermission('customers.export') ? `<button type="button" class="btn btn-primary btn-sm" id="admin-cust-export-csv">Export CRM CSV</button>` : ''}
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
                  <td>
                    <span class="badge ${c.role === 'admin' ? 'badge-warning' : 'badge-neutral'}">${escapeHtml(c.role)}</span>
                    ${segmentByCid.get(c.customer_id) ? `<span class="badge badge-primary" style="margin-left:4px;">${escapeHtml(segmentByCid.get(c.customer_id))}</span>` : ''}
                  </td>
                  <td>${c.order_count}</td>
                  <td>₹${Number(c.total_spent).toLocaleString('en-IN')}</td>
                  <td><span class="badge ${c.is_active ? 'badge-success' : 'badge-error'}">${c.is_active ? 'Active' : 'Disabled'}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-outline btn-sm view-cust-orders-btn" data-cid="${c.customer_id}">Orders</button>
                      ${c.customer_id !== 'CUST102' && hasPermission('customers.edit')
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

    body.querySelector('#admin-cust-export-csv')?.addEventListener('click', async () => {
      try {
        await downloadAuthorizedCsv('/admin/crm/export.csv', 'shopsathi_customers_crm.csv');
        showToast('Customer CRM CSV downloaded.', 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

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
    let aiOps = null;
    try {
      [insights, aiOps] = await Promise.all([
        getAdminAiInsights(true),
        getAdminAiOpsOverview().catch(() => null),
      ]);
    } catch (err) {
      body.innerHTML = `<div class="card"><p class="text-secondary">${escapeHtml(err.message || 'Unable to load AI Insights')}</p></div>`;
      return;
    }

    const trend = insights.sales_trend || {};
    body.innerHTML = `
      ${aiOps ? `
        <div class="ea-kpi-grid" style="margin-bottom:var(--space-5);">
          <div class="ea-kpi-card"><span class="ea-kpi-label">Gemini Model</span><div class="ea-kpi-value" style="font-size:1.1rem;">${escapeHtml(aiOps.ai_config?.model || 'N/A')}</div><span class="ea-kpi-sub">Configured: ${aiOps.ai_config?.gemini_configured ? 'Yes' : 'Fallback'}</span></div>
          <div class="ea-kpi-card"><span class="ea-kpi-label">AI Conversations</span><div class="ea-kpi-value">${aiOps.conversations_total}</div><span class="ea-kpi-sub">${aiOps.messages_total} total messages</span></div>
          <div class="ea-kpi-card"><span class="ea-kpi-label">AI Resolved Logs</span><div class="ea-kpi-value">${aiOps.ai_resolved_calls} / ${aiOps.audit_calls_total}</div><span class="ea-kpi-sub">${aiOps.escalated_calls} escalated to human</span></div>
        </div>` : ''}
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-ai-summary-card">
        <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);flex-wrap:wrap;gap:8px;">
          <h3>AI Executive Store Summary</h3>
          <span class="badge ${insights.used_gemini ? 'badge-primary' : 'badge-neutral'}">
            ${insights.used_gemini ? 'Gemini Summarized' : 'Grounded DB Analytics'}
          </span>
        </div>
        <div class="text-sm" style="line-height:1.7;">${escapeHtml(insights.executive_summary).replace(/\n/g, '<br>')}</div>
      </div>

      <div class="admin-kpi-grid admin-kpi-grid-2" style="margin-bottom:var(--space-6);">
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

        <div class="admin-kpi-grid admin-kpi-grid-5" style="margin-top:var(--space-4);">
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
