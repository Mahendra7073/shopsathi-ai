/**
 * ShopSathi Client State Store
 * Manages JWT session, user profile, cart (synced with backend when logged in), and wishlist.
 */

const CART_KEY = 'shopsathi_cart';
const WISHLIST_KEY = 'shopsathi_wishlist';
const USER_KEY = 'shopsathi_current_customer';
const TOKEN_KEY = 'shopsathi_auth_token';
const OLD_USER_KEY = 'shopsathi_user';
const listeners = new Set();

function storageGet(key) {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function storageSet(key, val) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, val);
  } catch {
    // ignore storage quota errors
  }
}

function storageRemove(key) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

// ---- Event System ----
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify(event, data) {
  listeners.forEach(fn => fn(event, data));
}

// ---- User / Auth ----
export function getAuthToken() {
  return storageGet(TOKEN_KEY) || null;
}

export function getCurrentUser() {
  try {
    const raw = storageGet(USER_KEY) || storageGet(OLD_USER_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    if (!user || !user.customer_id) {
      storageRemove(USER_KEY);
      storageRemove(OLD_USER_KEY);
      return null;
    }
    const cid = String(user.customer_id).trim().toUpperCase();
    return { ...user, customer_id: cid };
  } catch {
    storageRemove(USER_KEY);
    storageRemove(OLD_USER_KEY);
    return null;
  }
}

export function isAuthenticated() {
  const user = getCurrentUser();
  if (!user) return false;
  if (user.customer_id === 'CUST105' || user.isGuest) return false;
  return true;
}

export function isAdmin() {
  const user = getCurrentUser();
  if (!isAuthenticated() || !user) return false;
  if (!getAuthToken()) return false;
  const r = (user.role || '').toLowerCase();
  return r === 'admin' || r === 'staff' || (Array.isArray(user.permissions) && user.permissions.length > 0);
}

export function isSuperAdmin() {
  const user = getCurrentUser();
  if (!isAdmin() || !user) return false;
  return Boolean(user.is_super_admin) || user.staff_role === 'super_admin' || (user.role || '').toLowerCase() === 'admin';
}

export function hasPermission(code) {
  const user = getCurrentUser();
  if (!isAdmin() || !user) return false;
  if ((user.role || '').toLowerCase() === 'admin' || user.staff_role === 'super_admin') return true;
  const perms = Array.isArray(user.permissions) ? user.permissions : [];
  return perms.includes(code);
}

export function hasAnyPermission(codes = []) {
  return codes.some((c) => hasPermission(c));
}

export function setAuthSession(token, customer) {
  storageRemove(OLD_USER_KEY);
  if (token) {
    storageSet(TOKEN_KEY, token);
  } else {
    storageRemove(TOKEN_KEY);
  }
  if (customer) {
    storageSet(USER_KEY, JSON.stringify(customer));
  } else {
    storageRemove(USER_KEY);
  }
  notify('user-changed', customer);
}

export function setCurrentUser(user) {
  storageRemove(OLD_USER_KEY);
  if (user) {
    storageSet(USER_KEY, JSON.stringify(user));
  } else {
    storageRemove(USER_KEY);
    storageRemove(TOKEN_KEY);
  }
  notify('user-changed', user);
}

export function updateStoredUser(customer) {
  if (!customer) return;
  const existing = getCurrentUser();
  const sameAccount = Boolean(
    existing && existing.customer_id && customer.customer_id && existing.customer_id === String(customer.customer_id).trim().toUpperCase()
  );
  const nextUser = sameAccount ? { ...existing, ...customer } : { ...customer };
  storageSet(USER_KEY, JSON.stringify(nextUser));
  notify('user-changed', nextUser);
}

export function logout() {
  storageRemove(TOKEN_KEY);
  storageRemove(USER_KEY);
  storageRemove(OLD_USER_KEY);
  notify('user-changed', null);
}

if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('storage', (e) => {
    if (e.key === USER_KEY || e.key === TOKEN_KEY || e.key === null) {
      notify('user-changed', getCurrentUser());
    }
  });
}

// ---- Cart ----
export function getCart() {
  try {
    return JSON.parse(storageGet(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  storageSet(CART_KEY, JSON.stringify(cart));
  notify('cart-changed', cart);
}

export function replaceCartFromBackend(serverCart) {
  const items = Array.isArray(serverCart?.items) ? serverCart.items : [];
  const mapped = items.map(item => ({
    product_id: item.product_id,
    name: item.name,
    price: item.unit_price,
    mrp: item.mrp || item.unit_price,
    brand: item.brand || 'ShopSathi',
    category: item.category,
    image_url: item.image_url || null,
    stock: typeof item.available_stock === 'number' ? item.available_stock : 99,
    quantity: item.quantity,
  }));
  saveCart(mapped);
  return mapped;
}

export function getCartItemQuantity(productId) {
  const item = getCart().find(i => i.product_id === productId);
  return item ? item.quantity : 0;
}

export function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.product_id === product.product_id);
  const maxStock = typeof product.stock === 'number' ? product.stock : Infinity;

  if (maxStock <= 0) {
    return cart;
  }

  if (existing) {
    const nextQty = Math.min(existing.quantity + quantity, maxStock);
    existing.quantity = nextQty;
    existing.stock = typeof product.stock === 'number' ? product.stock : existing.stock;
    existing.image_url = product.image_url || existing.image_url;
    existing.brand = product.brand || existing.brand;
    existing.mrp = product.mrp || existing.mrp;
  } else {
    cart.push({
      product_id: product.product_id,
      name: product.name,
      price: product.price,
      mrp: product.mrp || product.price,
      brand: product.brand || 'ShopSathi',
      category: product.category,
      description: product.description,
      image_url: product.image_url || null,
      stock: typeof product.stock === 'number' ? product.stock : 99,
      quantity: Math.min(quantity, maxStock),
    });
  }

  saveCart(cart);
  return cart;
}

export function updateCartQuantity(productId, quantity) {
  let cart = getCart();
  if (quantity <= 0) {
    cart = cart.filter(item => item.product_id !== productId);
  } else {
    const item = cart.find(item => item.product_id === productId);
    if (item) {
      const maxStock = typeof item.stock === 'number' ? item.stock : Infinity;
      item.quantity = Math.min(quantity, maxStock);
    }
  }
  saveCart(cart);
  return cart;
}

export function removeFromCart(productId) {
  const cart = getCart().filter(item => item.product_id !== productId);
  saveCart(cart);
  return cart;
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotal() {
  return getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ---- Wishlist ----
export function getWishlist() {
  try {
    return JSON.parse(storageGet(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  storageSet(WISHLIST_KEY, JSON.stringify(items));
  notify('wishlist-changed', items);
}

export function isInWishlist(productId) {
  return getWishlist().some(item => item.product_id === productId);
}

export function toggleWishlist(product) {
  const list = getWishlist();
  const idx = list.findIndex(item => item.product_id === product.product_id);
  let added = false;
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push({
      product_id: product.product_id,
      name: product.name,
      price: product.price,
      mrp: product.mrp || product.price,
      brand: product.brand || 'ShopSathi',
      category: product.category,
      rating: product.rating || 4.4,
      review_count: product.review_count || 0,
      stock: typeof product.stock === 'number' ? product.stock : 0,
      returnable: product.returnable !== false,
      image_url: product.image_url || null,
    });
    added = true;
  }
  saveWishlist(list);
  return { added, wishlist: list };
}

export function removeFromWishlist(productId) {
  const list = getWishlist().filter(item => item.product_id !== productId);
  saveWishlist(list);
  return list;
}

export function getWishlistCount() {
  return getWishlist().length;
}
