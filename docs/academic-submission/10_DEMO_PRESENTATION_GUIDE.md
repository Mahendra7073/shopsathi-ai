# 10 — Live Demo & Viva Presentation Guide

Use this structured **8–10 minute walkthrough** during your college minor project evaluation and viva demonstration.

---

## 1. Opening Introduction (`1 min`)

- **Greeting & Team:** Introduce **ShopSathi AI** (*"Shopping Companion"*) built by **Mahendra Gurjar (`24UCSE4018`)** and **Kailash (`24UCSE4014`)**, Department of CSE, MBM University, Jodhpur.
- **One-Line Hook:** *"ShopSathi AI is a full-stack Indian retail marketplace combining a 100-product catalog, JWT-secured checkout & admin control center, and a database-grounded multilingual Gemini AI + Voice customer assistant."*
- **Key Architectural Integrity Note:** Point out transparently up front that **Cash on Delivery (COD)** is the real transactional payment method, **Online Payment** is an honest `DEMO MODE` simulation, and **WhatsApp / Kipps.AI** is preserved as a disabled/mocked future integration foundation.

---

## 2. Live Startup Command (Before Evaluators Arrive)

```powershell
# From the repository root directory
.\venv\Scripts\python.exe -m uvicorn app.main:app --port 8000
```
Open in Chrome/Edge:
- Storefront SPA: `http://localhost:8000/app/`
- Interactive Swagger API Docs: `http://localhost:8000/docs`

---

## 3. Step-by-Step Live Demo Script (`7 min`)

### Scene 1 — Storefront & 100-Product Discovery (`1.5 min`)
1. Open `#/` (**Home Page**): Showcase hero banner, 6 retail category cards, Deal of the Day, and Trending products.
2. Click **Electronics** (`#/products?category=Electronics`) and clear filters to view the `100`-product catalog (`PRD101`–`PRD200`).
3. Filter by **Max Price** or sort **Price: Low to High**, then type a Hinglish search like `joota` or `headphones` in the global header search bar.
4. Click **Product `PRD101`** (`#/products/PRD101`) to show specs, MRP discount, stock badge, pincode delivery estimator (demo), and **Compare / Ask AI**.

### Scene 2 — Multilingual Gemini AI Assistant & Product Comparison (`2 min`)
1. Open the floating **ShopSathi AI** drawer (`#ai-panel`).
2. Send a Hinglish budget query: **`"5000 ke andar achhe headphones dikhao"`** (`POST /ai/chat`).
   - Show that clickable cards come directly from SQLite (`PRD101`, etc.) with real prices and stock counts—never hallucinated.
   - Click **`+ Cart`** directly inside an AI recommendation card!
3. Trigger comparison (e.g., comparing two headphones) and point out `"Not specified"` where a field is absent—proving zero specification fabrication.
4. Show **New Chat** and **Clear History**, then briefly toggle the **Voice Panel** (`#ai-voice-panel`) to highlight Web Speech API support.

### Scene 3 — Customer Auth, Cart & Payment Honest Boundary (`2 min`)
1. Open `#/login`: Demonstrate registering a new customer or signing in with `CUST101` (`mahendra.gurjar@shopsathi.ai`), and show guest cart items syncing into `/cart`.
2. Open `#/checkout`:
   - Enter/select an Indian shipping address (`#/profile` manages saved addresses).
   - First click **Online Payment (`DEMO MODE`)** -> highlight the explicit disclaimer (`No real money charged`, zero card/CVV/PIN inputs) -> click **Simulate Success (Demo)** -> explain it logs strictly to `demo_payment_attempts` without marking any real order `Paid`.
   - Switch to **Cash on Delivery (COD)** and click **Place Order** -> lands on `#/order-confirmation/:id` (`Payment Pending`), verifying inventory decremented transactionally.
3. Open `#/orders` and `#/orders/ORD1001` to show the live tracking timeline, 7-day return checks (`#/returns`), and support escalation (`#/support`).

### Scene 4 — Admin Control Center & Security Isolation (`1.5 min`)
1. Try visiting `#/admin` as a normal customer first -> show **RBAC blocks unauthorized access (`403`)**.
2. Sign in as Admin (`CUST102` / `admin@shopsathi.ai`) and open `#/admin`:
   - **Overview**: Real DB revenue, active products, pending orders, low-stock count.
   - **Payments & Demo Tab**: Show **Real COD Pending / Collected** cleanly separated from **Demo Online Simulation** counters, then click **Collect COD (Paid)** on the newly placed order and show it updates on the customer's Order Detail view.
   - **AI Insights Tab**: Real **Most Purchased**, **Most Viewed**, and **Category Demand** stats.
   - **WhatsApp Support Tab**: Show honest `mocked_adapter_foundation` (`KIPPS_WHATSAPP_ENABLED=false`) readiness monitor.

---

## 4. Closing with Proof of Verification (`1 min`)

Switch briefly to `/docs` (OpenAPI Swagger showing all `14` routers) and summarize verification metrics (`205 / 205` automated checks passed: `106` Pytest + `55` AI QA + `10` Smoke + `34` Playwright E2E across `1440px` to `320px`).
