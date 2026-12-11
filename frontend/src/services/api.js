/**
 * ShopSathi API Service Layer
 * Centralized API client connected to FastAPI backend (JWT Bearer + legacy X-Customer-ID compat)
 */

const BASE_URL = typeof window !== 'undefined' && window.__API_BASE__
  ? window.__API_BASE__
  : (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL !== undefined
      ? import.meta.env.VITE_API_BASE_URL
      : (typeof window !== 'undefined' && window.location.port === '5173' ? '/api' : ''));

import { getCurrentUser, isAuthenticated, getAuthToken } from '../store/index.js';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

const catalogCache = new Map();
const CATALOG_CACHE_TTL_MS = 60000;

export function clearCatalogCache() {
  catalogCache.clear();
}

let lastApiMetrics = {
  endpoint: null,
  durationMs: 0,
  backendProcessMs: 0,
  fromCache: false,
};

export function getLastApiMetrics() {
  return { ...lastApiMetrics };
}

export const FALLBACK_PRODUCT_IMAGE = '/static/images/fallback-product.svg';

export function resolveImageUrl(path) {
  if (!path) return FALLBACK_PRODUCT_IMAGE;
  return path;
}

export function formatCategoryDisplay(cat) {
  if (!cat) return '';
  if (cat === 'Home') return 'Home & Kitchen';
  return cat;
}

async function request(endpoint, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const isCatalogGet = method === 'GET' && endpoint.startsWith('/products');

  if (isCatalogGet && !options.bypassCache) {
    const tCacheStart = (typeof performance !== 'undefined') ? performance.now() : Date.now();
    const cached = catalogCache.get(endpoint);
    if (cached && (Date.now() - cached.timestamp < CATALOG_CACHE_TTL_MS)) {
      const tCacheEnd = (typeof performance !== 'undefined') ? performance.now() : Date.now();
      const lookupMs = parseFloat((tCacheEnd - tCacheStart).toFixed(3));
      lastApiMetrics = {
        endpoint,
        durationMs: lookupMs,
        backendProcessMs: 0,
        fromCache: true,
      };
      return cached.data;
    }
  }

  const url = `${BASE_URL}${endpoint}`;
  const user = getCurrentUser();
  const token = getAuthToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };

  if (token && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  if (isAuthenticated() && user && user.customer_id && !headers['X-Customer-ID']) {
    headers['X-Customer-ID'] = user.customer_id;
  }

  const config = {
    ...options,
    headers,
  };
  delete config.bypassCache;

  const tStart = (typeof performance !== 'undefined') ? performance.now() : Date.now();

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => null);

    const tEnd = (typeof performance !== 'undefined') ? performance.now() : Date.now();
    const durationMs = Math.round((tEnd - tStart) * 100) / 100;
    const processHeader = response.headers ? response.headers.get('X-Process-Time') : null;
    const backendProcessMs = processHeader ? parseFloat(processHeader) : 0;

    lastApiMetrics = {
      endpoint,
      durationMs,
      backendProcessMs,
      fromCache: false,
    };

    if (!response.ok) {
      let message = data?.detail || data?.message || 'Request failed';
      if (Array.isArray(data?.detail) && data.detail.length > 0) {
        message = data.detail.map(e => e.msg || e.message).join('; ');
      }
      throw new ApiError(message, response.status, data);
    }

    if (isCatalogGet && data) {
      catalogCache.set(endpoint, { data, timestamp: Date.now() });
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('Network error. Please check your connection and try again.', 0, null);
  }
}

// ============================================
// Authentication, Profile & Addresses
// ============================================
export async function registerAccount({ name, email, phone, password }) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, phone, password }),
  });
}

export async function loginAccount({ identifier, password }) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password }),
  });
}

export async function logoutAccount() {
  return request('/auth/logout', { method: 'POST' });
}

export async function getMe() {
  return request('/auth/me');
}

export async function updateProfile({ name, phone }) {
  return request('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify({ name, phone }),
  });
}

export async function getAddresses() {
  return request('/auth/addresses');
}

export async function createAddress(payload) {
  return request('/auth/addresses', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAddress(addressId, payload) {
  return request(`/auth/addresses/${addressId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteAddress(addressId) {
  return request(`/auth/addresses/${addressId}`, {
    method: 'DELETE',
  });
}

// ============================================
// Shopping Cart (Server-Synced)
// ============================================
export async function getServerCart() {
  return request('/cart');
}

export async function addServerCartItem(productId, quantity = 1) {
  return request('/cart/items', {
    method: 'POST',
    body: JSON.stringify({ product_id: productId, quantity }),
  });
}

export async function updateServerCartItem(productId, quantity) {
  return request(`/cart/items/${productId}`, {
    method: 'PUT',
    body: JSON.stringify({ quantity }),
  });
}

export async function removeServerCartItem(productId) {
  return request(`/cart/items/${productId}`, { method: 'DELETE' });
}

export async function clearServerCart() {
  return request('/cart', { method: 'DELETE' });
}

export async function syncServerCart(items) {
  return request('/cart/sync', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
}

// ============================================
// Products & Catalog
// ============================================
export async function getProducts(params = {}) {
  const sp = new URLSearchParams();
  if (params.featured !== undefined) sp.set('featured', String(params.featured));
  if (params.category) sp.set('category', params.category);
  if (params.limit) sp.set('limit', String(params.limit));
  const qs = sp.toString();
  return request(qs ? `/products?${qs}` : '/products');
}

export async function getCategories() {
  return request('/products/categories');
}

export async function browseCatalog(filters = {}) {
  const params = new URLSearchParams();
  if (filters.query) params.set('query', filters.query);
  if (filters.category) params.set('category', filters.category);
  if (filters.subcategory) params.set('subcategory', filters.subcategory);
  if (filters.brand) params.set('brand', filters.brand);
  if (filters.minPrice !== null && filters.minPrice !== undefined && filters.minPrice !== '') {
    params.set('min_price', String(filters.minPrice));
  }
  if (filters.maxPrice !== null && filters.maxPrice !== undefined && filters.maxPrice !== '') {
    params.set('max_price', String(filters.maxPrice));
  }
  if (filters.minRating) params.set('min_rating', String(filters.minRating));
  if (filters.inStock === true) params.set('in_stock', 'true');
  if (filters.returnable === true) params.set('returnable', 'true');
  if (filters.featured === true) params.set('featured', 'true');
  if (filters.sort) params.set('sort', filters.sort);
  params.set('page', String(filters.page || 1));
  params.set('limit', String(filters.limit || 16));
  return request(`/products/catalog?${params.toString()}`);
}

export async function searchProducts(query = '', maxPrice = null, category = null) {
  const params = new URLSearchParams();
  if (query) params.set('query', query);
  if (maxPrice) params.set('max_price', maxPrice);
  if (category) params.set('category', category);
  return request(`/products/search?${params.toString()}`);
}

export async function getProduct(productId) {
  return request(`/products/${productId}`);
}

export async function getRelatedProducts(productId, limit = 4) {
  return request(`/products/${productId}/related?limit=${limit}`);
}

// ============================================
// Orders & Checkout
// ============================================
export async function checkoutOrder(payload) {
  clearCatalogCache();
  return request('/orders/checkout', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getOrders(customerId = null) {
  const params = customerId ? `?customer_id=${customerId}` : '';
  return request(`/orders${params}`);
}

export async function getOrderStatus(orderId) {
  return request(`/orders/${orderId}`);
}

export async function cancelOrder(orderId) {
  clearCatalogCache();
  return request(`/orders/${orderId}/cancel`, { method: 'POST' });
}

export async function getCustomerOrders(customerId) {
  return request(`/customers/${customerId}/orders`);
}

// ============================================
// Returns, Refunds & Support
// ============================================
export async function checkReturnEligibility(orderId) {
  return request(`/orders/${orderId}/return-eligibility`);
}

export async function createReturnRequest(orderId, reason) {
  return request('/returns', {
    method: 'POST',
    body: JSON.stringify({ order_id: orderId, reason }),
  });
}

export async function checkRefundStatus(orderId) {
  return request(`/orders/${orderId}/refund`);
}

export async function createSupportTicket({ customerId, description, subject, category, priority, orderId }) {
  return request('/support/tickets', {
    method: 'POST',
    body: JSON.stringify({
      customer_id: customerId,
      description,
      subject: subject || undefined,
      category: category || undefined,
      priority: priority || 'Medium',
      order_id: orderId || undefined,
    }),
  });
}

export async function getSupportTicket(ticketId) {
  return request(`/support/tickets/${ticketId}`);
}

export async function escalateSupportTicket(ticketId, reason) {
  return request(`/support/tickets/${ticketId}/escalate`, {
    method: 'POST',
    body: JSON.stringify({ reason: reason || undefined }),
  });
}

export async function getCustomer(customerId) {
  const cid = (customerId || '').trim().toUpperCase();
  return request(`/customers/${cid}`, {
    headers: { 'X-Customer-ID': cid },
  });
}

// ============================================
// Admin Dashboard & Management APIs
// ============================================
export async function getAdminDashboard(lowStockThreshold = 10) {
  return request(`/admin/dashboard?low_stock_threshold=${lowStockThreshold}`);
}

export async function getAdminCategories() {
  return request('/admin/categories');
}

export async function getAdminProducts(params = {}) {
  const sp = new URLSearchParams();
  if (params.query) sp.set('query', params.query);
  if (params.category) sp.set('category', params.category);
  if (params.lowStockOnly) sp.set('low_stock_only', 'true');
  if (params.includeInactive !== undefined) sp.set('include_inactive', String(params.includeInactive));
  sp.set('page', String(params.page || 1));
  sp.set('limit', String(params.limit || 20));
  return request(`/admin/products?${sp.toString()}`);
}

export async function createAdminProduct(payload) {
  clearCatalogCache();
  return request('/admin/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProduct(productId, payload) {
  clearCatalogCache();
  return request(`/admin/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProductStock(productId, stock) {
  clearCatalogCache();
  return request(`/admin/products/${productId}/stock`, {
    method: 'PATCH',
    body: JSON.stringify({ stock: Number(stock) }),
  });
}

export async function deleteAdminProduct(productId, hardDelete = false) {
  clearCatalogCache();
  return request(`/admin/products/${productId}?hard_delete=${hardDelete}`, {
    method: 'DELETE',
  });
}

export async function getAdminOrders(params = {}) {
  const sp = new URLSearchParams();
  if (params.query) sp.set('query', params.query);
  if (params.status && params.status !== 'ALL') sp.set('status', params.status);
  if (params.paymentMethod && params.paymentMethod !== 'ALL') sp.set('payment_method', params.paymentMethod);
  if (params.paymentStatus && params.paymentStatus !== 'ALL') sp.set('payment_status', params.paymentStatus);
  if (params.dateFrom) sp.set('date_from', params.dateFrom);
  if (params.dateTo) sp.set('date_to', params.dateTo);
  sp.set('page', String(params.page || 1));
  sp.set('limit', String(params.limit || 15));
  return request(`/admin/orders?${sp.toString()}`);
}

export async function updateAdminOrderStatus(orderId, payload) {
  return request(`/admin/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function updateAdminCodPayment(orderId, paymentStatus, note = '') {
  return request(`/admin/orders/${orderId}/payment`, {
    method: 'PATCH',
    body: JSON.stringify({ payment_status: paymentStatus, note: note || undefined }),
  });
}

export async function getAdminPaymentsOverview() {
  return request('/admin/payments/overview');
}

export async function getPaymentModeInfo() {
  return request('/payments/mode');
}

export async function simulateDemoOnlinePayment({ channel = 'demo_upi', outcome = 'success', amount }) {
  return request('/payments/demo/simulate', {
    method: 'POST',
    body: JSON.stringify({ channel, outcome, amount }),
  });
}

export async function getDemoPaymentAttempts(limit = 15) {
  return request(`/payments/demo/attempts?limit=${limit}`);
}

export async function getAdminCustomers(query = '') {
  const qs = query ? `?query=${encodeURIComponent(query)}` : '';
  return request(`/admin/customers${qs}`);
}

export async function getAdminCustomerOrders(customerId) {
  return request(`/admin/customers/${customerId}/orders`);
}

export async function updateAdminCustomerStatus(customerId, isActive) {
  return request(`/admin/customers/${customerId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ is_active: Boolean(isActive) }),
  });
}

// ============================================
// Analytics & Health
// ============================================
export async function getAnalytics() {
  return request('/analytics/summary');
}

export async function healthCheck() {
  return request('/health');
}


// ============================================
// Phase 3 AI Shopping & Support Endpoints
// ============================================
export function getAiSessionId() {
  const key = 'shopsathi_ai_session_id';
  try {
    if (typeof localStorage !== 'undefined') {
      let sid = localStorage.getItem(key);
      if (!sid) {
        sid = `anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
        localStorage.setItem(key, sid);
      }
      return sid;
    }
  } catch {
    // ignore storage errors
  }
  return 'anon-session';
}

function aiHeaders() {
  return { 'X-AI-Session': getAiSessionId() };
}

export async function getAiStatus() {
  return request('/ai/status', { headers: aiHeaders() });
}

export async function sendAiChat({ message, conversationId = null, useGemini = true }) {
  return request('/ai/chat', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify({
      message,
      conversation_id: conversationId || undefined,
      session_id: getAiSessionId(),
      use_gemini: useGemini,
    }),
  });
}

export async function getAiRecommendations(payload = {}) {
  return request('/ai/recommendations', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify(payload),
  });
}

export async function compareProductsAi({ productIds, preference = null, language = 'en' }) {
  return request('/ai/compare', {
    method: 'POST',
    headers: aiHeaders(),
    body: JSON.stringify({
      product_ids: productIds,
      preference: preference || undefined,
      language,
    }),
  });
}

export async function getAiTrending(limit = 6) {
  return request(`/ai/trending?limit=${limit}`);
}

export async function getFrequentlyBoughtTogether(productId, limit = 4) {
  return request(`/ai/frequently-bought-together/${productId}?limit=${limit}`);
}

export async function getAiConversations() {
  return request('/ai/conversations', { headers: aiHeaders() });
}

export async function getAiConversationDetail(conversationId) {
  return request(`/ai/conversations/${conversationId}`, { headers: aiHeaders() });
}

export async function deleteAiConversation(conversationId) {
  return request(`/ai/conversations/${conversationId}`, {
    method: 'DELETE',
    headers: aiHeaders(),
  });
}

export async function recordProductView(productId) {
  return request(`/products/${productId}/view`, { method: 'POST' });
}

export async function getAdminAiInsights(useGemini = true) {
  return request(`/admin/ai/insights?use_gemini=${useGemini}`);
}

// ============================================
// Phase 4B: WhatsApp & Kipps.AI Integration
// ============================================
export async function getWhatsAppPreferences() {
  return request('/whatsapp/preferences');
}

export async function updateWhatsAppPreferences(payload) {
  return request('/whatsapp/preferences', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function verifyWhatsAppIdentity() {
  return request('/whatsapp/verify-identity', { method: 'POST' });
}

export async function getAdminWhatsAppOverview() {
  return request('/whatsapp/admin/overview');
}

export async function retryAdminWhatsAppMessage(messageId) {
  return request(`/whatsapp/admin/messages/${messageId}/retry`, { method: 'POST' });
}

// ============================================
// Enterprise Admin Control Center APIs
// ============================================
function _dateQuery(params = {}) {
  const sp = new URLSearchParams();
  if (params.preset) sp.set('preset', params.preset);
  if (params.dateFrom) sp.set('date_from', params.dateFrom);
  if (params.dateTo) sp.set('date_to', params.dateTo);
  if (params.granularity) sp.set('granularity', params.granularity);
  return sp.toString();
}

export async function getAdminRbacMe() {
  return request('/admin/rbac/me');
}

export async function getAdminRbacPermissions() {
  return request('/admin/rbac/permissions');
}

export async function getAdminRbacRoles() {
  return request('/admin/rbac/roles');
}

export async function createAdminRbacRole(payload) {
  return request('/admin/rbac/roles', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateAdminRolePermissions(roleId, permissions) {
  return request(`/admin/rbac/roles/${roleId}/permissions`, {
    method: 'PUT',
    body: JSON.stringify({ permissions }),
  });
}

export async function getAdminRbacStaff() {
  return request('/admin/rbac/staff');
}

export async function createAdminStaffMember(payload) {
  return request('/admin/rbac/staff', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateAdminStaffMember(staffId, payload) {
  return request(`/admin/rbac/staff/${staffId}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function updateAdminStaffOverrides(staffId, allow, deny) {
  return request(`/admin/rbac/staff/${staffId}/overrides`, {
    method: 'PATCH',
    body: JSON.stringify({ allow, deny }),
  });
}

export async function getEnterpriseOverview(params = {}) {
  return request(`/admin/enterprise/overview?${_dateQuery(params)}`);
}

export async function getEnterpriseCharts(params = {}) {
  return request(`/admin/analytics/charts?${_dateQuery(params)}`);
}

export async function getAdminOrderInvoice(orderId) {
  return request(`/admin/orders/${orderId}/invoice`);
}

export async function addAdminOrderNote(orderId, note) {
  return request(`/admin/orders/${orderId}/notes`, {
    method: 'POST',
    body: JSON.stringify({ note }),
  });
}

export async function getAdminInventoryOverview() {
  return request('/admin/inventory/overview');
}

export async function adjustAdminInventory(payload) {
  clearCatalogCache();
  return request('/admin/inventory/adjust', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getAdminSuppliers() {
  return request('/admin/suppliers');
}

export async function createAdminSupplier(payload) {
  return request('/admin/suppliers', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateAdminSupplier(supplierId, payload) {
  return request(`/admin/suppliers/${supplierId}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function getAdminPurchaseOrders() {
  return request('/admin/purchase-orders');
}

export async function createAdminPurchaseOrder(payload) {
  return request('/admin/purchase-orders', { method: 'POST', body: JSON.stringify(payload) });
}

export async function receiveAdminPurchaseOrder(poId) {
  clearCatalogCache();
  return request(`/admin/purchase-orders/${poId}/receive`, { method: 'PATCH' });
}

export async function getAdminCrmCustomers(query = '', segment = 'ALL') {
  const sp = new URLSearchParams();
  if (query) sp.set('query', query);
  if (segment) sp.set('segment', segment);
  return request(`/admin/crm/customers?${sp.toString()}`);
}

export async function getAdminReturns() {
  return request('/admin/returns');
}

export async function reviewAdminReturn(returnId, payload) {
  clearCatalogCache();
  return request(`/admin/returns/${returnId}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function getAdminRefunds() {
  return request('/admin/refunds');
}

export async function createAdminRefund(payload) {
  return request('/admin/refunds', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateAdminRefund(refundId, payload) {
  return request(`/admin/refunds/${refundId}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function getAdminSupportTickets(status = 'ALL', priority = 'ALL') {
  const sp = new URLSearchParams();
  if (status && status !== 'ALL') sp.set('status', status);
  if (priority && priority !== 'ALL') sp.set('priority', priority);
  return request(`/admin/support/tickets?${sp.toString()}`);
}

export async function updateAdminSupportTicket(ticketId, payload) {
  return request(`/admin/support/tickets/${ticketId}`, { method: 'PATCH', body: JSON.stringify(payload) });
}

export async function getAdminAiOpsOverview() {
  return request('/admin/ai-ops/overview');
}

export async function getAdminFinanceSummary() {
  return request('/admin/finance/summary');
}

export async function createAdminExpense(payload) {
  return request('/admin/finance/expenses', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getAdminHrDepartments() {
  return request('/admin/hr/departments');
}

export async function createAdminHrDepartment(payload) {
  return request('/admin/hr/departments', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getAdminHrAttendance(workDate = '') {
  const qs = workDate ? `?work_date=${encodeURIComponent(workDate)}` : '';
  return request(`/admin/hr/attendance${qs}`);
}

export async function markAdminHrAttendance(payload) {
  return request('/admin/hr/attendance', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getAdminHrLeaves() {
  return request('/admin/hr/leaves');
}

export async function createAdminHrLeave(payload) {
  return request('/admin/hr/leaves', { method: 'POST', body: JSON.stringify(payload) });
}

export async function reviewAdminHrLeave(leaveId, status) {
  return request(`/admin/hr/leaves/${leaveId}`, { method: 'PATCH', body: JSON.stringify({ status }) });
}

export async function getAdminNotifications() {
  return request('/admin/notifications');
}

export async function markAdminNotificationRead(notificationId) {
  return request(`/admin/notifications/${notificationId}/read`, { method: 'PATCH' });
}

export async function markAllAdminNotificationsRead() {
  return request('/admin/notifications/read-all', { method: 'POST' });
}

export async function getAdminApprovals() {
  return request('/admin/approvals');
}

export async function decideAdminApproval(approvalId, status, decisionNote = '') {
  return request(`/admin/approvals/${approvalId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status, decision_note: decisionNote || undefined }),
  });
}

export async function getAdminSecurityAuditLogs(module = 'ALL') {
  const qs = module && module !== 'ALL' ? `?module=${encodeURIComponent(module)}` : '';
  return request(`/admin/security/audit-logs${qs}`);
}

export async function getAdminSettingsOverview() {
  return request('/admin/settings/overview');
}

export async function downloadAuthorizedCsv(endpoint, filename) {
  const token = getAuthToken();
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(`${BASE_URL}${endpoint}`, { headers });
  if (!res.ok) {
    let detail = `Export failed (${res.status})`;
    try {
      const d = await res.json();
      detail = d.detail || detail;
    } catch {
      // ignore non-json
    }
    throw new ApiError(detail, res.status, null);
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
