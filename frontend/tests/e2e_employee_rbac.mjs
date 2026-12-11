/**
 * ShopSathi Enterprise Employee Identity & Unified RBAC — Playwright E2E Verification
 * Verifies unified username/ID login, automatic Admin redirect, role-restricted sidebar/UI,
 * Super Admin staff search & DEMO EMPLOYEE ACCOUNTS directory, and employee storefront checkout.
 */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8019;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const E2E_DB_PATH = path.join(ROOT_DIR, 'test_e2e_employee_rbac.db');

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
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

  const server = spawn(
    pythonExe,
    ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT)],
    {
      cwd: ROOT_DIR,
      env: { ...process.env, DATABASE_URL: `sqlite:///${E2E_DB_PATH}` },
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  );

  let serverLogs = '';
  server.stdout.on('data', (d) => { serverLogs += d.toString(); });
  server.stderr.on('data', (d) => { serverLogs += d.toString(); });

  const consoleErrors = [];
  const pageErrors = [];
  let browser;
  let exitCode = 0;

  try {
    const ready = await waitForServer();
    assert(ready, `Backend server failed to start:\n${serverLogs}`);

    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1366, height: 860 } });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const step = async (name, fn) => {
      process.stdout.write(`> ${name} ... `);
      await fn();
      console.log('PASS');
    };

    // 1. Business Analyst / Auditor logs in by username and sees restricted role-based UI
    await step('EMP-01: Auditor unified login & role-restricted admin navigation', async () => {
      await page.goto(`${APP_URL}#/login`, { waitUntil: 'networkidle' });
      await page.fill('#login-identifier', 'businessanalyst115');
      await page.fill('#login-password', 'BusinessAnalyst@BA115');
      await page.click('#login-submit-btn');

      await page.waitForSelector('#ea-employee-identity-banner', { timeout: 15000 });
      const bannerText = await page.textContent('#ea-employee-identity-banner');
      assert(bannerText.includes('BA115'), `Expected BA115 in banner, got: ${bannerText}`);
      assert(bannerText.includes('@businessanalyst115'), 'Expected @businessanalyst115 in banner');
      assert(bannerText.includes('Business Analyst / Auditor'), 'Expected position label in banner');

      const visibleTabs = await page.$$eval('.ea-nav-btn', (els) => els.map((e) => e.dataset.tab));
      assert(visibleTabs.includes('analytics'), 'Auditor should see analytics');
      assert(visibleTabs.includes('audit-logs'), 'Auditor should see security audit logs');
      assert(!visibleTabs.includes('staff'), 'Auditor must NOT see Staff & RBAC management');
      assert(!visibleTabs.includes('hr'), 'Auditor must NOT see HRMS');
      assert(!visibleTabs.includes('settings'), 'Auditor must NOT see System Settings');
    });

    // 2. Super Admin logs in by Employee ID (SA101), searches staff & views DEMO EMPLOYEE ACCOUNTS
    await step('EMP-02: Super Admin login by Employee ID & Staff Directory verification', async () => {
      await page.click('#ea-logout-btn');
      await page.waitForSelector('#login-identifier', { timeout: 10000 });

      await page.fill('#login-identifier', 'SA101');
      await page.fill('#login-password', 'SuperAdmin@SA101');
      await page.click('#login-submit-btn');

      await page.waitForSelector('#ea-employee-identity-banner', { timeout: 15000 });
      await page.click('.ea-nav-btn[data-tab="staff"]');
      await page.waitForSelector('#ea-demo-employee-accounts', { timeout: 15000 });

      const demoText = await page.textContent('#ea-demo-employee-accounts');
      assert(demoText.includes('DEMO EMPLOYEE ACCOUNTS'), 'Super Admin should see DEMO EMPLOYEE ACCOUNTS header');
      assert(demoText.includes('superadmin101') && demoText.includes('businessanalyst115'), 'Demo table should include all positions');
      assert(!demoText.includes('SuperAdmin@SA101') && !demoText.includes('BusinessAnalyst@BA115'), 'Stored passwords must NEVER appear in UI');

      // Filter staff directory to ADM102
      await page.fill('#ea-staff-search', 'ADM102');
      await page.waitForTimeout(150);
      const staffBody = await page.textContent('.ea-table tbody');
      assert(staffBody.includes('@admin102'), 'Search filter should match admin102');

      // Reconcile identity even if localStorage user name was stale from another customer (e.g. Mahendra Gurjar)
      await page.evaluate(() => {
        const cur = JSON.parse(localStorage.getItem('shopsathi_current_customer') || '{}');
        cur.customer_id = 'CUST101';
        cur.name = 'Mahendra Gurjar';
        localStorage.setItem('shopsathi_current_customer', JSON.stringify(cur));
      });
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('#ea-employee-identity-banner', { timeout: 15000 });
      const syncedBanner = await page.textContent('#ea-employee-identity-banner');
      const syncedTopbar = await page.textContent('#ea-topbar-identity');
      const syncedHeader = await page.textContent('.header-account-btn');
      assert(syncedBanner.includes('Aarav Mehta') && !syncedBanner.includes('Mahendra Gurjar'), `Expected Aarav Mehta in synced banner, got: ${syncedBanner}`);
      assert(syncedTopbar.includes('Aarav Mehta') && syncedTopbar.includes('SA101'), `Expected SA101 topbar identity, got: ${syncedTopbar}`);
      assert(syncedHeader.includes('Aarav') && syncedHeader.includes('SA101'), `Expected Aarav SA101 in header, got: ${syncedHeader}`);
    });

    // 3. Logout from Super Admin and switch to Admin (admin102): verify clean switch & restricted governance
    await step('EMP-03: Switch SA101 -> ADM102 clears previous state & enforces Admin vs Super Admin UI', async () => {
      const prevToken = await page.evaluate(() => localStorage.getItem('shopsathi_auth_token'));
      await page.click('#ea-logout-btn');
      await page.waitForSelector('#login-identifier', { timeout: 10000 });

      // Previous JWT must be revoked server-side by #ea-logout-btn (checked via Node fetch)
      const revokedRes = await fetch(`${BASE_URL}/admin/rbac/me`, {
        headers: { Authorization: `Bearer ${prevToken}` },
      });
      assert.strictEqual(revokedRes.status, 401, 'Super Admin JWT should be revoked after #ea-logout-btn');

      await page.fill('#login-identifier', 'admin102');
      await page.fill('#login-password', 'Admin@ADM102');
      await page.click('#login-submit-btn');
      await page.waitForSelector('#ea-employee-identity-banner', { timeout: 15000 });

      const admBanner = await page.textContent('#ea-employee-identity-banner');
      const admTopbar = await page.textContent('#ea-topbar-identity');
      const admHeader = await page.textContent('.header-account-btn');
      assert(admBanner.includes('Neha Kapoor') && admBanner.includes('ADM102') && admBanner.includes('@admin102'), `Expected ADM102 identity, got: ${admBanner}`);
      assert(admBanner.includes('29 Active Permissions') && admBanner.includes('Role-Scoped Access'), `Expected 29 Role-Scoped perms, got: ${admBanner}`);
      assert(!admBanner.includes('Aarav Mehta') && !admBanner.includes('SA101'), 'Stale Super Admin identity remained!');
      assert(admTopbar.includes('Neha Kapoor') && admTopbar.includes('ADM102'), `Expected ADM102 topbar, got: ${admTopbar}`);
      assert(admHeader.includes('Neha') && admHeader.includes('ADM102'), `Expected Neha (ADM102) in header, got: ${admHeader}`);

      const admTabs = await page.$$eval('.ea-nav-btn', (els) => els.map((e) => e.dataset.tab));
      assert(!admTabs.includes('settings'), 'Admin must NOT see Security Posture / settings tab');

      await page.click('.ea-nav-btn[data-tab="staff"]');
      await page.waitForSelector('.ea-table tbody', { timeout: 10000 });
      const demoDirCount = await page.locator('#ea-demo-employee-accounts').count();
      assert.strictEqual(demoDirCount, 0, 'Admin must NOT see Super-Admin-only DEMO EMPLOYEE ACCOUNTS section');

      await page.fill('#ea-staff-search', 'SA101');
      await page.waitForTimeout(150);
      const saRowHtml = await page.textContent('.ea-table tbody');
      assert(saRowHtml.includes('Protected') && !saRowHtml.includes('Deactivate'), 'Admin must NOT see Deactivate button for Super Admin SA101');

      // Verify #/profile shows employee role/ID cleanly instead of Verified Customer
      await page.goto(`${APP_URL}#/profile`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#profile-display-name', { timeout: 10000 });
      const profText = await page.textContent('#main-content');
      assert(profText.includes('ADM102') && profText.includes('@admin102') && !profText.includes('Verified Customer'), `Profile should reflect ADM102 employee role, got: ${profText}`);
    });

    // 4. Employee shops on the customer storefront seamlessly
    await step('EMP-04: Employee uses customer shopping cart flow without admin exposure', async () => {
      await page.click('#logout-btn');
      await page.waitForSelector('#login-identifier', { timeout: 10000 });

      await page.fill('#login-identifier', 'salesexecutive105');
      await page.fill('#login-password', 'SalesExecutive@SE105');
      await page.click('#login-submit-btn');
      await page.waitForSelector('#ea-employee-identity-banner', { timeout: 15000 });

      await page.goto(`${APP_URL}#/products`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.product-card', { timeout: 10000 });
      const addBtn = page.locator('.product-card button:has-text("Add to Cart")').first();
      await Promise.all([
        page.waitForResponse((res) => res.url().includes('/cart') && res.request().method() === 'POST' && res.ok()),
        addBtn.click(),
      ]);

      await page.goto(`${APP_URL}#/cart`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.cart-item', { timeout: 10000 });
      const cartText = await page.textContent('#main-content');
      assert(!cartText.includes('ShopSathi Enterprise'), 'Storefront cart must remain isolated from Admin shell');
    });

    assert.strictEqual(pageErrors.length, 0, `Uncaught page errors: ${pageErrors.join(' | ')}`);
    const unexpectedErrors = consoleErrors.filter((msg) => !msg.includes('favicon'));
    assert.strictEqual(unexpectedErrors.length, 0, `Console errors: ${unexpectedErrors.join(' | ')}`);

    console.log('\n🎯 Employee Identity & Unified RBAC Playwright E2E: 4/4 PASSED');
  } catch (err) {
    exitCode = 1;
    console.error('\n❌ E2E FAILED:', err);
  } finally {
    if (browser) await browser.close();
    server.kill();
    await sleep(400);
    for (const suffix of ['', '-wal', '-shm']) {
      const p = `${E2E_DB_PATH}${suffix}`;
      try { if (fs.existsSync(p)) fs.unlinkSync(p); } catch {}
    }
    process.exit(exitCode);
  }
}

run();
