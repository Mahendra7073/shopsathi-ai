/**
 * ShopSathi Modern Indian E-Commerce Homepage
 */
import {
  getCategories,
  browseCatalog,
  formatCategoryDisplay,
  FALLBACK_PRODUCT_IMAGE,
} from '../services/api.js';
import { renderProductCard, attachProductCardListeners } from '../components/common/ProductCard.js';
import { aiChatIcon, micIcon } from '../components/common/Logo.js';

export async function renderHome(container) {
  container.innerHTML = `
    <div class="page-content home-page">
      <!-- A. Promotional Hero Banner -->
      <section class="store-hero">
        <div class="container">
          <div class="store-hero-card">
            <div class="store-hero-copy">
              <span class="store-hero-pill">100 Curated Products • 6 Categories</span>
              <h1>Smart Shopping.<br><span class="text-cyan-accent">Better Choices.</span></h1>
              <p class="store-hero-subtitle">
                Discover quality electronics, everyday fashion, footwear, home appliances, skincare, and fitness gear — backed by an instant English, Hindi &amp; Hinglish AI shopping companion.
              </p>
              <div class="store-hero-ctas">
                <a href="#/products" class="btn btn-primary btn-lg">Shop Now</a>
                <a href="#/products?sort=discount_desc" class="btn btn-hero-ghost btn-lg" id="hero-deals-cta">Explore Deals</a>
              </div>
              <div class="store-hero-highlights">
                <span>Free Delivery ₹499+</span>
                <span>7-Day Easy Returns</span>
                <span>UPI • Cards • COD</span>
              </div>
            </div>
            <div class="store-hero-media">
              <img
                src="/static/images/hero-storefront.svg"
                alt="ShopSathi AI curated storefront showcase"
                class="store-hero-img"
                onerror="this.style.display='none';"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- B. Category Navigation (6 Categories) -->
      <section class="home-section" id="home-categories-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Shop by Category</h2>
              <p class="text-secondary text-sm">Explore 100 products across six essential departments</p>
            </div>
            <a href="#/products" class="section-view-all">View All 100 Products &rarr;</a>
          </div>
          <div class="category-cards-grid" id="home-categories-grid">
            ${Array(6).fill('<div class="skeleton" style="height:176px;border-radius:16px;"></div>').join('')}
          </div>
        </div>
      </section>

      <!-- C. Deal of the Day -->
      <section class="home-section home-section-tinted">
        <div class="container">
          <div class="section-header-row">
            <div>
              <div class="flex items-center gap-2">
                <h2>Deal of the Day</h2>
                <span class="badge badge-accent">Up to 50% OFF</span>
              </div>
              <p class="text-secondary text-sm">Top markdowns across Electronics, Fashion, Footwear &amp; Home</p>
            </div>
            <a href="#/products?sort=discount_desc" class="section-view-all">See All Deals &rarr;</a>
          </div>
          <div class="products-grid" id="home-deals-grid">
            ${renderProductSkeletons(4)}
          </div>
        </div>
      </section>

      <!-- D. Trending Products -->
      <section class="home-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Trending Products</h2>
              <p class="text-secondary text-sm">Featured storefront favorites ready to ship</p>
            </div>
            <a href="#/products" class="section-view-all">Browse Catalog &rarr;</a>
          </div>
          <div class="products-grid" id="home-trending-grid">
            ${renderProductSkeletons(8)}
          </div>
        </div>
      </section>

      <!-- E. Best Sellers (Honest Demo Merchandising) -->
      <section class="home-section home-section-tinted">
        <div class="container">
          <div class="section-header-row">
            <div>
              <div class="flex items-center gap-2">
                <h2>Best Sellers</h2>
                <span class="badge badge-neutral">Popular Demo Picks</span>
              </div>
              <p class="text-secondary text-sm">Top-rated demo catalog highlights sorted by catalog rating</p>
            </div>
            <a href="#/products?sort=rating_desc" class="section-view-all">Top Rated &rarr;</a>
          </div>
          <div class="products-grid" id="home-bestsellers-grid">
            ${renderProductSkeletons(4)}
          </div>
        </div>
      </section>

      <!-- F. Shop by Category Spotlight Tabs -->
      <section class="home-section">
        <div class="container">
          <div class="section-header-row" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h2>Explore Department Picks</h2>
              <p class="text-secondary text-sm">Quick preview from every category</p>
            </div>
            <div class="category-tabs" id="home-dept-tabs">
              <button type="button" class="dept-tab active" data-cat="Electronics">Electronics</button>
              <button type="button" class="dept-tab" data-cat="Fashion">Fashion</button>
              <button type="button" class="dept-tab" data-cat="Footwear">Footwear</button>
              <button type="button" class="dept-tab" data-cat="Home">Home &amp; Kitchen</button>
              <button type="button" class="dept-tab" data-cat="Beauty & Personal Care">Beauty</button>
              <button type="button" class="dept-tab" data-cat="Sports & Fitness">Sports</button>
            </div>
          </div>
          <div class="products-grid" id="home-dept-grid">
            ${renderProductSkeletons(4)}
          </div>
        </div>
      </section>

      <!-- G. AI Shopping Assistant Promotional Section -->
      <section class="home-section">
        <div class="container">
          <div class="ai-promo-banner">
            <div class="ai-promo-content">
              <span class="badge badge-accent" style="margin-bottom:var(--space-3);">ShopSathi AI Companion</span>
              <h2>Not sure what fits your budget? Ask ShopSathi AI.</h2>
              <p>
                Find running shoes under ₹2,000, track active orders, check 7-day return eligibility, or talk hands-free in English, Hindi, or Hinglish.
              </p>
              <div class="ai-promo-actions">
                <button type="button" class="btn btn-primary btn-lg" id="home-open-ai-chat">
                  ${aiChatIcon(18)} Chat with ShopSathi
                </button>
                <button type="button" class="btn btn-accent btn-lg" id="home-open-ai-voice">
                  ${micIcon(18)} Try Voice Assistant
                </button>
              </div>
            </div>
            <div class="ai-promo-preview">
              <div class="ai-preview-msg user">"Show me running shoes under 2000"</div>
              <div class="ai-preview-msg bot">
                <strong>ShopSathi AI:</strong> Found <strong>UltraFit Pro Running Shoes</strong> at ₹1,899 (In Stock • 7-Day Return).
              </div>
              <div class="ai-preview-msg user">"Where is my order ORD1001?"</div>
              <div class="ai-preview-msg bot">
                <strong>ShopSathi AI:</strong> Order <strong>ORD1001</strong> is Out for Delivery — arriving today by 7:00 PM.
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- H. Trust & Service Benefits -->
      <section class="home-section" style="padding-top:0;">
        <div class="container">
          <div class="trust-grid">
            <div class="trust-card card">
              <div class="trust-icon">🛡️</div>
              <h4>Secure Shopping</h4>
              <p>Protected customer isolation and verified account sessions.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">↩️</div>
              <h4>7-Day Easy Returns</h4>
              <p>Instant eligibility check and pickup on eligible items.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">💳</div>
              <h4>Multiple Payment Options</h4>
              <p>UPI, Credit/Debit Cards, and Cash on Delivery across India.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">🎧</div>
              <h4>24/7 Customer Support</h4>
              <p>Instant AI chat, voice assistance, and Tier-2 ticket escalation.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  // Wire AI promo buttons
  container.querySelector('#home-open-ai-chat')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('open-ai-panel', { detail: { mode: 'chat' } }));
  });
  container.querySelector('#home-open-ai-voice')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('open-ai-panel', { detail: { mode: 'voice' } }));
  });

  // Load homepage dynamic sections concurrently
  try {
    const [categories, dealsRes, trendingRes, bestRes, deptRes] = await Promise.all([
      getCategories(),
      browseCatalog({ sort: 'discount_desc', limit: 4, page: 1 }),
      browseCatalog({ featured: true, limit: 8, page: 1 }),
      browseCatalog({ sort: 'rating_desc', limit: 4, page: 1 }),
      browseCatalog({ category: 'Electronics', limit: 4, page: 1 }),
    ]);

    renderCategories(container.querySelector('#home-categories-grid'), categories);
    renderGrid(container.querySelector('#home-deals-grid'), dealsRes.items, 'Deal');
    renderGrid(container.querySelector('#home-trending-grid'), trendingRes.items);
    renderGrid(container.querySelector('#home-bestsellers-grid'), bestRes.items, 'Top Rated');
    renderGrid(container.querySelector('#home-dept-grid'), deptRes.items);
  } catch (err) {
    console.error('Failed to populate home storefront:', err);
  }

  // Department tab switching
  const deptGrid = container.querySelector('#home-dept-grid');
  container.querySelectorAll('#home-dept-tabs .dept-tab').forEach(tab => {
    tab.addEventListener('click', async () => {
      container.querySelectorAll('#home-dept-tabs .dept-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      deptGrid.innerHTML = renderProductSkeletons(4);
      try {
        const res = await browseCatalog({ category: cat, limit: 4, page: 1 });
        renderGrid(deptGrid, res.items);
      } catch {
        deptGrid.innerHTML = '<p class="text-secondary">Unable to load category items right now.</p>';
      }
    });
  });
}

function renderCategories(el, categories) {
  if (!el || !categories) return;
  el.innerHTML = categories.map(cat => `
    <a href="#/products?category=${encodeURIComponent(cat.name)}" class="category-tile card card-hover">
      <div class="category-tile-img-wrap">
        <img
          src="${cat.image_url}"
          alt="${cat.display_name}"
          onerror="this.onerror=null;this.src='${FALLBACK_PRODUCT_IMAGE}';"
        />
      </div>
      <div class="category-tile-meta">
        <strong>${cat.display_name}</strong>
        <span>${cat.count} Products</span>
      </div>
    </a>
  `).join('');
}

function renderGrid(gridEl, products, badgeLabel = null) {
  if (!gridEl) return;
  if (!products || products.length === 0) {
    gridEl.innerHTML = '<p class="text-secondary">No products available in this section.</p>';
    return;
  }
  gridEl.innerHTML = products.map(p => renderProductCard(p, { badgeLabel })).join('');
  attachProductCardListeners(gridEl);
}

function renderProductSkeletons(count) {
  return Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:200px;margin-bottom:12px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:75%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:8px;"></div>
    </div>`).join('');
}
