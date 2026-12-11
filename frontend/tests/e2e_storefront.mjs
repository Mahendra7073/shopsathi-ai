/**
 * Playwright E2E Storefront Verification & Responsive QA Suite
 * Tests real FastAPI backend + Vite production build at /app/
 */
import assert from 'node:assert';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8011;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function waitForServer(maxAttempts = 40) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(`${BASE_URL}/health`);
      if (res.ok) return true;
    } catch {}
    await sleep(300);
  }
  return false;
}

async function checkImagesAndOverflow(page, label, viewportWidth) {
  await page.waitForLoadState('networkidle');
  await sleep(350);

  const metrics = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img')).filter(img => {
      const style = window.getComputedStyle(img);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
    const broken = imgs
      .filter(img => !img.complete || img.naturalWidth === 0)
      .map(img => img.getAttribute('src'));

    const scrollWidth = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    return {
      totalVisibleImages: imgs.length,
      brokenImages: broken,
      scrollWidth,
      innerWidth,
      hasHorizontalOverflow: scrollWidth > innerWidth + 1,
    };
  });

  assert.strictEqual(
    metrics.brokenImages.length,
    0,
    `[${label} @ ${viewportWidth}px] Broken images found: ${metrics.brokenImages.join(', ')}`
  );
  assert.strictEqual(
    metrics.hasHorizontalOverflow,
    false,
    `[${label} @ ${viewportWidth}px] Horizontal overflow detected: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  );
  return metrics;
}

async function run() {
  const pythonExe = process.platform === 'win32'
    ? path.join(ROOT_DIR, 'venv', 'Scripts', 'python.exe')
    : 'python3';

  console.log(`[*] Starting FastAPI server on ${BASE_URL}...`);
  const server = spawn(
    pythonExe,
    ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT), '--log-level', 'warning'],
    { cwd: ROOT_DIR, stdio: 'ignore' }
  );

  let passed = 0;
  let failed = 0;

  async function step(name, fn) {
    try {
      await fn();
      passed++;
      console.log(`✅ [PASS] ${name}`);
    } catch (err) {
      failed++;
      console.error(`❌ [FAIL] ${name}: ${err.message}`);
    }
  }

  try {
    const ready = await waitForServer();
    assert(ready, 'FastAPI server did not become healthy in time');

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await step('E2E-01: Homepage loads 6 categories, deals, trending, best sellers & AI banner', async () => {
      await page.goto(`${APP_URL}#/`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.category-tile');
      const catCount = await page.locator('.category-tile').count();
      assert.strictEqual(catCount, 6, `Expected 6 category cards, got ${catCount}`);
      const dealsCount = await page.locator('#home-deals-grid .product-card').count();
      assert.strictEqual(dealsCount, 4);
      const trendingCount = await page.locator('#home-trending-grid .product-card').count();
      assert.strictEqual(trendingCount, 8);
      await checkImagesAndOverflow(page, 'Home', 1440);
    });

    await step('E2E-02: Category card navigates to filtered Electronics products (18 items)', async () => {
      await page.locator('.category-tile', { hasText: 'Electronics' }).first().click();
      await page.waitForSelector('#products-grid .product-card');
      const countText = await page.locator('#result-count').textContent();
      assert(countText.includes('of 18 products'), `Expected 18 Electronics products, got: ${countText}`);
      await checkImagesAndOverflow(page, 'Category-Electronics', 1440);
    });

    await step('E2E-03: Products page pagination, sorting, filtering & Clear All Filters', async () => {
      await page.goto(`${APP_URL}#/products`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#products-grid .product-card');
      const countText = await page.locator('#result-count').textContent();
      assert(countText.includes('of 100 products'), `Expected 100 products, got: ${countText}`);

      // Sort by Price Low to High
      await page.selectOption('#sort-select', 'price_asc');
      await sleep(500);
      const firstPriceText = await page.locator('#products-grid .product-price').first().textContent();
      assert(firstPriceText.includes('299'), `Expected ₹299 lowest price first, got ${firstPriceText}`);

      // Pagination -> Page 2
      await page.locator('.page-btn', { hasText: '2' }).click();
      await sleep(500);
      const p2CountText = await page.locator('#result-count').textContent();
      assert(p2CountText.includes('17–32 of 100'), `Expected page 2 range 17-32, got ${p2CountText}`);

      // Clear All Filters
      await page.locator('#clear-all-filters').click();
      await sleep(500);
      const resetText = await page.locator('#result-count').textContent();
      assert(resetText.includes('1–16 of 100'), `Expected reset to 1-16 of 100, got ${resetText}`);
    });

    await step('E2E-04: Global header search finds products cleanly', async () => {
      await page.fill('#header-search-input', 'kettle');
      await page.press('#header-search-input', 'Enter');
      await sleep(600);
      const bodyText = await page.locator('#products-grid').textContent();
      assert(bodyText.includes('Electric Kettle'), 'Should find Electric Kettle via global search');
    });

    await step('E2E-05: Product Detail PRD101 renders specs, pincode check, wishlist, cart & AI', async () => {
      await page.goto(`${APP_URL}#/products/PRD101`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.specs-table');
      const heading = await page.locator('h1').textContent();
      assert(heading.includes('AirPro Wireless Noise-Cancelling Headphones'));

      // Pincode check
      await page.fill('#pincode-input', '342001');
      await page.click('#check-pincode-btn');
      const pinText = await page.locator('#pincode-result').textContent();
      assert(pinText.includes('342001') && pinText.includes('business days'));

      // Wishlist toggle
      await page.click('#detail-wishlist-btn');
      const wishBadge = await page.locator('#header-wishlist-badge').textContent();
      assert.strictEqual(wishBadge, '1');

      // Add to cart
      await page.click('#add-to-cart-btn');
      const cartBadge = await page.locator('#header-cart-badge').textContent();
      assert.strictEqual(cartBadge, '1');

      // Ask AI opens chat panel with prefill
      await page.click('#ask-ai-btn');
      const panelOpen = await page.locator('#ai-panel.open').count();
      assert.strictEqual(panelOpen, 1);
      await page.click('#ai-panel-close');
      await checkImagesAndOverflow(page, 'ProductDetail', 1440);
    });

    await step('E2E-06: Cart & Checkout flow renders cleanly with real product image and zero JS errors', async () => {
      await page.goto(`${APP_URL}#/cart`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.cart-item');
      await checkImagesAndOverflow(page, 'Cart', 1440);

      // Login as CUST101 and open Checkout
      await page.evaluate(() => {
        localStorage.setItem('shopsathi_current_customer', JSON.stringify({
          customer_id: 'CUST101',
          name: 'Mahendra Gurjar',
          email: 'mahendra.gurjar@shopsathi.ai',
          phone: '9876543210',
          role: 'Customer / Owner Demo'
        }));
      });
      await page.goto(`${APP_URL}#/checkout`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#place-order-btn');
      const addrCount = await page.locator('#checkout-address').count();
      assert.strictEqual(addrCount, 1, 'Checkout must have exactly 1 #checkout-address input');
    });

    await step('E2E-07: Responsive check across 1280px, 768px, 375px & 320px viewports', async () => {
      const viewports = [
        { width: 1280, height: 800 },
        { width: 768, height: 1024 },
        { width: 375, height: 812 },
        { width: 320, height: 640 },
      ];
      for (const vp of viewports) {
        await page.setViewportSize(vp);
        await page.goto(`${APP_URL}#/`, { waitUntil: 'networkidle' });
        await checkImagesAndOverflow(page, 'Home', vp.width);
        await page.goto(`${APP_URL}#/products`, { waitUntil: 'networkidle' });
        await checkImagesAndOverflow(page, 'Products', vp.width);
      }
    });

    await step('E2E-08: Zero uncaught JavaScript page errors across full walkthrough', async () => {
      assert.strictEqual(pageErrors.length, 0, `Page errors detected: ${pageErrors.join(' | ')}`);
    });

    await browser.close();
  } finally {
    server.kill();
  }

  console.log(`\n=================================================`);
  console.log(`🌐 PLAYWRIGHT E2E SUMMARY: ${passed} PASSED | ${failed} FAILED | ${passed + failed} TOTAL`);
  console.log(`=================================================`);

  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('E2E runner crashed:', err);
  process.exit(1);
});
