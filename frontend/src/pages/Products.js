/**
 * ShopSathi Product Listing Page (100-Product Catalog, Filters, Sorting & Pagination)
 */
import { browseCatalog, formatCategoryDisplay } from '../services/api.js';
import { renderProductCard, attachProductCardListeners } from '../components/common/ProductCard.js';

let searchTimer = null;

export async function renderProducts(container) {
  const hash = window.location.hash;
  const qIndex = hash.indexOf('?');
  const urlParams = qIndex !== -1 ? new URLSearchParams(hash.slice(qIndex)) : new URLSearchParams();

  const state = {
    query: urlParams.get('query') || '',
    category: urlParams.get('category') || '',
    subcategory: urlParams.get('subcategory') || '',
    brand: urlParams.get('brand') || '',
    minPrice: urlParams.get('min_price') || '',
    maxPrice: urlParams.get('max_price') || '',
    minRating: urlParams.get('min_rating') || '',
    inStock: urlParams.get('in_stock') === 'true',
    returnable: urlParams.get('returnable') === 'true',
    sort: urlParams.get('sort') || 'relevance',
    page: parseInt(urlParams.get('page') || '1', 10) || 1,
    limit: 16,
  };

  container.innerHTML = `
    <div class="page-content">
      <div class="container">
        <div class="catalog-top-bar">
          <div>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a> <span>/</span> <span id="catalog-breadcrumb-label">All Products</span>
            </nav>
            <h1 id="catalog-heading">Explore Catalog</h1>
          </div>

          <div class="catalog-sort-bar">
            <span id="result-count" class="text-secondary text-sm">Loading...</span>
            <select id="sort-select" class="form-select sort-select" aria-label="Sort products">
              <option value="relevance">Sort: Relevance</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="discount_desc">Biggest Discount</option>
              <option value="newest">Newest Arrivals</option>
            </select>
            <button type="button" class="btn btn-outline btn-sm mobile-filter-toggle" id="mobile-filter-toggle">
              Filters
            </button>
          </div>
        </div>

        <div class="catalog-layout">
          <!-- Sidebar Filters -->
          <aside class="catalog-sidebar card" id="catalog-sidebar">
            <div class="sidebar-header">
              <h3>Filters</h3>
              <button type="button" class="btn-link-clear" id="clear-all-filters">Clear All</button>
            </div>

            <!-- Search inside catalog -->
            <div class="filter-group">
              <label class="filter-label" for="search-input">Keyword Search</label>
              <div class="search-field-sm">
                <input type="text" id="search-input" class="form-input" placeholder="Name, brand, Hindi tags..." value="${escapeAttr(state.query)}">
              </div>
            </div>

            <!-- Category -->
            <div class="filter-group">
              <label class="filter-label" for="category-filter">Category</label>
              <select id="category-filter" class="form-select">
                <option value="">All 6 Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Footwear">Footwear</option>
                <option value="Home">Home &amp; Kitchen</option>
                <option value="Beauty & Personal Care">Beauty &amp; Personal Care</option>
                <option value="Sports & Fitness">Sports &amp; Fitness</option>
              </select>
            </div>

            <!-- Subcategory -->
            <div class="filter-group">
              <label class="filter-label" for="subcategory-filter">Subcategory</label>
              <select id="subcategory-filter" class="form-select">
                <option value="">All Subcategories</option>
              </select>
            </div>

            <!-- Brand -->
            <div class="filter-group">
              <label class="filter-label" for="brand-filter">Brand</label>
              <select id="brand-filter" class="form-select">
                <option value="">All Brands</option>
              </select>
            </div>

            <!-- Price Range -->
            <div class="filter-group">
              <label class="filter-label">Price Range (₹)</label>
              <div class="price-inputs-row">
                <input type="number" id="min-price" class="form-input" placeholder="Min ₹" min="0" step="100" value="${escapeAttr(state.minPrice)}">
                <span>–</span>
                <input type="number" id="max-price" class="form-input" placeholder="Max ₹" min="0" step="100" value="${escapeAttr(state.maxPrice)}">
              </div>
              <div class="quick-budget-chips">
                <button type="button" class="budget-chip" data-max="999">Under ₹999</button>
                <button type="button" class="budget-chip" data-max="1999">Under ₹1,999</button>
                <button type="button" class="budget-chip" data-max="3999">Under ₹3,999</button>
              </div>
            </div>

            <!-- Rating -->
            <div class="filter-group">
              <label class="filter-label" for="rating-filter">Minimum Rating</label>
              <select id="rating-filter" class="form-select">
                <option value="">Any Rating</option>
                <option value="4.5">4.5★ &amp; above</option>
                <option value="4.0">4.0★ &amp; above</option>
              </select>
            </div>

            <!-- Availability & Policy -->
            <div class="filter-group filter-checks">
              <label class="checkbox-row">
                <input type="checkbox" id="instock-filter" ${state.inStock ? 'checked' : ''}>
                <span>In Stock Only</span>
              </label>
              <label class="checkbox-row">
                <input type="checkbox" id="returnable-filter" ${state.returnable ? 'checked' : ''}>
                <span>7-Day Returnable Only</span>
              </label>
            </div>
          </aside>

          <!-- Main Grid & Pagination -->
          <div class="catalog-main">
            <div class="active-filters-bar" id="active-filters-bar" style="display:none;"></div>

            <div id="products-grid" class="products-grid">
              ${renderSkeletons(8)}
            </div>

            <div id="catalog-pagination" class="pagination-bar"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const searchInput = container.querySelector('#search-input');
  const categoryFilter = container.querySelector('#category-filter');
  const subcategoryFilter = container.querySelector('#subcategory-filter');
  const brandFilter = container.querySelector('#brand-filter');
  const minPriceInput = container.querySelector('#min-price');
  const maxPriceInput = container.querySelector('#max-price');
  const ratingFilter = container.querySelector('#rating-filter');
  const inStockCheck = container.querySelector('#instock-filter');
  const returnableCheck = container.querySelector('#returnable-filter');
  const sortSelect = container.querySelector('#sort-select');
  const grid = container.querySelector('#products-grid');
  const resultCount = container.querySelector('#result-count');
  const activeBar = container.querySelector('#active-filters-bar');
  const paginationEl = container.querySelector('#catalog-pagination');
  const sidebar = container.querySelector('#catalog-sidebar');

  // Set initial UI values
  categoryFilter.value = state.category;
  sortSelect.value = state.sort;
  ratingFilter.value = state.minRating;

  function renderActiveChips() {
    const chips = [];
    if (state.query) chips.push({ key: 'query', label: `Search: "${state.query}"` });
    if (state.category) chips.push({ key: 'category', label: formatCategoryDisplay(state.category) });
    if (state.subcategory) chips.push({ key: 'subcategory', label: state.subcategory });
    if (state.brand) chips.push({ key: 'brand', label: `Brand: ${state.brand}` });
    if (state.minPrice) chips.push({ key: 'minPrice', label: `Min ₹${state.minPrice}` });
    if (state.maxPrice) chips.push({ key: 'maxPrice', label: `Max ₹${state.maxPrice}` });
    if (state.minRating) chips.push({ key: 'minRating', label: `${state.minRating}★+` });
    if (state.inStock) chips.push({ key: 'inStock', label: 'In Stock' });
    if (state.returnable) chips.push({ key: 'returnable', label: '7-Day Returnable' });

    if (chips.length === 0) {
      activeBar.style.display = 'none';
      activeBar.innerHTML = '';
      return;
    }

    activeBar.style.display = 'flex';
    activeBar.innerHTML = `
      ${chips.map(c => `
        <button type="button" class="filter-chip" data-clear-key="${c.key}">
          <span>${escapeHtml(c.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `).join('')}
      <button type="button" class="btn-link-clear" id="inline-clear-filters">Clear All Filters</button>
    `;

    activeBar.querySelectorAll('.filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.clearKey;
        if (key === 'query') { state.query = ''; searchInput.value = ''; }
        if (key === 'category') { state.category = ''; state.subcategory = ''; categoryFilter.value = ''; }
        if (key === 'subcategory') { state.subcategory = ''; subcategoryFilter.value = ''; }
        if (key === 'brand') { state.brand = ''; brandFilter.value = ''; }
        if (key === 'minPrice') { state.minPrice = ''; minPriceInput.value = ''; }
        if (key === 'maxPrice') { state.maxPrice = ''; maxPriceInput.value = ''; }
        if (key === 'minRating') { state.minRating = ''; ratingFilter.value = ''; }
        if (key === 'inStock') { state.inStock = false; inStockCheck.checked = false; }
        if (key === 'returnable') { state.returnable = false; returnableCheck.checked = false; }
        state.page = 1;
        loadCatalog();
      });
    });

    activeBar.querySelector('#inline-clear-filters')?.addEventListener('click', clearAllFilters);
  }

  function populateFacetDropdowns(subcats = [], brands = []) {
    const currentSub = state.subcategory;
    subcategoryFilter.innerHTML = `<option value="">All Subcategories</option>` +
      subcats.map(s => `<option value="${escapeAttr(s)}" ${s === currentSub ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('');

    const currentBrand = state.brand;
    brandFilter.innerHTML = `<option value="">All Brands</option>` +
      brands.map(b => `<option value="${escapeAttr(b)}" ${b === currentBrand ? 'selected' : ''}>${escapeHtml(b)}</option>`).join('');
  }

  function renderPagination(totalPages, currentPage) {
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      return;
    }

    let pagesHtml = '';
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
        pagesHtml += `<button type="button" class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'} page-btn" data-page="${i}">${i}</button>`;
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        pagesHtml += `<span class="text-secondary" style="padding:0 4px;">...</span>`;
      }
    }

    paginationEl.innerHTML = `
      <button type="button" class="btn btn-sm btn-outline" id="pg-prev" ${currentPage === 1 ? 'disabled' : ''}>&larr; Prev</button>
      ${pagesHtml}
      <button type="button" class="btn btn-sm btn-outline" id="pg-next" ${currentPage === totalPages ? 'disabled' : ''}>Next &rarr;</button>
    `;

    paginationEl.querySelector('#pg-prev')?.addEventListener('click', () => {
      if (state.page > 1) {
        state.page -= 1;
        loadCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    paginationEl.querySelector('#pg-next')?.addEventListener('click', () => {
      if (state.page < totalPages) {
        state.page += 1;
        loadCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    paginationEl.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.page = parseInt(btn.dataset.page, 10);
        loadCatalog();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  async function loadCatalog() {
    grid.innerHTML = renderSkeletons(8);
    renderActiveChips();

    const heading = container.querySelector('#catalog-heading');
    const crumb = container.querySelector('#catalog-breadcrumb-label');
    if (state.category) {
      const displayCat = formatCategoryDisplay(state.category);
      if (heading) heading.textContent = displayCat;
      if (crumb) crumb.textContent = displayCat;
    } else if (state.query) {
      if (heading) heading.textContent = `Results for "${state.query}"`;
      if (crumb) crumb.textContent = 'Search';
    } else {
      if (heading) heading.textContent = 'All Products';
      if (crumb) crumb.textContent = 'All Products';
    }

    try {
      const data = await browseCatalog({
        query: state.query,
        category: state.category,
        subcategory: state.subcategory,
        brand: state.brand,
        minPrice: state.minPrice,
        maxPrice: state.maxPrice,
        minRating: state.minRating,
        inStock: state.inStock,
        returnable: state.returnable,
        sort: state.sort,
        page: state.page,
        limit: state.limit,
      });

      populateFacetDropdowns(data.subcategories, data.brands);

      if (!data.items || data.items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>Try clearing one or more filters or search with a broader keyword.</p>
            <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="empty-clear-btn">Clear All Filters</button>
          </div>`;
        grid.querySelector('#empty-clear-btn')?.addEventListener('click', clearAllFilters);
        resultCount.textContent = '0 products';
        paginationEl.innerHTML = '';
        return;
      }

      const startIdx = (data.page - 1) * data.limit + 1;
      const endIdx = Math.min(data.page * data.limit, data.total);
      resultCount.textContent = `Showing ${startIdx}–${endIdx} of ${data.total} products`;

      grid.innerHTML = data.items.map(p => renderProductCard(p)).join('');
      attachProductCardListeners(grid);
      renderPagination(data.total_pages, data.page);
    } catch (err) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">⚠️</div>
          <h3>Failed to load catalog</h3>
          <p>${escapeHtml(err.message)}</p>
          <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="retry-btn">Try Again</button>
        </div>`;
      grid.querySelector('#retry-btn')?.addEventListener('click', loadCatalog);
    }
  }

  function clearAllFilters() {
    state.query = '';
    state.category = '';
    state.subcategory = '';
    state.brand = '';
    state.minPrice = '';
    state.maxPrice = '';
    state.minRating = '';
    state.inStock = false;
    state.returnable = false;
    state.sort = 'relevance';
    state.page = 1;

    searchInput.value = '';
    categoryFilter.value = '';
    subcategoryFilter.value = '';
    brandFilter.value = '';
    minPriceInput.value = '';
    maxPriceInput.value = '';
    ratingFilter.value = '';
    inStockCheck.checked = false;
    returnableCheck.checked = false;
    sortSelect.value = 'relevance';

    loadCatalog();
  }

  function debounceReload() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.page = 1;
      loadCatalog();
    }, 300);
  }

  // Bind filter inputs
  searchInput.addEventListener('input', () => {
    state.query = searchInput.value.trim();
    debounceReload();
  });
  categoryFilter.addEventListener('change', () => {
    state.category = categoryFilter.value;
    state.subcategory = '';
    state.brand = '';
    state.page = 1;
    loadCatalog();
  });
  subcategoryFilter.addEventListener('change', () => {
    state.subcategory = subcategoryFilter.value;
    state.page = 1;
    loadCatalog();
  });
  brandFilter.addEventListener('change', () => {
    state.brand = brandFilter.value;
    state.page = 1;
    loadCatalog();
  });
  minPriceInput.addEventListener('input', () => {
    state.minPrice = minPriceInput.value;
    debounceReload();
  });
  maxPriceInput.addEventListener('input', () => {
    state.maxPrice = maxPriceInput.value;
    debounceReload();
  });
  ratingFilter.addEventListener('change', () => {
    state.minRating = ratingFilter.value;
    state.page = 1;
    loadCatalog();
  });
  inStockCheck.addEventListener('change', () => {
    state.inStock = inStockCheck.checked;
    state.page = 1;
    loadCatalog();
  });
  returnableCheck.addEventListener('change', () => {
    state.returnable = returnableCheck.checked;
    state.page = 1;
    loadCatalog();
  });
  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    state.page = 1;
    loadCatalog();
  });

  container.querySelectorAll('.budget-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.maxPrice = btn.dataset.max;
      maxPriceInput.value = btn.dataset.max;
      state.page = 1;
      loadCatalog();
    });
  });

  container.querySelector('#clear-all-filters')?.addEventListener('click', clearAllFilters);
  container.querySelector('#mobile-filter-toggle')?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
  });

  await loadCatalog();
}

function renderSkeletons(count) {
  return Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:190px;margin-bottom:14px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:80%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:10px;"></div>
    </div>`).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  if (!str) return '';
  return String(str).replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
