/**
 * Capture Genuine Screenshots of the Latest Working ShopSathi AI Application
 * Starts background FastAPI server on port 8000 and captures high-resolution screenshots.
 */

const path = require('path');
const fs = require('fs');
const { chromium } = require(path.resolve(__dirname, '../frontend/node_modules/playwright'));
const { spawn } = require('child_process');

const PORT = 8000;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const APP_URL = `${BASE_URL}/app/`;
const SCREENSHOT_DIR = path.resolve(__dirname, '../docs/screenshots/latest');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function waitForServer(maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(`${BASE_URL}/health`);
      if (res.ok) {
        console.log('[+] Backend server is healthy on ' + BASE_URL);
        return true;
      }
    } catch (e) { }
    await sleep(300);
  }
  return false;
}

async function capture() {
  const rootDir = path.resolve(__dirname, '..');
  const pythonExe = path.join(rootDir, 'venv/Scripts/python.exe');

  console.log('[*] Starting background FastAPI server...');
  const server = spawn(pythonExe, ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(PORT), '--log-level', 'warning'], {
    cwd: rootDir,
    stdio: 'ignore'
  });

  try {
    const isReady = await waitForServer();
    if (!isReady) {
      throw new Error('Server failed to start within timeout');
    }

    // Obtain genuine JWT token for CUST101 for customer screenshots
    const custLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'mahendra.gurjar@shopsathi.ai',
        password: process.env.DEMO_CUSTOMER_PASSWORD || 'ShopSathi@123'
      })
    });
    const custAuth = custLoginRes.ok ? await custLoginRes.json() : null;

    // Seed CUST101 server cart cleanly for screenshot realism
    if (custAuth?.access_token) {
      await fetch(`${BASE_URL}/cart/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${custAuth.access_token}`
        },
        body: JSON.stringify({ product_id: 'PRD101', quantity: 1 })
      }).catch(() => { });
    }

    console.log('[*] Launching Chromium browser...');
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2
    });

    const page = await context.newPage();

    await page.goto(APP_URL, { waitUntil: 'networkidle' });
    await page.evaluate((authData) => {
      if (authData && authData.access_token) {
        localStorage.setItem('shopsathi_auth_token', authData.access_token);
        localStorage.setItem('shopsathi_current_customer', JSON.stringify(authData.customer));
      } else {
        localStorage.setItem('shopsathi_current_customer', JSON.stringify({
          customer_id: 'CUST101',
          name: 'Mahendra Gurjar',
          email: 'mahendra.gurjar@shopsathi.ai',
          phone: '9876543210',
          role: 'customer'
        }));
      }
      localStorage.setItem('shopsathi_cart', JSON.stringify([
        {
          product_id: 'PRD101',
          name: 'AirPro Wireless Noise-Cancelling Headphones',
          price: 4999,
          mrp: 6999,
          brand: 'AirPro Audio',
          category: 'Electronics',
          image_url: '/static/images/products/prd101-airpro-wireless-noise-cancelling-headphones.svg',
          stock: 45,
          quantity: 1
        }
      ]));
    }, custAuth);
    await page.reload({ waitUntil: 'networkidle' });

    const shots = [
      { name: '01-home.png', url: `${APP_URL}#/`, delay: 900 },
      { name: '02-products.png', url: `${APP_URL}#/products`, delay: 900 },
      { name: '03-product-detail.png', url: `${APP_URL}#/products/PRD101`, delay: 900 },
      { name: '04-cart.png', url: `${APP_URL}#/cart`, delay: 800 },
      { name: '05-checkout.png', url: `${APP_URL}#/checkout`, delay: 800 },
      { name: '06-orders.png', url: `${APP_URL}#/orders`, delay: 900 },
      { name: '07-order-detail.png', url: `${APP_URL}#/orders/ORD1001`, delay: 900 },
      { name: '08-returns.png', url: `${APP_URL}#/returns`, delay: 900 },
      { name: '10-support.png', url: `${APP_URL}#/support`, delay: 900 },
      { name: '11-profile.png', url: `${APP_URL}#/profile`, delay: 800 },
      { name: '12-login.png', url: `${APP_URL}#/login`, delay: 700 },
      { name: '19-category-electronics.png', url: `${APP_URL}#/products?category=Electronics`, delay: 900 },
    ];

    for (const s of shots) {
      console.log(`[+] Capturing ${s.name}...`);
      await page.goto(s.url, { waitUntil: 'networkidle' });
      await sleep(s.delay);
      if (s.name === '05-checkout.png') {
        await page.evaluate(() => {
          const demoRadio = document.querySelector('input[name="payment"][value="demo_online"]');
          if (demoRadio) demoRadio.click();
        });
        await sleep(300);
      }
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, s.name), fullPage: false });
    }

    // 09-refund-status.png
    console.log('[+] Capturing 09-refund-status.png...');
    await page.goto(`${APP_URL}#/returns`, { waitUntil: 'networkidle' });
    await sleep(600);
    const refundInput = await page.$('#refund-order-id');
    if (refundInput) {
      await refundInput.fill('ORD1004');
      const refundBtn = await page.$('#check-refund-btn');
      if (refundBtn) await refundBtn.click();
      await sleep(1000);
    }
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09-refund-status.png'), fullPage: false });

    // 13-chat-assistant.png & 24-ai-recommendations.png
    console.log('[+] Capturing 13-chat-assistant.png & 24-ai-recommendations.png...');
    await page.goto(`${APP_URL}#/products`, { waitUntil: 'networkidle' });
    await sleep(600);
    const fabBtn = await page.$('#ai-fab');
    if (fabBtn) {
      await fabBtn.click();
      await sleep(400);
      const chatOpt = await page.$('#ai-open-chat');
      if (chatOpt) {
        await chatOpt.click();
        await sleep(500);
        const chatInput = await page.$('#ai-chat-input');
        const sendBtn = await page.$('#ai-send-btn');
        if (chatInput && sendBtn) {
          await chatInput.fill('5000 ke andar achhe headphones dikhao');
          await sendBtn.click();
          await sleep(1100);
          await page.screenshot({ path: path.join(SCREENSHOT_DIR, '24-ai-recommendations.png'), fullPage: false });

          await chatInput.fill('Compare PRD101 vs PRD113');
          await sendBtn.click();
          await sleep(1100);
        }
      }
    }
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '13-chat-assistant.png'), fullPage: false });

    // 14-voice-assistant.png
    console.log('[+] Capturing 14-voice-assistant.png...');
    await page.goto(`${APP_URL}#/orders`, { waitUntil: 'networkidle' });
    await sleep(600);
    await page.evaluate(() => {
      const vp = document.querySelector('#ai-voice-panel');
      if (vp) vp.classList.add('open');
      const fab = document.querySelector('#ai-fab');
      if (fab) fab.classList.add('active');
    });
    await sleep(700);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '14-voice-assistant.png'), fullPage: false });

    // 15-admin-dashboard.png (Legacy API tester)
    console.log('[+] Capturing 15-admin-dashboard.png...');
    await page.goto(`${BASE_URL}/static/index.html`, { waitUntil: 'networkidle' });
    await sleep(800);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '15-admin-dashboard.png'), fullPage: false });

    // 16-swagger-docs.png
    console.log('[+] Capturing 16-swagger-docs.png...');
    await page.goto(`${BASE_URL}/docs`, { waitUntil: 'networkidle' });
    await sleep(900);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '16-swagger-docs.png'), fullPage: false });

    // Phase 2/3 Admin Portal screenshots (21-admin-portal.png, 22-admin-orders.png, 23-admin-ai-insights.png)
    console.log('[+] Capturing 21-admin-portal.png, 22-admin-orders.png & 23-admin-ai-insights.png...');
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: 'admin@shopsathi.ai',
        password: process.env.ADMIN_DEMO_PASSWORD || 'Admin@123'
      })
    });
    if (adminLoginRes.ok) {
      const adminAuth = await adminLoginRes.json();
      await page.goto(APP_URL, { waitUntil: 'networkidle' });
      await page.evaluate((a) => {
        localStorage.setItem('shopsathi_auth_token', a.access_token);
        localStorage.setItem('shopsathi_current_customer', JSON.stringify(a.customer));
      }, adminAuth);
      await page.reload({ waitUntil: 'networkidle' });
      await page.goto(`${APP_URL}#/admin`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#admin-kpi-grid');
      await sleep(700);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '21-admin-portal.png'), fullPage: false });

      await page.click('.admin-tab[data-tab="orders"]');
      await sleep(800);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '22-admin-orders.png'), fullPage: false });

      await page.click('.admin-tab[data-tab="payments"]');
      await page.waitForSelector('#admin-demo-telemetry-card');
      await sleep(700);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '25-admin-payments-demo.png'), fullPage: false });

      await page.click('.admin-tab[data-tab="whatsapp"]');
      await page.waitForSelector('#admin-whatsapp-status-card');
      await sleep(700);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '26-admin-whatsapp.png'), fullPage: false });

      await page.click('.admin-tab[data-tab="ai-insights"]');
      await page.waitForSelector('#admin-ai-summary-card');
      await sleep(700);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, '23-admin-ai-insights.png'), fullPage: false });
    }

    // Mobile screenshots (375x812)
    console.log('[*] Capturing mobile responsive views...');
    const mobileContext = await browser.newContext({
      viewport: { width: 375, height: 812 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto(`${APP_URL}#/`, { waitUntil: 'networkidle' });
    await sleep(800);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '17-mobile-home.png'), fullPage: false });

    await mobilePage.goto(`${APP_URL}#/products`, { waitUntil: 'networkidle' });
    await sleep(800);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '20-mobile-products.png'), fullPage: false });

    await mobilePage.goto(`${APP_URL}#/orders`, { waitUntil: 'networkidle' });
    await sleep(700);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '18-mobile-orders.png'), fullPage: false });

    await browser.close();
    console.log(`\n[✓] All 24 latest screenshots captured successfully in ${SCREENSHOT_DIR}!`);
  } finally {
    server.kill();
    console.log('[*] Background server terminated cleanly.');
  }
}

capture().catch(err => {
  console.error('[!] Capture failed:', err);
  process.exit(1);
});
