/**
 * Reusable Commercial Product Card Component
 */
import {
  resolveImageUrl,
  FALLBACK_PRODUCT_IMAGE,
  formatCategoryDisplay,
  addServerCartItem,
} from '../../services/api.js';
import {
  addToCart,
  getAuthToken,
  getCartItemQuantity,
  isInWishlist,
  replaceCartFromBackend,
  toggleWishlist,
} from '../../store/index.js';
import { showToast } from './Toast.js';

export function computeDiscountPercent(price, mrp) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function renderProductCard(product, options = {}) {
  const { badgeLabel = null } = options;
  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 10;
  const discount = computeDiscountPercent(product.price, product.mrp);
  const wishlisted = isInWishlist(product.product_id);
  const imgUrl = resolveImageUrl(product.image_url);
  const rating = product.rating ? Number(product.rating).toFixed(1) : '4.4';
  const reviews = product.review_count || 0;
  const safeJson = JSON.stringify(product).replace(/'/g, '&#39;');

  return `
    <article class="product-card card card-hover" data-id="${product.product_id}">
      <div class="product-image-wrap">
        <a href="#/products/${product.product_id}" class="product-image-link" aria-label="${escapeHtml(product.name)}">
          <img
            src="${imgUrl}"
            alt="${escapeHtml(product.name)}"
            class="product-img"
            onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';"
          />
        </a>
        ${discount > 0 ? `<span class="product-discount-badge">${discount}% OFF</span>` : ''}
        ${badgeLabel ? `<span class="product-promo-tag">${escapeHtml(badgeLabel)}</span>` : ''}
        <button
          type="button"
          class="wishlist-heart-btn ${wishlisted ? 'active' : ''}"
          data-wishlist-id="${product.product_id}"
          data-product='${safeJson}'
          aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
          title="${wishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="product-info">
        <div class="product-brand-row">
          <span class="product-brand">${escapeHtml(product.brand || formatCategoryDisplay(product.category))}</span>
          <span class="product-rating-pill" title="Demo catalog rating">
            <span class="star-icon">★</span> ${rating}
            ${reviews ? `<span class="review-count">(${reviews})</span>` : ''}
          </span>
        </div>

        <h3 class="product-name">
          <a href="#/products/${product.product_id}">${escapeHtml(product.name)}</a>
        </h3>

        <div class="product-price-row">
          <span class="product-price">₹${Number(product.price).toLocaleString('en-IN')}</span>
          ${product.mrp && product.mrp > product.price
            ? `<span class="product-mrp">₹${Number(product.mrp).toLocaleString('en-IN')}</span>`
            : ''}
        </div>

        <div class="product-status-row">
          <span class="stock-label ${!inStock ? 'out' : (lowStock ? 'low' : 'in')}">
            ${!inStock ? 'Out of Stock' : (lowStock ? `Only ${product.stock} left` : 'In Stock')}
          </span>
          <span class="return-pill">${product.returnable ? '7-Day Return' : 'Final Sale'}</span>
        </div>

        <div class="product-actions">
          <button
            type="button"
            class="btn btn-primary btn-sm add-to-cart-btn"
            style="width:100%;"
            ${!inStock ? 'disabled' : ''}
            data-product='${safeJson}'
          >
            ${inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  `;
}

export async function addToCartSynced(product, qty = 1) {
  const currentQty = getCartItemQuantity(product.product_id);
  if (typeof product.stock === 'number' && currentQty + qty > product.stock) {
    const remaining = Math.max(0, product.stock - currentQty);
    showToast(
      remaining > 0
        ? `Only ${remaining} more unit(s) can be added (stock: ${product.stock})`
        : `Maximum available stock (${product.stock}) already in cart`,
      'warning'
    );
    return false;
  }

  if (getAuthToken()) {
    try {
      const serverCart = await addServerCartItem(product.product_id, qty);
      replaceCartFromBackend(serverCart);
      return true;
    } catch (err) {
      showToast(err.message || 'Unable to add item to cart', 'error');
      return false;
    }
  }

  addToCart(product, qty);
  return true;
}

export function attachProductCardListeners(rootEl) {
  if (!rootEl) return;

  rootEl.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const product = JSON.parse(btn.dataset.product);
      btn.disabled = true;
      const ok = await addToCartSynced(product, 1);
      btn.disabled = product.stock <= 0;
      if (ok) {
        showToast(`${product.name} added to cart`, 'success');
      }
    });
  });

  rootEl.querySelectorAll('.wishlist-heart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const product = JSON.parse(btn.dataset.product);
      const { added } = toggleWishlist(product);
      btn.classList.toggle('active', added);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', added ? 'currentColor' : 'none');
      showToast(added ? `Saved ${product.name} to wishlist` : `Removed from wishlist`, 'info');
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
