/**
 * ShopSathi Phase 4 Scope-Corrected E2E Verification Suite
 * Tests Cash on Delivery (COD) + Online Payment DEMO MODE isolation + Admin COD Collection.
 */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8014;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const E2E_DB_PATH = path.join(ROOT_DIR, 'test_e2e_phase4_payments.db');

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

  console.log(`[*] Starting Phase 4 COD/Demo E2E server on ${BASE_URL}...`);
  const server = spawn(
    pythonExe,
    ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT), '--log-level', 'warning'],
    {
      cwd: ROOT_DIR,
      stdio: 'ignore',
      env: {
        ...process.env,
        DATABASE_URL: `sqlite:///${E2E_DB_PATH.replace(/\\/g, '/')}`,
        JWT_SECRET_KEY: 'e2e_phase4_temporary_test_secret',
        GEMINI_API_KEY: '',
        AI_ENABLED: 'true',
      },
    }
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
    assert(ready, 'FastAPI server did not become healthy');

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.goto(`${APP_URL}#/login?mode=register`, { waitUntil: 'networkidle' });

    const custEmail = `phase4_${Date.now()}@example.com`;
    await step('P4-01: Customer registers and adds PRD101 to cart', async () => {
      await page.fill('#reg-name', 'Phase4 COD Buyer');
      await page.fill('#reg-email', custEmail);
      await page.fill('#reg-phone', '9876543111');
      await page.fill('#reg-password', 'CodPass@123');
      await page.click('#register-submit-btn');
      await page.waitForSelector('.header-account-btn', { timeout: 8000 });

      await page.goto(`${APP_URL}#/products/PRD101`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#add-to-cart-btn');
      await page.click('#add-to-cart-btn');
      await page.waitForFunction(() => document.querySelector('#header-cart-badge')?.textContent === '1');
      await page.goto(`${APP_URL}#/checkout`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#place-order-btn');
    });

    await step('P4-02: Checkout shows COD active and Online Payment DEMO MODE without card/CVV fields', async () => {
      const bodyTxt = await page.locator('#main-content').textContent();
      assert(bodyTxt.includes('Cash on Delivery (COD)'), 'COD option missing');
      assert(bodyTxt.includes('DEMO MODE'), 'DEMO MODE pill missing');
      const cardInputs = await page.locator('input[name*="cvv"], input[name*="card"], input[placeholder*="CVV"]').count();
      assert.strictEqual(cardInputs, 0, 'Unexpected card/CVV inputs found');
    });

    await step('P4-03: Demo online simulation logs isolated success/failure without placing paid order', async () => {
      await page.click('.payment-option:has(input[value="demo_online"])');
      await page.waitForSelector('#demo-payment-panel');
      await page.click('#demo-sim-fail-btn');
      await page.waitForSelector('.demo-outcome-banner.failed');

      await page.click('#demo-sim-success-btn');
      await page.waitForSelector('.demo-outcome-banner.success');
      const bannerTxt = await page.locator('#demo-outcome-box').textContent();
      assert(bannerTxt.includes('Simulated Payment Success'), 'Missing demo success banner');
      assert(bannerTxt.includes('NOT marked Paid'), 'Missing no-paid-order disclaimer');

      await page.click('#place-order-btn');
      await page.waitForSelector('#checkout-error');
      const errTxt = await page.locator('#checkout-error').textContent();
      assert(errTxt.includes('DEMO MODE'), 'Expected DEMO MODE guidance when clicking place order under demo mode');
    });

    let createdOrderId = '';
    await step('P4-04: Switch to COD and place real database order cleanly (Payment Pending)', async () => {
      await page.click('#switch-to-cod-btn');
      await page.fill('#checkout-name', 'Phase4 COD Buyer');
      await page.fill('#checkout-phone', '9876543111');
      await page.fill('#checkout-address', '15 Circuit House Road');
      await page.fill('#checkout-city', 'Jodhpur');
      await page.fill('#checkout-state', 'Rajasthan');
      await page.fill('#checkout-pin', '342001');
      await page.click('#place-order-btn');

      await page.waitForSelector('#confirmed-order-id', { timeout: 8000 });
      createdOrderId = (await page.locator('#confirmed-order-id').textContent()).replace('Order ID:', '').trim();
      const payBadge = await page.locator('#confirmed-payment-badge').textContent();
      assert(payBadge.includes('Pending'), `Expected COD Payment Pending badge, got: ${payBadge}`);
    });

    await step('P4-05: Admin Payments & Demo tab separates COD Revenue from Demo Telemetry & marks COD Collected', async () => {
      const adminRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: 'admin@shopsathi.ai',
          password: process.env.ADMIN_DEMO_PASSWORD || 'Admin@123',
        }),
      });
      const adminAuth = await adminRes.json();

      await page.evaluate((a) => {
        localStorage.setItem('shopsathi_auth_token', a.access_token);
        localStorage.setItem('shopsathi_current_customer', JSON.stringify(a.customer));
      }, adminAuth);
      await page.goto(`${APP_URL}#/admin`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.admin-tab[data-tab="payments"]');
      await page.click('.admin-tab[data-tab="payments"]');
      await page.waitForSelector('#admin-demo-telemetry-card');

      const demoCardTxt = await page.locator('#admin-demo-telemetry-card').textContent();
      assert(demoCardTxt.includes('DEMO MODE ONLY'), 'Admin demo badge missing');
      assert(demoCardTxt.includes('DEMO_SUCCESS'), 'Admin demo success attempt missing');

      const collectBtn = page.locator(`.quick-collect-cod-btn[data-oid="${createdOrderId}"]`);
      assert.strictEqual(await collectBtn.count(), 1, `Collect button missing for ${createdOrderId}`);
      await collectBtn.click();
      await sleep(700);
    });

    await step('P4-06: Customer Order Detail reflects COD Collected (Paid) after admin collection', async () => {
      const custRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: custEmail, password: 'CodPass@123' }),
      });
      const custAuth = await custRes.json();
      await page.evaluate((a) => {
        localStorage.setItem('shopsathi_auth_token', a.access_token);
        localStorage.setItem('shopsathi_current_customer', JSON.stringify(a.customer));
      }, custAuth);

      await page.goto(`${APP_URL}#/orders/${createdOrderId}`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#order-detail-payment-badge');
      const badgeTxt = await page.locator('#order-detail-payment-badge').textContent();
      assert(badgeTxt.includes('Collected'), `Expected Collected badge, got: ${badgeTxt}`);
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
  console.log(`💵 PHASE 4 COD/DEMO E2E: ${passed} PASSED | ${failed} FAILED | ${passed + failed} TOTAL`);
  console.log(`=================================================`);

  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('Phase 4 E2E runner crashed:', err);
  process.exit(1);
});
