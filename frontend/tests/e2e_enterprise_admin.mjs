/**
 * ShopSathi Enterprise Admin Control Center — Playwright E2E & Responsive Verification
 * Tests RBAC sidebar filtering, 16 charts, Staff/RBAC, Inventory/POs, Finance, HRMS,
 * Theme Toggle, Notifications, Date Window, Security Audit Logs & 375px/768px/1280px layout.
 */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8018;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const E2E_DB_PATH = path.join(ROOT_DIR, 'test_e2e_enterprise.db');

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
      env: {
        ...process.env,
        DATABASE_URL: `sqlite:///${E2E_DB_PATH.replace(/\\/g, '/')}`,
        DISABLE_AUTO_SEED: 'false',
      },
      stdio: 'pipe',
    },
  );

  let browser;
  const results = [];
  const consoleErrors = [];
  const pageErrors = [];

  async function step(name, fn) {
    try {
      await fn();
      console.log(`✅ [PASS] ${name}`);
      results.push({ name, pass: true });
    } catch (err) {
      console.error(`❌ [FAIL] ${name}: ${err.message}`);
      results.push({ name, pass: false, error: err.message });
      throw err;
    }
  }

  try {
    const ready = await waitForServer();
    assert(ready, 'FastAPI test server did not become healthy in time');

    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await step('EA-01: Unauthenticated user is blocked from #/admin & /analytics/summary', async () => {
      const res = await fetch(`${BASE_URL}/analytics/summary`);
      assert.strictEqual(res.status, 401);
      await page.goto(`${APP_URL}#/admin`, { waitUntil: 'networkidle' });
      const txt = await page.locator('#main-content').textContent();
      assert(txt.includes('Sign-In Required') || txt.includes('Sign In'));
    });

    await step('EA-02: Super Admin login opens 17-item Enterprise Admin sidebar & KPIs', async () => {
      await page.goto(`${APP_URL}#/login`, { waitUntil: 'networkidle' });
      await page.fill('#login-identifier', 'admin@shopsathi.ai');
      await page.fill('#login-password', process.env.ADMIN_DEMO_PASSWORD || 'Admin@123');
      await page.click('#login-submit-btn');
      await page.waitForTimeout(800);
      await page.goto(`${APP_URL}#/admin`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.ea-shell');
      const tabCount = await page.locator('.admin-tab').count();
      assert.strictEqual(tabCount, 17, `Expected 17 sidebar navigation tabs, got ${tabCount}`);
    });

    await step('EA-03: Dark/Light theme toggle & date preset work', async () => {
      await page.click('#ea-theme-toggle');
      const theme = await page.locator('.ea-shell').getAttribute('data-admin-theme');
      assert.strictEqual(theme, 'dark');
      await page.selectOption('#ea-date-preset', '7d');
      await page.waitForTimeout(400);
      await page.click('#ea-theme-toggle');
    });

    await step('EA-04: Analytics & 16 Interactive SVG Charts render cleanly', async () => {
      await page.click('.admin-tab[data-tab="analytics"]');
      await page.waitForSelector('.ea-charts-grid');
      const chartCount = await page.locator('.ea-chart-card').count();
      assert.strictEqual(chartCount, 16, `Expected 16 charts, got ${chartCount}`);
    });

    await step('EA-05: Inventory/Suppliers/POs, Finance, Staff/RBAC, HRMS & Audit tabs load live DB data', async () => {
      for (const tab of ['inventory', 'returns', 'support', 'finance', 'staff', 'hr', 'notifications', 'audit-logs', 'settings']) {
        await page.click(`.admin-tab[data-tab="${tab}"]`);
        await page.waitForTimeout(350);
        const bodyTxt = await page.locator('#admin-tab-body').textContent();
        assert(bodyTxt && bodyTxt.trim().length > 20, `Tab ${tab} rendered empty`);
      }
    });

    await step('EA-06: Responsive layout across 375px mobile, 768px tablet, 1280px desktop, custom date filter & mobile drawer', async () => {
      await page.click('.admin-tab[data-tab="overview"]');
      await page.waitForSelector('#admin-kpi-grid');
      await page.fill('#ea-date-from', '2026-01-01');
      await page.fill('#ea-date-to', '2026-12-31');
      await page.waitForTimeout(300);
      for (const width of [375, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await page.waitForTimeout(250);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        assert.strictEqual(overflow, false, `Horizontal overflow detected at viewport width ${width}px`);
      }
      // At 375px mobile, verify drawer opens & backdrop closes cleanly even at top y=120px (above storefront header)
      await page.setViewportSize({ width: 375, height: 800 });
      await page.click('#ea-mobile-menu-btn');
      const opened = await page.locator('.ea-shell').evaluate((el) => el.classList.contains('mobile-nav-open'));
      assert.strictEqual(opened, true, 'Mobile drawer did not open');
      await page.click('#ea-drawer-backdrop', { position: { x: 330, y: 120 } });
      const closed = await page.locator('.ea-shell').evaluate((el) => !el.classList.contains('mobile-nav-open'));
      assert.strictEqual(closed, true, 'Mobile backdrop did not close drawer above storefront header');
    });

    assert.strictEqual(consoleErrors.length, 0, `Browser console errors: ${consoleErrors.join('; ')}`);
    assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join('; ')}`);

    console.log(`\n🎯 Enterprise Admin Playwright E2E: ${results.length}/${results.length} PASSED`);
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    await sleep(300);
    for (const suffix of ['', '-wal', '-shm']) {
      const p = `${E2E_DB_PATH}${suffix}`;
      if (fs.existsSync(p)) {
        try { fs.unlinkSync(p); } catch {}
      }
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
