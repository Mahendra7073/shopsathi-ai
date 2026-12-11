# ShopSathi AI

> **Smart Shopping. Better Choices.**

> An AI-powered Indian e-commerce marketplace, grounded multilingual shopping assistant, and role-secured commerce platform built with FastAPI, SQLAlchemy (SQLite / Neon PostgreSQL), Vite, Vanilla JavaScript ES6, and Google Gemini.

![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110%2B-009688?style=flat-square&logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-19%20Tables-003B57?style=flat-square&logo=sqlite&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0%20ORM-D71F00?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6.x%20ES6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20GenAI-gemini--3.5--flash--lite-4285F4?style=flat-square&logo=googlegemini&logoColor=white)

**Quick Navigation:** [Overview](#1-project-overview) · [Key Features](#2-key-features) · [Screenshots](#3-application-screenshots) · [AI & Recommendations](#5-gemini-ai-assistant--product-intelligence) · [Payments & Security](#7-cod-payment-vs-demo-online-payment) · [Architecture](#9-system-architecture) · [Setup](#11-installation--local-setup) · [API & Testing](#13-api-documentation--verification-results) · [Academic Docs](#16-academic-documentation--project-wiki)

---

## 1. Project Overview

**ShopSathi AI** (*"Shopping Companion"*) unifies a modern 100-product Indian retail storefront (`PRD101`–`PRD200`) with a database-grounded **AI Shopping & Customer Support Assistant** (`English`, `Hindi`, and `Hinglish`), a browser-native **Voice Assistant**, **Cash on Delivery (COD)** checkout, and an RBAC-protected **Admin Control Center**.

Built for both real-world full-stack engineering standards and B.Tech CSE Minor Project evaluation (**MBM University, Jodhpur**), every recommendation, comparison table, price calculation, inventory deduction, and customer order lookup executes authoritatively on the FastAPI + SQLAlchemy (SQLite / Neon PostgreSQL) backend without trusting client prices or ungrounded generative output.

> **Transparency on Active vs. Simulated / Postponed Integrations**
> - **Payments:** **Cash on Delivery (`cod`)** is the sole active, functional payment method connected to real database orders and revenue. **Online Payment** operates strictly in **`DEMO MODE`** (educational UI simulation logged to an isolated table—zero real charges, zero card/CVV/PIN fields).
> - **WhatsApp / Kipps.AI:** External WhatsApp dispatch is **postponed** and preserved as an isolated, disabled adapter foundation (`KIPPS_WHATSAPP_ENABLED=false`, `mode: "mocked_adapter_foundation"`). No live WhatsApp messages are dispatched.

---

## 2. Key Features

| Domain | Implemented Capabilities |
|---|---|
| **Storefront & Catalog** | `15`-view ES6 SPA; `100` products (`PRD101`–`PRD200`) across `6` categories (`Electronics`: 18, `Fashion`: 18, `Footwear`: 16, `Home & Kitchen`: 16, `Beauty & Personal Care`: 16, `Sports & Fitness`: 16); bespoke local SVGs; multi-facet filters, sorting & pagination |
| **Customer Account & Cart** | `bcrypt` registration, `HS256` JWT login & token revocation (`/auth/logout`), saved Indian PIN address book, persistent wishlist & DB-synced cart (`POST /cart/sync`) |
| **Checkout, Orders & Returns** | Atomic COD checkout (`stock >= qty`), `idempotency_key` deduplication, 6-stage order tracking timeline, cancellation stock restoration, 7-day return policy checks, refund tracker & Tier-2 support escalation |
| **Gemini AI & Voice** | Server-side `google-genai` (`gemini-3.5-flash-lite`) with SQLite grounding, side-by-side comparison (`"Not specified"` on missing specs), isolated conversation history (`ai_conversations`), English/Hindi/Hinglish fallback & W3C Web Speech Voice UI |
| **Enterprise Admin Control Center** | Granular RBAC (`15` roles, `31` permissions) (`#/admin`), `17` role-filtered sidebar sections, Dark/Light theme, `16` SVG analytics charts, ERP inventory/suppliers/POs, CRM segmentation, returns/refunds, finance/expenses, lightweight HRMS, alerts/approvals, printable invoices & CSV exports, and immutable `SecurityAuditLog` |

---

## 3. Application Screenshots

Genuine screenshots captured from the running platform across desktop (`1280×800`) and mobile (`375×812`) viewports (see full index in [`docs/academic-submission/11_SCREENSHOT_INDEX.md`](docs/academic-submission/11_SCREENSHOT_INDEX.md)):

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/latest/01-home.png" alt="Storefront Home Page" /><br/>
      <strong>Storefront Home (<code>#/</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/latest/02-products.png" alt="100-Product Catalog" /><br/>
      <strong>100-Product Catalog &amp; Filters (<code>#/products</code>)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/latest/03-product-detail.png" alt="Product Detail Page" /><br/>
      <strong>Product Detail &amp; Specs (<code>#/products/PRD101</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/latest/05-checkout.png" alt="Checkout COD and Demo Mode" /><br/>
      <strong>COD Checkout &amp; Online Demo Mode (<code>#/checkout</code>)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/latest/24-ai-recommendations.png" alt="Gemini AI Product Recommendations" /><br/>
      <strong>DB-Grounded Hinglish AI Recommendations</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/10-super-admin-overview.png" alt="Super Admin Enterprise Control Center" /><br/>
      <strong>Super Admin Control Center (<code>SA101</code>)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/20-staff-directory.png" alt="Enterprise Staff Directory & RBAC" /><br/>
      <strong>Staff Directory &amp; 15-Role RBAC (<code>#/admin</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/04-ai-shopping-assistant.png" alt="Live Gemini AI Assistant" /><br/>
      <strong>Gemini AI Shopping Assistant (<code>gemini-3.5-flash-lite</code>)</strong>
    </td>
  </tr>
</table>

> Full visual showcase (`26` genuine screenshots across Storefront, Enterprise Admin & Employee Identities): [`docs/project-showcase/`](docs/project-showcase/) · Project Report: [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md) · Live Demo Script: [`docs/DEMO_GUIDE.md`](docs/DEMO_GUIDE.md) · Presentation Deck: [`docs/PPT_CONTENT.md`](docs/PPT_CONTENT.md) · QA Report: [`docs/FINAL_QA_REPORT.md`](docs/FINAL_QA_REPORT.md)

---

## 4. Customer Shopping Workflow

1. **Discover**: Browse hero campaigns, category cards (`Electronics`, `Fashion`, `Footwear`, `Home & Kitchen`, `Beauty & Personal Care`, `Sports & Fitness`), or search across product titles, brands, and Hindi/Hinglish `tags`.
2. **Inspect & Save**: Compare specifications, check stock availability, test the demo delivery pincode checker, save to **Wishlist**, or add stock-capped quantities to **Cart**.
3. **Authenticate & Merge Cart**: Sign in or register (`POST /auth/login` or `/auth/register`) to obtain an `HS256` JWT and automatically merge guest `localStorage` cart items into SQLite (`POST /cart/sync`).
4. **Checkout & Track**: Choose a saved address, place a real **Cash on Delivery (`cod`)** order (or explore the educational `DEMO MODE` online payment simulator), confirm inventory deduction on `#/order-confirmation/:id`, and follow fulfillment stages on `#/orders/:id`.
5. **Post-Purchase Support**: Cancel eligible pre-dispatch orders (restoring stock atomically), verify 7-day return eligibility (`#/returns`), check refund status, or escalate issues to human Tier-2 tickets (`#/support`).

---

## 5. Gemini AI Assistant & Product Intelligence

The floating Smart AI Drawer (`AiLauncher.js` ➔ `POST /ai/chat`) and Product Intelligence services connect **`google-genai` (`gemini-3.5-flash-lite`)** strictly behind server-side database grounding:

- **Natural-Language Discovery & Budgets**: Understands queries in **English**, **Hindi (Devanagari)**, and **Hinglish** (e.g., *"5000 ke andar achhe headphones dikhao"*, *"running shoes under 3000"*).
- **Zero Hallucination**: Gemini never queries SQL directly or invents SKUs, prices, discounts, or tracking numbers—all returned cards come exclusively from active SQLite `Product` rows (`stock > 0`).
- **AI Recommendation Modes (`POST /ai/recommendations`, `GET /ai/trending`, `GET /ai/frequently-bought-together/{id}`)**: Supports `query`, `similar`, `personalized`, `budget`, and `trending` modes, honestly reporting unavailable history when co-purchase rows are sparse.
- **Side-by-Side Comparison (`POST /ai/compare`)**: Compares `2`–`4` real catalog products and marks missing specification keys explicitly as `"Not specified"`.
- **Isolated Conversation Memory & Voice**: Persists sessions per user in `ai_conversations` / `ai_messages` (`403` cross-user isolation) with **New Chat**, **Clear History**, **Retry**, and W3C Web Speech Voice synthesis (`ORD1001` ➔ `O R D 1 0 0 1`) protected by a microphone mutex lock.
- **Resilient Graceful Fallback**: When `GEMINI_API_KEY` is blank, `AI_ENABLED=false`, timeout triggers (`12s`), or `429` quota limits hit, deterministic multilingual rules serve identical DB-grounded results smoothly.

---

## 6. Admin Dashboard Capabilities

Protected strictly on the backend by `require_admin` (`#/admin`):

- **Live Overview KPIs**: Real SQLite counts and totals for products, customers, pending/delivered orders, total revenue, and low-stock alerts (`stock <= 10`).
- **Product & Inventory Management**: Add new SKUs, edit prices/MRP/categories, update stock levels (`>= 0`), search/filter products, and soft-deactivate items.
- **Order Fulfillment**: Search orders by ID, customer, or tracking ID; filter by status, payment method/status, and date range; assign courier + tracking numbers; enforce strict `ALLOWED_STATUS_TRANSITIONS`.
- **COD Payment Collection vs. Demo Telemetry**: Mark active COD orders `Paid` (Collected) or `Pending` via `PATCH /admin/orders/{order_id}/payment` while keeping `demo_payment_attempts` completely excluded from revenue metrics.
- **Customer Account Controls**: Inspect customer order histories and activate/disable customer accounts.
- **AI Business Insights (`GET /admin/ai/insights`)**: Real **Most Purchased**, **Most Viewed**, **Category Demand**, 7d/30d revenue trends, and optional Gemini executive summaries.
- **WhatsApp Monitor (`GET /whatsapp/admin/overview`)**: Displays `mocked_adapter_foundation` readiness (`KIPPS_WHATSAPP_ENABLED=false`) without misreporting a live connection.

---

## 7. COD Payment vs. Demo Online Payment

| Aspect | Cash on Delivery (`cod`) | Online Payment (`DEMO MODE`) |
|---|---|---|
| **Operational Status** | **Active & Functional** | **Educational Demo Simulation Only** |
| **Checkout Endpoint** | `POST /orders/checkout` (`payment_method="cod"`) | `POST /payments/demo/simulate` |
| **Creates Real Order / Revenue?** | **Yes** (`orders` + `payments` tables) | **No** (logs solely to `demo_payment_attempts`) |
| **Inventory Deduction** | Atomic (`stock >= qty`) at checkout; restored on cancel | None |
| **Sensitive Credential Inputs** | None | None (`ConfigDict(extra="forbid")` rejects card/CVV/PIN with `422`) |
| **Gateway Verification** | Admin marks `Paid` on delivery/collection | `POST /orders/payment/verify` intentionally disabled (`400 Bad Request`) |

See [`docs/PAYMENTS_COD_DEMO.md`](docs/PAYMENTS_COD_DEMO.md).

---

## 8. Authentication, Security & Order Management

- **Password & Token Security**: Passwords hashed via `bcrypt` (`rounds=10`); login/register issue `HS256` JWT tokens tracked against `revoked_tokens` (`jti`) on `POST /auth/logout`.
- **Authorization & Isolation**: Private endpoints reject unauthenticated/guest requests (`401`) and cross-customer access (`403`). Admin endpoints verify `Customer.role == "admin"` from SQLite on every request (never trusting client headers).
- **Cart & Atomic Checkout**: `POST /orders/checkout` computes `subtotal`, `discount_savings`, `delivery_fee` (`Free >= ₹499`, else `₹49`), and `total` server-side, enforces `idempotency_key` deduplication, snapshots delivery addresses into JSON, and rolls back automatically on insufficient stock.
- **Secret Hygiene & Rate Limiting**: Sliding-window rate limiters (`30 req/min` default) guard `/ai/chat` and `/whatsapp/webhook`; `.env` and `*.db` files are ignored by `.gitignore`; XSS escaping is centralized in `frontend/src/utils/html.js`.

See [`SECURITY.md`](SECURITY.md) for security design and vulnerability reporting.

---

## 9. System Architecture

```mermaid
flowchart TB
    subgraph Client ["Presentation Tier (Vite + Vanilla ES6 SPA — 15 Routes)"]
        UI["Storefront, Cart, Checkout & Admin Views"]
        AIUI["Floating AI Chat Drawer & W3C Voice Modal"]
        Store["Reactive Store + utils/html.js"]
    end

    subgraph Server ["Application & AI Tier (FastAPI — 14 Modular Routers)"]
        MW["CORS + Security Headers + X-Process-Time + Global Exception Handler"]
        Auth["bcrypt + HS256 JWT + RevokedToken + 15-Role/31-Perm RBAC + Rate Limit"]
        Biz["Orders (Atomic Stock / Idempotency) | COD & Demo Mode | ERP, HRMS & CRM"]
        AI["gemini_service.py (google-genai: gemini-3.5-flash-lite) + Fallback Engine"]
        WA["kipps_service.py (Postponed / Disabled Mocked Adapter Foundation)"]
    end

    subgraph Storage ["Persistence Tier (Dual SQLite Dev / Neon PostgreSQL Prod — 34 Tables)"]
        DB[("SQLAlchemy 2.0 ORM + psycopg\nSQLite Default (WAL) | Neon PostgreSQL (SSL Pool)")]
        SVG["Local SVG Assets (100 Product SVGs + 6 Category SVGs)"]
    end

    UI --> Store --> MW
    AIUI --> MW
    MW --> Auth --> Biz
    Biz --> AI
    Biz --> WA
    Biz --> DB
    UI --> SVG
```

---

## 10. Database Overview

**ShopSathi AI** supports **dual database persistence** via **SQLAlchemy 2.0 ORM**:
- **Local Development Default**: **SQLite (`shopsathi.db`)** when `DATABASE_URL` is unset, configured automatically with `PRAGMA journal_mode=WAL;`, `PRAGMA synchronous=NORMAL;`, `PRAGMA foreign_keys=ON;`, and `PRAGMA busy_timeout=5000;`.
- **Zero-Cost Cloud Hosting**: **Neon Free Managed PostgreSQL** (`postgresql+psycopg://...`) with URL normalization (`postgres://` ➔ `postgresql+psycopg://`), `sslmode=require`, and cold-wake-up connection pooling (`pool_pre_ping=True`, `pool_size=5`, `pool_recycle=300`).
- **Safe Non-Destructive Startup**: Dialect-agnostic `inspect()` migrations (`_ensure_column_migrations()`) preserve existing customer, product, and order records across restarts (`DISABLE_AUTO_SEED` supported). See [`docs/NEON_POSTGRES_SETUP.md`](docs/NEON_POSTGRES_SETUP.md).

- **Catalog & Views (`2`)**: `products`, `product_views`
- **Identity & Auth (`3`)**: `customers`, `addresses`, `revoked_tokens`
- **Commerce & Payments (`5`)**: `cart_items`, `orders`, `order_items`, `payments`, `demo_payment_attempts`
- **Support & Auditing (`4`)**: `returns`, `refunds`, `support_tickets`, `audit_logs`
- **AI Memory (`2`)**: `ai_conversations`, `ai_messages`
- **WhatsApp Foundation (`3`)**: `whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`

Complete schema tables and Mermaid ER diagram: [`docs/DATABASE.md`](docs/DATABASE.md) and [`docs/academic-submission/04_DATABASE_DESIGN.md`](docs/academic-submission/04_DATABASE_DESIGN.md).

---

## 11. Installation & Local Setup

### Prerequisites
- **Python**: `3.11` or `3.12`
- **Node.js**: `v18+` or `v20+`
- **Git**

### Step 1 — Clone & Create Virtual Environment
```bash
git clone https://github.com/Mahendra7073/shopsathi-ai.git
cd shopsathi-ai
git checkout phase4-payments-whatsapp

python -m venv venv
# Windows PowerShell: .\venv\Scripts\Activate.ps1
# macOS / Linux:      source venv/bin/activate

pip install -r requirements.txt
```

### Step 2 — Environment Configuration (`.env`)
Copy `.env.example` to `.env` in the repository root (`.env` and `*.db` are git-ignored):
```bash
cp .env.example .env
```

Key settings in [`.env.example`](.env.example):
- `DATABASE_URL`: Defaults to local SQLite (`sqlite:///./shopsathi.db`); set to your private Neon PostgreSQL pooled URI (`?sslmode=require`) for cloud deployments.
- `JWT_SECRET_KEY`: Generate a strong secret for non-dev environments (`python -c "import secrets; print(secrets.token_urlsafe(48))"`).
- `GEMINI_API_KEY`: Optional Google AI Studio key (never commit to Git; leave blank to run with deterministic DB-grounded fallback).
- `GEMINI_MODEL`: `gemini-3.5-flash-lite` (`AI_ENABLED=true`, `AI_TIMEOUT_SECONDS=12`, `AI_RATE_LIMIT_PER_MINUTE=30`).
- `KIPPS_WHATSAPP_ENABLED`: `false` (postponed mocked WhatsApp foundation).

### Step 3 — Build Frontend & Start Backend Locally
```bash
cd frontend
npm install
npm run build
cd ..

python -m uvicorn app.main:app --reload --port 8000
```
On startup, `seed_db()` initializes a fresh database with `100` products (`PRD101`–`PRD200`), `5` demo profiles, saved addresses, `52` orders, and `52` matching COD `Payment` records (while preserving already-populated databases without overwriting data).

- **Storefront SPA**: http://localhost:8000/app/
- **Admin Control Center**: http://localhost:8000/app/#/admin
- **Swagger OpenAPI UI**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health
- *(Optional frontend HMR dev server)*: `cd frontend && npm run dev` (http://localhost:5173)

### Render Free + Neon PostgreSQL Deployment
For zero-cost cloud hosting using **Render Free Web Service** + **Neon Free PostgreSQL**, see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), [`docs/NEON_POSTGRES_SETUP.md`](docs/NEON_POSTGRES_SETUP.md), and [`render.yaml`](render.yaml). Set `ENVIRONMENT=production`, a strong `JWT_SECRET_KEY` (`>= 32` chars), `DATABASE_URL` (Neon pooled URI with `?sslmode=require`), `ALLOWED_ORIGINS`, and `KIPPS_WHATSAPP_ENABLED=false` in the Render Dashboard.

---

## 12. Demo Evaluation & Employee Accounts (DEMO ONLY)

> Seeded strictly for local/academic evaluation (`DEMO_CUSTOMER_PASSWORD` / `ADMIN_DEMO_PASSWORD` in [`.env.example`](.env.example), plus the 15 predefined **DEMO EMPLOYEE ACCOUNTS** in [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](docs/DEMO_EMPLOYEE_ACCOUNTS.md)). **Passwords are bcrypt-hashed in DB and never returned by APIs.**

| Account Type | Login Identifier (`username` / `ID` / `email`) | Default Demo Password | Access Scope | Purpose |
|---|---|---|---|---|
| **Customer** | `CUST101` / `mahendra.gurjar@shopsathi.ai` | `ShopSathi@123` | `customer` | Primary shopper (`ORD1001`, address `ADDR101`) |
| **Legacy Super Admin** | `CUST102` / `admin@shopsathi.ai` | `Admin@123` (`ADMIN_DEMO_PASSWORD`) | `Super Admin` | Preserved bootstrap Super Admin (`EMP001`) |
| **Customer** | `CUST103` / `hr@shopsathi.ai` | `ShopSathi@123` | `customer` | Eligible return (`ORD1003`) & ticket verification |
| **Enterprise Employees (`15`)** | `superadmin101` (`SA101`), `admin102` (`ADM102`), ..., `businessanalyst115` (`BA115`) | See [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](docs/DEMO_EMPLOYEE_ACCOUNTS.md) | `15` RBAC Roles | Unified login for `#/admin` (role-restricted) & storefront shopping |
| **Guest Session** | `CUST105` (Browse as Guest) | — | `guest` | Catalog browsing only (`401` on protected routes) |

---

## 13. API Documentation & Verification Results

- **Interactive Swagger UI**: `/docs` (OpenAPI 3.0) & `/redoc` across all **`16` FastAPI routers** (`health`, `auth`, `products`, `cart`, `orders`, `payments`, `customers`, `returns`, `refunds`, `support`, `ai`, `whatsapp`, `admin`, `admin_rbac`, `admin_enterprise`, `analytics`), mirrored under `/api/*`.
- **Written Endpoint Reference**: [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md)

### Verified Automated Test Suites (`247 / 247` Checks Across Backend, QA & E2E)

| Suite | Command | Verified Result | Notes |
|---|---|---|---|
| **Backend Pytest Suite** | `python -m pytest tests/ -v` | **138 / 138 passed** | Covers Catalog, Auth/JWT, 15 Employee Identities & RBAC (`8`), Checkout/Payments (`4`), Enterprise Admin (`5`), PostgreSQL (`5`), Prod Storage (`5`), AI (`9`), Security & Analytics (`6`), WhatsApp & Support |
| **Frontend AI & Voice QA** | `cd frontend && npm test` | **55 / 55 passed** | English/Hindi/Hinglish intents, `401`/`403` guards, W3C TTS & latency |
| **Backend API Smoke Suite** | `python scripts/smoke_test.py` | **10 / 10 passed** | Health, `100` SKUs/`52` orders integrity, isolation & RBAC-protected `/analytics/summary` |
| **Playwright Employee & RBAC E2E** | `node frontend/tests/e2e_employee_rbac.mjs` | **4 / 4 passed** | Auditor restriction, Super Admin search/`DEMO EMPLOYEE ACCOUNTS`, stale identity sync, server-revoked logout & switch `SA101 -> ADM102`, storefront shopping |
| **Playwright Enterprise Admin E2E** | `node frontend/tests/e2e_enterprise_admin.mjs` | **6 / 6 passed** | 17 tabs, 16 SVG charts, Dark/Light theme, custom dates & `375px`/`768px`/`1280px` drawer checks |
| **Playwright Storefront E2E** | `node frontend/tests/e2e_storefront.mjs` | **8 / 8 passed** | `1440px` to `320px` responsiveness & zero JS errors |
| **Playwright Phase 2 E2E** | `node frontend/tests/e2e_phase2.mjs` | **10 / 10 passed** | Registration, cart sync, atomic checkout & Admin RBAC |
| **Playwright Phase 3 AI E2E** | `node frontend/tests/e2e_phase3.mjs` | **10 / 10 passed** | Hinglish discovery, recommendations, compare & isolated sessions |
| **Playwright Phase 4 COD/Demo E2E** | `node frontend/tests/e2e_phase4_payments.mjs` | **6 / 6 passed** | COD lifecycle vs. isolated `DEMO MODE` telemetry |
| **Vite Production Build** | `cd frontend && npm run build` | **0 errors** | Clean production bundle in `frontend/dist/` (`36` modules) |

---

## 14. Project Folder Structure

```text
ShopSathi-AI-Minor-Project/
├── .github/workflows/ci.yml        # GitHub Actions CI definition
├── app/
│   ├── main.py                     # FastAPI initialization, CORS, security headers, 16 routers & /app/ mount
│   ├── models.py                   # 34 SQLAlchemy ORM models & composite indexes
│   ├── schemas.py                  # Pydantic v2 contracts
│   ├── schemas_whatsapp.py         # Postponed WhatsApp/Kipps schemas
│   ├── core/                       # database.py, security.py (RBAC + JWT), rate_limit.py, logging_config.py
│   ├── routers/                    # 16 modular REST routers (incl. admin_rbac, admin_enterprise)
│   ├── services/                   # catalog_seed, seed_data, rbac_service, enterprise_analytics_service,
│   │                               # order, payment, gemini, recommendation, comparison, ai_assistant, ai_insights, kipps, whatsapp
│   └── static/                     # Protected legacy console (disabled in prod) + public /static/images/ SVGs
├── frontend/
│   ├── src/
│   │   ├── main.js, router.js      # SPA bootstrap & 15 hash routes
│   │   ├── store/index.js          # Cart, wishlist, JWT session & RBAC permission helpers
│   │   ├── services/api.js         # Centralized REST client + authorized CSV download helper
│   │   ├── utils/html.js           # Shared XSS escaping helpers
│   │   ├── components/             # Header, Footer, ProductCard, Modal, Toast, Logo, AiLauncher
│   │   ├── pages/                  # Storefront pages + modular Enterprise Admin (admin/)
│   │   └── styles/                 # Design tokens, storefront CSS & scoped Dark/Light admin.css
│   ├── tests/                      # 55 AI/Voice QA tests + 5 Playwright E2E scripts (40 checks)
│   └── dist/                       # Built Vite bundle served at /app/
├── tests/                          # 17 Pytest modules (130 tests)
├── scripts/                        # smoke_test.py, verify_postgres_db.py, benchmark_backend.py, generate_product_images.py, capture_latest_screenshots.js
├── docs/
│   ├── WIKI/                       # Complete GitHub Wiki documentation hub
│   ├── academic-submission/        # 11-document B.Tech Minor Project submission & viva bundle
│   ├── screenshots/latest/         # 26 application screenshots
│   └── ...                         # API_REFERENCE.md, ARCHITECTURE.md, DATABASE.md, DEPLOYMENT.md, NEON_POSTGRES_SETUP.md, TROUBLESHOOTING.md
├── .env.example                    # Safe environment configuration template
├── .gitignore                      # Excludes .env, *.db, venv, node_modules, caches
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
├── requirements.txt                # Python dependencies (incl. FastAPI, SQLAlchemy, psycopg, google-genai)
├── Dockerfile, Procfile, render.yaml
└── README.md
```

---

## 15. Known Limitations & Future Enhancements

### Current Limitations
- **COD Only for Real Orders**: Online Payment is strictly an educational `DEMO MODE` simulator; live payment gateways (Razorpay/Stripe/Paytm) are not connected.
- **WhatsApp / Kipps.AI Postponed**: External WhatsApp dispatch runs in `mocked_adapter_foundation` mode (`KIPPS_WHATSAPP_ENABLED=false`) pending official provider credentials.
- **Free-Tier Cold Starts & In-Memory Rate Limits**: Render Free services spin down after idle periods (~15m) and Neon Free scales compute to zero (~5m), causing brief cold wake-ups; rate limits run in single-instance memory (migrate to Redis for multi-worker scaling).
- **Browser Voice API Dependency**: Live microphone recognition requires Chromium browsers and microphone permissions.

### Future Enhancements
- Connect verified live merchant payment gateway webhooks cleanly when KYC credentials are provisioned.
- Enable live Kipps.AI WhatsApp dispatch (`KIPPS_WHATSAPP_ENABLED=true`) with approved Business templates.
- Back rate limiting and response caching with managed Redis for multi-worker horizontal scaling.

---

## 16. Academic Documentation & Project Wiki

### Complete Minor Project Submission Bundle (`docs/academic-submission/`)
- [01 — Project Abstract](docs/academic-submission/01_PROJECT_ABSTRACT.md)
- [02 — Project Report](docs/academic-submission/02_PROJECT_REPORT.md)
- [03 — System Architecture](docs/academic-submission/03_SYSTEM_ARCHITECTURE.md)
- [04 — Database Design](docs/academic-submission/04_DATABASE_DESIGN.md)
- [05 — DFD & UML Diagrams](docs/academic-submission/05_DFD_AND_UML_DIAGRAMS.md)
- [06 — Module Description](docs/academic-submission/06_MODULE_DESCRIPTION.md)
- [07 — Testing & Results](docs/academic-submission/07_TESTING_AND_RESULTS.md)
- [08 — Setup & Installation](docs/academic-submission/08_SETUP_AND_INSTALLATION.md)
- [09 — Viva Questions & Answers (56 Q&As)](docs/academic-submission/09_VIVA_QUESTIONS_AND_ANSWERS.md)
- [10 — Demo Presentation Guide](docs/academic-submission/10_DEMO_PRESENTATION_GUIDE.md)
- [11 — Screenshot Index (26 Views)](docs/academic-submission/11_SCREENSHOT_INDEX.md)

### Developer Guides & Offline Wiki
- **Project Wiki Hub**: [`docs/WIKI/Home.md`](docs/WIKI/Home.md)
- **Developer & Hosting Docs**: [`CONTRIBUTING.md`](CONTRIBUTING.md) · [`CHANGELOG.md`](CHANGELOG.md) · [`SECURITY.md`](SECURITY.md) · [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md) · [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) · [`docs/NEON_POSTGRES_SETUP.md`](docs/NEON_POSTGRES_SETUP.md)

---

## 17. Contributing, License Status & Credits

### Contributing
Contributions, bug reports, and improvements are welcome—see [`CONTRIBUTING.md`](CONTRIBUTING.md) for coding conventions and the complete automated test workflow.

### License Status
> **Notice:** No open-source `LICENSE` file has been added to this repository yet. All rights currently remain with the authors pending explicit license selection (e.g., MIT or Apache-2.0).

### Author & Academic Credits
Developed as a **B.Tech Computer Science & Engineering Minor Project (Semester VII)** at **MBM University, Jodhpur**:
- **Mahendra Gurjar** (`24UCSE4018`) — [GitHub](https://github.com/Mahendra7073/shopsathi-ai)
- **Kailash** (`24UCSE4014`)
