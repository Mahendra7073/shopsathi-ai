/**
 * ShopSathi Product Detail Page
 */
import {
  getProduct,
  getRelatedProducts,
  getAiRecommendations,
  getFrequentlyBoughtTogether,
  compareProductsAi,
  recordProductView,
  resolveImageUrl,
  FALLBACK_PRODUCT_IMAGE,
  formatCategoryDisplay,
} from '../services/api.js';
import { getCartItemQuantity, isInWishlist, toggleWishlist } from '../store/index.js';
import {
  renderProductCard,
  attachProductCardListeners,
  computeDiscountPercent,
  addToCartSynced,
} from '../components/common/ProductCard.js';
import { showToast } from '../components/common/Toast.js';

export async function renderProductDetail(container, params) {
  const productId = (params.id || '').toUpperCase();
  container.innerHTML = `
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading product details...</p></div>
      </div>
    </div>`;

  try {
    const product = await getProduct(productId);
    const inStock = product.stock > 0;
    const discount = computeDiscountPercent(product.price, product.mrp);
    const wishlisted = isInWishlist(product.product_id);
    const imgUrl = resolveImageUrl(product.image_url);
    const rating = product.rating ? Number(product.rating).toFixed(1) : '4.4';
    const reviews = product.review_count || 0;

    let specs = {};
    if (product.specifications) {
      try {
        specs = JSON.parse(product.specifications);
      } catch {
        specs = {};
      }
    }

    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products?category=${encodeURIComponent(product.category)}">${formatCategoryDisplay(product.category)}</a>
            <span>/</span>
            <span>${escapeHtml(product.name)}</span>
          </nav>

          <div class="product-detail">
            <!-- Left: Gallery -->
            <div class="product-gallery-col">
              <div class="product-gallery-main card">
                ${discount > 0 ? `<span class="product-discount-badge">${discount}% OFF</span>` : ''}
                <img
                  id="detail-main-img"
                  src="${imgUrl}"
                  alt="${escapeHtml(product.name)}"
                  class="product-detail-img"
                  onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';"
                />
              </div>
              <div class="product-gallery-thumbs">
                <button type="button" class="gallery-thumb active" data-img="${imgUrl}">
                  <img src="${imgUrl}" alt="Front view" onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';">
                </button>
                <button type="button" class="gallery-thumb" data-img="${imgUrl}" data-zoom="true">
                  <img src="${imgUrl}" alt="Detail view" style="transform:scale(1.18);" onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';">
                </button>
              </div>
            </div>

            <!-- Right: Info & Actions -->
            <div class="product-detail-info">
              <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                <span class="badge badge-primary">${escapeHtml(product.brand || 'ShopSathi Select')}</span>
                <span class="badge badge-neutral">${escapeHtml(formatCategoryDisplay(product.category))}</span>
                ${product.subcategory ? `<span class="badge badge-accent">${escapeHtml(product.subcategory)}</span>` : ''}
              </div>

              <h1 style="margin-top:var(--space-3);font-size:var(--font-3xl);">${escapeHtml(product.name)}</h1>

              <div class="detail-rating-row">
                <span class="detail-rating-badge">★ ${rating}</span>
                <span class="text-secondary text-sm">${reviews} demo catalog ratings • ID: ${product.product_id}</span>
              </div>

              <div class="detail-pricing-box">
                <span class="product-detail-price">₹${Number(product.price).toLocaleString('en-IN')}</span>
                ${product.mrp && product.mrp > product.price ? `
                  <span class="detail-mrp">MRP ₹${Number(product.mrp).toLocaleString('en-IN')}</span>
                  <span class="detail-savings">Save ₹${Number(product.mrp - product.price).toLocaleString('en-IN')} (${discount}% OFF)</span>
                ` : ''}
                <p class="text-secondary" style="font-size:0.75rem;margin-top:4px;">Inclusive of all taxes • Free delivery on orders ₹499+</p>
              </div>

              <p class="product-detail-desc">${escapeHtml(product.description || 'No description available.')}</p>

              <div class="product-detail-meta">
                <div class="meta-item">
                  <span class="meta-label">Availability</span>
                  <span class="badge ${inStock ? 'badge-success' : 'badge-error'}">
                    ${inStock ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                  </span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Return Policy</span>
                  <span class="badge ${product.returnable ? 'badge-success' : 'badge-warning'}">
                    ${product.returnable ? '7-Day Easy Returns' : 'Non-Returnable (Hygiene / Final Sale)'}
                  </span>
                </div>
              </div>

              <!-- Quantity & Primary CTAs -->
              <div class="product-detail-qty">
                <label class="form-label" for="qty-input">Quantity</label>
                <div class="qty-selector">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                  <input type="number" id="qty-input" class="form-input" value="1" min="1" max="${Math.max(1, product.stock)}" style="width:72px;text-align:center;">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
                </div>
              </div>

              <div class="product-detail-actions">
                <button type="button" class="btn btn-primary btn-lg" id="add-to-cart-btn" ${!inStock ? 'disabled' : ''} style="flex:1;">
                  Add to Cart
                </button>
                <button type="button" class="btn btn-secondary btn-lg" id="buy-now-btn" ${!inStock ? 'disabled' : ''} style="flex:1;">
                  Buy Now
                </button>
                <button type="button" class="btn btn-outline btn-lg ${wishlisted ? 'active' : ''}" id="detail-wishlist-btn" title="Save to Wishlist">
                  ${wishlisted ? '♥ Saved' : '♡ Wishlist'}
                </button>
              </div>

              <!-- Honest Demo Pincode Delivery Checker -->
              <div class="pincode-checker card">
                <label class="form-label" for="pincode-input">Check Delivery Estimate (Demo Estimator)</label>
                <div class="flex gap-2" style="margin-top:var(--space-2);">
                  <input type="text" id="pincode-input" class="form-input" maxlength="6" placeholder="Enter 6-digit Indian PIN (e.g. 342001)">
                  <button type="button" class="btn btn-outline" id="check-pincode-btn">Check</button>
                </div>
                <div id="pincode-result" class="text-sm" style="margin-top:var(--space-2);"></div>
              </div>

              <button type="button" class="product-ai-help" id="ask-ai-btn">
                Ask ShopSathi AI about this product
              </button>
            </div>
          </div>

          <!-- Technical Specifications & Reviews -->
          <div class="detail-lower-grid">
            <section class="card">
              <h2 style="font-size:var(--font-xl);margin-bottom:var(--space-4);">Technical Specifications</h2>
              ${Object.keys(specs).length > 0 ? `
                <table class="specs-table">
                  <tbody>
                    ${Object.entries(specs).map(([k, v]) => `
                      <tr>
                        <th>${escapeHtml(k)}</th>
                        <td>${escapeHtml(String(v))}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              ` : '<p class="text-secondary text-sm">Standard manufacturer specifications apply.</p>'}
            </section>

            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h2 style="font-size:var(--font-xl);">Customer Reviews</h2>
                <span class="badge badge-neutral">Demo Summary</span>
              </div>
              <div class="demo-review-summary">
                <div class="review-score-big">${rating}<span>/5</span></div>
                <div>
                  <strong>Demo Catalog Rating</strong>
                  <p class="text-secondary text-sm">Based on ${reviews} seeded catalog ratings. Verified buyer review submissions will be enabled in a future phase.</p>
                </div>
              </div>
              <div class="demo-review-highlights">
                <div class="review-highlight-item">
                  <strong>Value &amp; Build Quality</strong>
                  <span class="text-secondary text-sm">Backed by ${escapeHtml(product.brand || 'ShopSathi')} quality check &amp; ${product.returnable ? '7-day return protection' : 'hygiene sealed packaging'}.</span>
                </div>
              </div>
            </section>
          </div>

          <!-- Related & AI Recommendations -->
          <section class="home-section" style="padding-bottom:0;">
            <div class="section-header-row">
              <div>
                <h2>AI Similar Products</h2>
                <p class="text-secondary text-sm">Similar in-stock items matched by category, features &amp; price tier</p>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-outline btn-sm" id="compare-similar-btn" style="display:none;">Compare with Top Match</button>
                <a href="#/products?category=${encodeURIComponent(product.category)}" class="section-view-all">View Category &rarr;</a>
              </div>
            </div>
            <div id="detail-compare-box" style="display:none;margin-bottom:var(--space-6);"></div>
            <div class="products-grid" id="related-products-grid"></div>
          </section>

          <!-- Honest Frequently Bought Together -->
          <section class="home-section" style="padding-bottom:0;" id="fbt-section">
            <div class="section-header-row">
              <div>
                <h2>Frequently Bought Together</h2>
                <p class="text-secondary text-sm" id="fbt-subtitle">Checking real co-purchase history...</p>
              </div>
            </div>
            <div class="products-grid" id="fbt-products-grid"></div>
          </section>
        </div>
      </div>`;

    // Gallery thumb clicks
    const mainImg = container.querySelector('#detail-main-img');
    container.querySelectorAll('.gallery-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.gallery-thumb').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (mainImg) {
          mainImg.style.transform = btn.dataset.zoom === 'true' ? 'scale(1.14)' : 'scale(1)';
        }
      });
    });

    // Quantity selector
    const qtyInput = container.querySelector('#qty-input');
    container.querySelector('#qty-minus')?.addEventListener('click', () => {
      const v = parseInt(qtyInput.value, 10) || 1;
      if (v > 1) qtyInput.value = String(v - 1);
    });
    container.querySelector('#qty-plus')?.addEventListener('click', () => {
      const v = parseInt(qtyInput.value, 10) || 1;
      if (v < product.stock) qtyInput.value = String(v + 1);
    });

    container.querySelector('#add-to-cart-btn')?.addEventListener('click', async () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      if (await addToCartSynced(product, qty)) {
        showToast(`${product.name} (x${qty}) added to cart`, 'success');
      }
    });

    container.querySelector('#buy-now-btn')?.addEventListener('click', async () => {
      const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
      const existingQty = getCartItemQuantity(product.product_id);
      if (existingQty === 0) {
        const ok = await addToCartSynced(product, qty);
        if (!ok) return;
      }
      window.location.hash = '/checkout';
    });

    const wishBtn = container.querySelector('#detail-wishlist-btn');
    wishBtn?.addEventListener('click', () => {
      const { added } = toggleWishlist(product);
      wishBtn.classList.toggle('active', added);
      wishBtn.textContent = added ? '♥ Saved' : '♡ Wishlist';
      showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
    });

    // Honest Demo Pincode Checker
    container.querySelector('#check-pincode-btn')?.addEventListener('click', () => {
      const pin = container.querySelector('#pincode-input').value.trim();
      const resEl = container.querySelector('#pincode-result');
      if (!/^[1-9][0-9]{5}$/.test(pin)) {
        resEl.innerHTML = '<span style="color:var(--color-error);">Please enter a valid 6-digit Indian PIN code (e.g. 342001 or 110001).</span>';
        return;
      }
      const metroPrefixes = ['11', '40', '56', '60', '50', '70', '30', '34'];
      const isExpress = metroPrefixes.includes(pin.slice(0, 2));
      resEl.innerHTML = `<span style="color:var(--color-success);font-weight:600;">✓ Estimated demo delivery to ${pin}: ${isExpress ? '2–3 business days (Express)' : '3–5 business days (Standard)'}. COD &amp; UPI available.</span>`;
    });

    // Ask AI with product context
    container.querySelector('#ask-ai-btn')?.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('open-ai-panel', {
        detail: { mode: 'chat', prefill: `${product.name}` }
      }));
    });

    // Record real product view telemetry cleanly (fire-and-forget)
    recordProductView(product.product_id).catch(() => {});

    // Load AI similar products + honest Frequently Bought Together
    let similarItems = [];
    try {
      const simRes = await getAiRecommendations({ mode: 'similar', product_id: product.product_id, limit: 4 });
      similarItems = (simRes && Array.isArray(simRes.items) && simRes.items.length > 0)
        ? simRes.items
        : await getRelatedProducts(product.product_id, 4);

      const relGrid = container.querySelector('#related-products-grid');
      if (relGrid && similarItems.length > 0) {
        relGrid.innerHTML = similarItems.map(p => renderProductCard(p)).join('');
        attachProductCardListeners(relGrid);

        const cmpBtn = container.querySelector('#compare-similar-btn');
        if (cmpBtn) {
          cmpBtn.style.display = 'inline-flex';
          cmpBtn.addEventListener('click', async () => {
            const cmpBox = container.querySelector('#detail-compare-box');
            if (!cmpBox) return;
            cmpBox.style.display = 'block';
            cmpBox.innerHTML = `<div class="card"><p class="text-secondary text-sm">Generating side-by-side comparison...</p></div>`;
            try {
              const cmp = await compareProductsAi({ productIds: [product.product_id, similarItems[0].product_id] });
              const cols = cmp.products || [];
              const specs = cmp.spec_keys || [];
              cmpBox.innerHTML = `
                <div class="card card-elevated">
                  <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
                    <h3>AI Product Comparison</h3>
                    <button type="button" class="btn btn-ghost btn-sm" id="close-detail-compare">&times;</button>
                  </div>
                  <p class="text-sm" style="margin-bottom:var(--space-4);">${escapeHtml(cmp.summary).replace(/\n/g, '<br>')}</p>
                  <div class="admin-table-wrap">
                    <table class="admin-table">
                      <thead>
                        <tr><th>Feature</th>${cols.map(c => `<th>${escapeHtml(c.name)}</th>`).join('')}</tr>
                      </thead>
                      <tbody>
                        <tr><td>Price</td>${cols.map(c => `<td><strong>₹${Number(c.price).toLocaleString('en-IN')}</strong></td>`).join('')}</tr>
                        <tr><td>MRP</td>${cols.map(c => `<td>₹${Number(c.mrp).toLocaleString('en-IN')}</td>`).join('')}</tr>
                        <tr><td>Rating</td>${cols.map(c => `<td>${c.rating != null ? `★ ${c.rating}` : 'N/A'}</td>`).join('')}</tr>
                        <tr><td>Stock</td>${cols.map(c => `<td>${c.in_stock ? `${c.stock} units` : 'Out of stock'}</td>`).join('')}</tr>
                        ${specs.map(k => `<tr><td>${escapeHtml(k)}</td>${cols.map(c => `<td>${escapeHtml(c.specifications?.[k] || 'Not specified')}</td>`).join('')}</tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>`;
              cmpBox.querySelector('#close-detail-compare')?.addEventListener('click', () => {
                cmpBox.style.display = 'none';
              });
            } catch (err) {
              cmpBox.innerHTML = `<div class="card"><p class="text-secondary text-sm">${escapeHtml(err.message || 'Comparison unavailable')}</p></div>`;
            }
          });
        }
      }
    } catch {
      // Optional section
    }

    try {
      const fbtRes = await getFrequentlyBoughtTogether(product.product_id, 4);
      const fbtSub = container.querySelector('#fbt-subtitle');
      const fbtGrid = container.querySelector('#fbt-products-grid');
      if (fbtRes && fbtRes.available && Array.isArray(fbtRes.items) && fbtRes.items.length > 0) {
        if (fbtSub) fbtSub.textContent = fbtRes.message || 'Co-ordered by verified customers';
        if (fbtGrid) {
          fbtGrid.innerHTML = fbtRes.items.map(p => renderProductCard(p)).join('');
          attachProductCardListeners(fbtGrid);
        }
      } else {
        if (fbtSub) fbtSub.textContent = fbtRes?.message || 'Unavailable — not enough multi-item order history yet.';
        if (fbtGrid) fbtGrid.style.display = 'none';
      }
    } catch {
      const fbtSec = container.querySelector('#fbt-section');
      if (fbtSec) fbtSec.style.display = 'none';
    }
  } catch (err) {
    container.innerHTML = `
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Product not found</h3>
            <p>${escapeHtml(err.message)}</p>
            <a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`;
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
