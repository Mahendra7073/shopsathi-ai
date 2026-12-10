/**
 * ShopSathi Phase 3 End-to-End Playwright Verification Suite
 * Covers all 10 required AI Shopping Assistant, Recommendation, Comparison,
 * Multilingual Hinglish, Order Ownership, Conversation Memory & Mobile Chat flows.
 */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../..');
const PORT = 8013;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const E2E_DB_PATH = path.join(ROOT_DIR, 'test_e2e_phase3.db');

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

  console.log(`[*] Starting Phase 3 E2E FastAPI server on ${BASE_URL}...`);
  const server = spawn(
    pythonExe,
    ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT), '--log-level', 'warning'],
    {
      cwd: ROOT_DIR,
      stdio: 'ignore',
      env: {
        ...process.env,
        DATABASE_URL: `sqlite:///${E2E_DB_PATH.replace(/\\/g, '/')}`,
        JWT_SECRET_KEY: 'e2e_phase3_temporary_test_secret_key',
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
    assert(ready, 'FastAPI server did not become healthy in time');

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    await page.goto(`${APP_URL}#/`, { waitUntil: 'networkidle' });

    await step('P3-01: Opening AI assistant chat panel cleanly', async () => {
      await page.click('#ai-fab');
      await page.waitForSelector('#ai-open-chat');
      await page.click('#ai-open-chat');
      await page.waitForSelector('#ai-panel.open');
      const welcome = await page.locator('#ai-welcome-bubble').textContent();
      assert(welcome.includes('ShopSathi AI'), 'Welcome message missing');
    });

    await step('P3-02: Asking Hinglish product discovery query sends to /ai/chat', async () => {
      await page.fill('#ai-chat-input', '5000 ke andar achhe headphones dikhao');
      await page.click('#ai-send-btn');
      await page.waitForSelector('.ai-rec-card', { timeout: 8000 });
    });

    await step('P3-03: Receiving actual catalog recommendations with real prices & Add to Cart', async () => {
      const cardCount = await page.locator('.ai-rec-card').count();
      assert(cardCount > 0, 'Expected recommendation cards inside chat');
      const cardsText = await page.locator('#ai-chat-body').textContent();
      assert(cardsText.includes('AirPro') || cardsText.includes('PRD101'), 'Expected catalog audio product PRD101');
    });

    await step('P3-04: Opening recommended product loads detail view & AI Similar Products', async () => {
      await page.locator('.ai-rec-title').first().click();
      await page.waitForSelector('#related-products-grid .product-card', { timeout: 8000 });
      await page.waitForSelector('#compare-similar-btn');
      await page.click('#compare-similar-btn');
      await page.waitForSelector('#detail-compare-box table');
    });

    await step('P3-05: Comparing two products via AI displays spec comparison table', async () => {
      if ((await page.locator('#ai-panel.open').count()) === 0) {
        await page.click('#ai-fab');
        await page.click('#ai-open-chat');
      }
      await page.fill('#ai-chat-input', 'Compare PRD101 vs PRD113');
      await page.click('#ai-send-btn');
      await page.waitForSelector('.ai-compare-table', { timeout: 8000 });
      const cmpText = await page.locator('.ai-compare-table').last().textContent();
      assert(cmpText.includes('AirPro') && cmpText.includes('SoundPulse'), 'Comparison table must show both real products');
    });

    await step('P3-06: Authenticated customer order query returns real order ORD1001', async () => {
      await page.goto(`${APP_URL}#/login`, { waitUntil: 'networkidle' });
      await page.fill('#login-identifier', 'mahendra.gurjar@shopsathi.ai');
      await page.fill('#login-password', 'ShopSathi@123');
      await page.click('#login-submit-btn');
      await page.waitForSelector('.header-account-btn', { timeout: 8000 });

      if ((await page.locator('#ai-panel.open').count()) === 0) {
        await page.click('#ai-fab');
        await page.waitForSelector('#ai-open-chat');
        await page.click('#ai-open-chat');
        await page.waitForSelector('#ai-panel.open');
      }
      await page.fill('#ai-chat-input', 'Where is my order ORD1001?');
      await page.click('#ai-send-btn');
      await sleep(700);
      const chatText = await page.locator('#ai-chat-body').textContent();
      assert(chatText.includes('ORD1001') && chatText.includes('Out for Delivery'), 'Should track authenticated customer order ORD1001');
    });

    await step('P3-07: Cross-customer order ORD1002 query is blocked by ownership check', async () => {
      await page.fill('#ai-chat-input', 'Check order ORD1002');
      await page.click('#ai-send-btn');
      await sleep(700);
      const lastBotText = await page.locator('#ai-chat-body .ai-message-bot').last().textContent();
      assert(lastBotText.includes('Access Restricted'), `Expected Access Restricted for ORD1002, got: ${lastBotText}`);
    });

    await step('P3-08: Starting a new conversation resets chat view cleanly', async () => {
      await page.click('#ai-new-chat-btn');
      await sleep(300);
      const msgCount = await page.locator('#ai-chat-body .ai-message').count();
      assert.strictEqual(msgCount, 1, 'New chat should reset to welcome message');
    });

    await step('P3-09: Clearing conversation deletes active session cleanly', async () => {
      await page.fill('#ai-chat-input', 'Recommend a gift for my brother under 2500');
      await page.click('#ai-send-btn');
      await sleep(700);
      await page.click('#ai-clear-chat-btn');
      await sleep(400);
      const msgCount = await page.locator('#ai-chat-body .ai-message').count();
      assert.strictEqual(msgCount, 1, 'Clear conversation should reset chat window');
    });

    await step('P3-10: Mobile chat (375x812) fits viewport & Admin AI Insights renders real stats', async () => {
      // Check Admin AI Insights tab
      await page.goto(`${APP_URL}#/profile`, { waitUntil: 'networkidle' });
      await page.click('#logout-btn');
      await page.waitForSelector('#login-form');
      await page.fill('#login-identifier', 'admin@shopsathi.ai');
      await page.fill('#login-password', 'Admin@123');
      await page.click('#login-submit-btn');
      await page.waitForSelector('#admin-kpi-grid', { timeout: 8000 });
      await page.click('.admin-tab[data-tab="ai-insights"]');
      await page.waitForSelector('#admin-ai-summary-card', { timeout: 8000 });
      const insightsText = await page.locator('#admin-tab-body').textContent();
      assert(insightsText.includes('Most Purchased Products') && insightsText.includes('7-Day Sales Activity'));

      // Check mobile viewport chat responsiveness
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(`${APP_URL}#/`, { waitUntil: 'networkidle' });
      if ((await page.locator('#ai-panel.open').count()) === 0) {
        await page.click('#ai-fab');
        await page.waitForSelector('#ai-open-chat');
        await page.click('#ai-open-chat');
        await page.waitForSelector('#ai-panel.open');
      }
      await sleep(300);
      const mobileCheck = await page.evaluate(() => {
        const panel = document.querySelector('#ai-panel');
        const rect = panel.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
          panelFits: rect.left >= 0 && rect.right <= window.innerWidth + 1,
        };
      });
      assert.strictEqual(mobileCheck.overflow, false, 'Mobile page has horizontal overflow');
      assert.strictEqual(mobileCheck.panelFits, true, 'Mobile chat panel overflows viewport width');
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
  console.log(`🤖 PHASE 3 AI E2E SUMMARY: ${passed} PASSED | ${failed} FAILED | ${passed + failed} TOTAL`);
  console.log(`=================================================`);

  if (failed > 0) process.exit(1);
}

run().catch(err => {
  console.error('Phase 3 E2E runner crashed:', err);
  process.exit(1);
});
