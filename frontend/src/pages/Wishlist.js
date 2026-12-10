/**
 * ShopSathi Wishlist Page
 */
import { getWishlist, removeFromWishlist, addToCart, getCartItemQuantity } from '../store/index.js';
import { resolveImageUrl, FALLBACK_PRODUCT_IMAGE, formatCategoryDisplay } from '../services/api.js';
import { showToast } from '../components/common/Toast.js';

export async function renderWishlist(container) {
  function render() {
    const items = getWishlist();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="page-content">
          <div class="container">
            <div class="empty-state" style="min-height:60vh;">
              <div class="empty-state-icon">♡</div>
              <h3>Your wishlist is empty</h3>
              <p>Save products you like while browsing to compare prices and revisit them later.</p>
              <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Explore 100 Products</a>
            </div>
          </div>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="page-header">
            <h1>My Wishlist</h1>
            <p>${items.length} saved item${items.length !== 1 ? 's' : ''}</p>
          </div>

          <div class="products-grid">
            ${items.map(item => {
              const inStock = item.stock === undefined || item.stock > 0;
              return `
                <article class="product-card card card-hover" data-id="${item.product_id}">
                  <div class="product-image-wrap">
                    <a href="#/products/${item.product_id}" class="product-image-link">
                      <img src="${resolveImageUrl(item.image_url)}" alt="${escapeHtml(item.name)}" class="product-img" onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';">
                    </a>
                    <button type="button" class="wishlist-heart-btn active remove-wish-btn" data-id="${item.product_id}" aria-label="Remove from wishlist" title="Remove">
                      &times;
                    </button>
                  </div>
                  <div class="product-info">
                    <div class="product-brand-row">
                      <span class="product-brand">${escapeHtml(item.brand || formatCategoryDisplay(item.category))}</span>
                      <span class="product-rating-pill"><span class="star-icon">★</span> ${Number(item.rating || 4.4).toFixed(1)}</span>
                    </div>
                    <h3 class="product-name"><a href="#/products/${item.product_id}">${escapeHtml(item.name)}</a></h3>
                    <div class="product-price-row">
                      <span class="product-price">₹${Number(item.price).toLocaleString('en-IN')}</span>
                      ${item.mrp && item.mrp > item.price ? `<span class="product-mrp">₹${Number(item.mrp).toLocaleString('en-IN')}</span>` : ''}
                    </div>
                    <div class="product-actions" style="margin-top:var(--space-3);">
                      <button type="button" class="btn btn-primary btn-sm move-to-cart-btn" style="width:100%;" ${!inStock ? 'disabled' : ''} data-id="${item.product_id}">
                        ${inStock ? 'Move to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>`;

    container.querySelectorAll('.remove-wish-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromWishlist(btn.dataset.id);
        showToast('Removed from wishlist', 'info');
        render();
      });
    });

    container.querySelectorAll('.move-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = getWishlist().find(i => i.product_id === id);
        if (!item) return;
        const currentQty = getCartItemQuantity(id);
        if (typeof item.stock === 'number' && currentQty >= item.stock) {
          showToast(`Maximum stock (${item.stock}) already in cart`, 'warning');
          return;
        }
        addToCart(item, 1);
        removeFromWishlist(id);
        showToast(`${item.name} moved to cart`, 'success');
        render();
      });
    });
  }

  render();
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
