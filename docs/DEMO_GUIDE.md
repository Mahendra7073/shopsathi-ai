# ShopSathi AI — Live Project Demonstration Guide (10–15 Minutes)

> Designed for B.Tech CSE Minor Project evaluation, external examiner demo, and hackathon presentation.
> All credentials referenced below are **DEMO ONLY** evaluation accounts ([`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](DEMO_EMPLOYEE_ACCOUNTS.md)).

---

## Pre-Demo Checklist (2 Minutes Before Demo)

1. Open local or production app:
   - Local: `.\venv\Scripts\python.exe -m uvicorn app.main:app --port 8000` -> `http://127.0.0.1:8000/app/`
   - Live Production: `https://shopsathi-ai.onrender.com/app/` (open `/health` 30 seconds prior if Render Free is waking from sleep).
2. Confirm `/ai/status` shows `ai_enabled: true` (`gemini_configured: true` locally if `.env` key is active; otherwise deterministic fallback stays operational).
3. Keep two browser tabs/windows ready or switch accounts cleanly via Logout.

---

## Step-by-Step 12-Minute Demo Script

### Part 1 — Customer E-Commerce Storefront (`4 mins`)
1. **Storefront Homepage (`#/`)**
   - Explain the 100-product Indian retail catalog (`PRD101`–`PRD200`), 6 categories, deals/best-sellers, and top global search + **AI Find**.
2. **Product Filtering & Details (`#/products` -> `#/products/PRD101`)**
   - Filter by category (e.g., `Electronics`), open `PRD101` (*AirPro Wireless Noise-Cancelling Headphones*), show stock indicator, returnability rule, specs, and wishlist toggle.
3. **AI Shopping Assistant & Voice Companion (Floating `Ask ShopSathi` Button)**
   - Send a Hinglish query: `"5000 ke andar best wireless headphones dikhao"`.
   - Point out the green **Gemini (`gemini-3.5-flash-lite`)** status pill (or deterministic fallback if running without key), grounded product cards citing real `PRD` IDs and prices, **Compare**, and **Add to Cart**.
   - Ask a follow-up customer-order question (demonstrating auth-isolated order lookup vs `ORD1002` cross-customer `403` protection).
4. **Cart, Checkout & COD vs. Demo Mode (`#/cart` -> `#/checkout` -> `#/orders`)**
   - Log in as customer (`CUST101` / `ShopSathi@123`).
   - Show synced backend cart, open `#/checkout`: highlight **Online Payment (`DEMO ONLY`)** vs **Cash on Delivery (`cod`)** (no card/CVV collection).
   - Place a COD order, open `#/orders`, demonstrate order tracking, pre-dispatch cancellation, and 7-day return eligibility (`#/returns`).

### Part 2 — Unified Employee Identity & RBAC Boundaries (`4 mins`)
5. **Restricted Employee Login (`#/login` -> `businessanalyst115` / `BusinessAnalyst@BA115`)**
   - Sign in by **username** (`businessanalyst115`) or **Employee ID** (`BA115`) — automatically redirects to `#/admin`.
   - Point out the synchronized identity in sidebar, topbar pill (`Nisha Agarwal · BA115 · @businessanalyst115`), storefront header (`Nisha (BA115)`), and banner (**9 Active Permissions · Role-Scoped Access**).
   - Show that write/admin tabs (Products CRUD, Finance Expenses, Staff & RBAC, HRMS, Settings) are completely hidden AND blocked (`403`) on the backend.
6. **Admin vs. Super Admin Comparison (`admin102` / `Admin@ADM102` -> `superadmin101` / `SuperAdmin@SA101`)**
   - Click **Logout** (revokes JWT server-side via `revoked_tokens`), sign in as `admin102` (`Neha Kapoor`, `ADM102`, **29 Active Permissions**):
     - Show `Security Posture` (`settings`) is excluded, `#ea-demo-employee-accounts` is hidden, role checkboxes are disabled, and `SA101` shows a **`Protected`** badge (cannot be deactivated by non-Super Admin).
   - Switch to `superadmin101` (`Aarav Mehta`, `SA101`, **31 Active Permissions · Full Super Admin Governance**):
     - Show full 17 tabs, **Staff & RBAC Directory** with Search/Position/Status filters, and the Super-Admin-only **DEMO EMPLOYEE ACCOUNTS** directory.

### Part 3 — Enterprise Admin Control Center & Engineering Depth (`4 mins`)
7. **16 Live SVG Charts (`Analytics & 16 Charts` tab)**
   - Switch presets (`Today`, `7d`, `30d`, `All`) and granularities (`Daily` / `Weekly` / `Monthly`) to show live SQLAlchemy-computed charts with zero fabricated numbers.
8. **COD Revenue Isolation & Audit Trail (`Payments & Demo` & `Security Audit Logs` tabs)**
   - Show real **COD Collected / Pending** totals isolated from **Demo Online Telemetry (`₹0 real revenue`)**.
   - Open `Security Audit Logs` to show immutable logging of logins/updates and mention `http://127.0.0.1:8000/docs` OpenAPI Swagger docs & `252+` automated tests.
