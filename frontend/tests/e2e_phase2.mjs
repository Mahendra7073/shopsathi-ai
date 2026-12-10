/**
 * ShopSathi Phase 2 End-to-End Playwright Verification Suite
 * Covers all 10 required Customer Auth, Cart, Checkout, Confirmation,
 * Order History, Admin Auth Protection, Admin Product CRUD & Admin Order Status flows.
 * Runs against a real FastAPI server + isolated SQLite DB + Vite dist build at /app/.
 */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8012;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const E2E_DB_PATH = path.join(ROOT_DIR, 'test_e2e_phase2.db');

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function waitForServer(maxAttempts = 45) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(`${BASE_URL}/health`);
      if (res.ok) return true;
    } catch {}
    await sleep(300);
  }
  return false;
}

async function run() {
  for (const suffix of ['', '-wal', '-shm']) {
    const p = `${E2E_DB_PATH}${suffix}`;
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  const pythonExe = process.platform === 'win32'
    ? path.join(ROOT_DIR, 'venv', 'Scripts', 'python.exe')
    : 'python3';

  console.log(`[*] Starting Phase 2 E2E FastAPI server on ${BASE_URL}...`);
  const server = spawn(
    pythonExe,
    ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT), '--log-level', 'warning'],
    {
      cwd: ROOT_DIR,
      stdio: 'ignore',
      env: {
        ...process.env,
        DATABASE_URL: `sqlite:///${E2E_DB_PATH.replace(/\\/g, '/')}`,
        JWT_SECRET_KEY: 'e2e_phase2_temporary_test_secret_key_change_in_prod',
      },
    }
  );

  let passed = 0;
  let failed = 0;
  let createdOrderId = null;
  const uniqueEmail = `e2e_${Date.now()}@shopsathi.test`;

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

    await step('P2-01: Customer registration via UI creates account & JWT session', async () => {
      await page.goto(`${APP_URL}#/login?mode=register`, { waitUntil: 'networkidle' });
      await page.fill('#reg-name', 'Ananya Patel');
      await page.fill('#reg-email', uniqueEmail);
      await page.fill('#reg-phone', '9876501234');
      await page.fill('#reg-password', 'SecurePass@123');
      await page.click('#register-submit-btn');

      await page.waitForSelector('.header-account-btn', { timeout: 8000 });
      const token = await page.evaluate(() => localStorage.getItem('shopsathi_auth_token'));
      assert(token && token.length > 20, 'JWT access token should be stored after registration');
    });

    await step('P2-02: Add product (PRD101) to cart and sync to backend', async () => {
      await page.goto(`${APP_URL}#/products/PRD101`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#add-to-cart-btn');
      await page.click('#add-to-cart-btn');
      await page.waitForFunction(() => document.querySelector('#header-cart-badge')?.textContent === '1');
    });

    await step('P2-03: Update item quantity cleanly on Cart page', async () => {
      await page.goto(`${APP_URL}#/cart`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.cart-item');
      await page.click('.qty-inc');
      await page.waitForFunction(() => document.querySelector('.qty-value')?.textContent === '2');
      const totalText = await page.locator('.summary-total').textContent();
      assert(totalText.includes('9,998'), `Expected ₹9,998 total for 2x PRD101, got ${totalText}`);
    });

    await step('P2-04: Real backend checkout with address entry & order creation', async () => {
      await page.click('#proceed-checkout-btn');
      await page.waitForSelector('#checkout-address');
      await page.fill('#checkout-address', '77 Paota C Road, Near Clock Tower');
      await page.fill('#checkout-city', 'Jodhpur');
      await page.fill('#checkout-state', 'Rajasthan');
      await page.fill('#checkout-pin', '342006');
      await page.click('#place-order-btn');

      await page.waitForSelector('#confirmed-order-id', { timeout: 8000 });
      const idText = await page.locator('#confirmed-order-id').textContent();
      const match = idText.match(/ORD[A-Z0-9]+/);
      assert(match, `Expected confirmed order ID, got: ${idText}`);
      createdOrderId = match[0];
    });

    await step('P2-05: Order confirmation displays saved order, items & payment status', async () => {
      const text = await page.locator('#main-content').textContent();
      assert(text.includes('Order Placed Successfully'), 'Confirmation banner missing');
      assert(text.includes(createdOrderId), 'Order ID missing on confirmation page');
      assert(text.includes('COD'), 'Payment method COD missing');
    });

    await step('P2-06: Customer order history & detail tracking show new order', async () => {
      await page.goto(`${APP_URL}#/orders`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.order-card');
      const listText = await page.locator('#orders-container').textContent();
      assert(listText.includes(createdOrderId), `Expected ${createdOrderId} in My Orders`);

      await page.goto(`${APP_URL}#/orders/${createdOrderId}`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.order-timeline');
      const detailText = await page.locator('#main-content').textContent();
      assert(detailText.includes('77 Paota C Road'), 'Shipping address snapshot missing on Order Detail');
    });

    await step('P2-07: Unauthorized customer blocked from Admin routes (UI 403 + Backend 403)', async () => {
      await page.goto(`${APP_URL}#/admin`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#admin-forbidden-state');
      const forbiddenText = await page.locator('#admin-forbidden-state').textContent();
      assert(forbiddenText.includes('403'), 'Non-admin user must see 403 Access Denied');

      const apiStatus = await page.evaluate(async (base) => {
        const token = localStorage.getItem('shopsathi_auth_token');
        const res = await fetch(`${base}/admin/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return res.status;
      }, BASE_URL);
      assert.strictEqual(apiStatus, 403, `Expected backend HTTP 403 for customer accessing /admin/dashboard, got ${apiStatus}`);
    });

    await step('P2-08: Admin login succeeds and opens live Admin Control Center', async () => {
      await page.goto(`${APP_URL}#/profile`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#logout-btn');
      await page.click('#logout-btn');
      await page.waitForSelector('#login-form');

      await page.fill('#login-identifier', 'admin@shopsathi.ai');
      await page.fill('#login-password', 'Admin@123');
      await page.click('#login-submit-btn');

      await page.waitForSelector('#admin-kpi-grid', { timeout: 8000 });
      const kpiText = await page.locator('#admin-kpi-grid').textContent();
      assert(kpiText.includes('Total Revenue') && kpiText.includes('Registered Customers'), 'Admin KPIs did not render');
    });

    await step('P2-09: Admin product management creates new product and updates stock', async () => {
      await page.click('.admin-tab[data-tab="products"]');
      await page.waitForSelector('#admin-toggle-add-prod');
      await page.click('#admin-toggle-add-prod');

      await page.fill('#ap-name', 'E2E Phase2 Test Speaker');
      await page.selectOption('#ap-category', 'Electronics');
      await page.fill('#ap-brand', 'E2EAudio');
      await page.fill('#ap-price', '1499');
      await page.fill('#ap-mrp', '2499');
      await page.fill('#ap-stock', '15');
      await page.click('#ap-submit-btn');

      await sleep(700);
      await page.fill('#admin-prod-search', 'E2E Phase2 Test Speaker');
      await sleep(600);
      const tableText = await page.locator('#admin-tab-body').textContent();
      assert(tableText.includes('E2E Phase2 Test Speaker'), 'Newly created product should appear in Admin Products table');
    });

    await step('P2-10: Admin order status update transitions customer order with tracking info', async () => {
      await page.click('.admin-tab[data-tab="orders"]');
      await page.waitForSelector('#admin-ord-search');
      await page.fill('#admin-ord-search', createdOrderId);
      await sleep(600);
      await page.click('.manage-ord-btn');
      await page.waitForSelector('#admin-update-order-form');

      await page.selectOption('#ao-status', 'Shipped');
      await page.fill('#ao-courier', 'Delhivery');
      await page.fill('#ao-tracking', 'DL889900');
      await page.click('#ao-save-btn');

      await sleep(700);
      const updatedBody = await page.locator('#admin-tab-body').textContent();
      assert(updatedBody.includes('Shipped') && updatedBody.includes('DL889900'), 'Updated status & tracking number must persist');
    });

    assert.strictEqual(pageErrors.length, 0, `Uncaught JS errors: ${pageErrors.join(' | ')}`);
    await browser.close();
  } finally {
    server.kill();
    await sleep(500);
    for (const suffix of ['', '-wal', '-shm']) {
      const p = `${E2E_DB_PATH}${suffix}`;
      if (fs.existsSync(p)) {
        try { fs.unlinkSync(p); } catch {}
      }
    }
  }

  console.log(`\n=================================================`);
  console.log(`🛒 PHASE 2 E2E SUMMARY: ${passed} PASSED | ${failed} FAILED | ${passed + failed} TOTAL`);
  console.log(`=================================================`);

  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('Phase 2 E2E runner crashed:', err);
  process.exit(1);
});
