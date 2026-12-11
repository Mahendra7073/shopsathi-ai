# ShopSathi AI

**Smart Shopping. Better Choices.**

ShopSathi AI is an AI-powered Indian e-commerce platform, multilingual shopping assistant, and 15-role Enterprise Admin Control Center built with FastAPI, SQLAlchemy ORM (SQLite / Neon PostgreSQL), Vite + Vanilla ES6 JavaScript, and Google Gemini.

![ShopSathi AI Storefront Showcase](docs/project-showcase/01-storefront-home.png)

## Live Demo & Repository Links

- **Live Web Application:** [https://shopsathi-ai.onrender.com/app/](https://shopsathi-ai.onrender.com/app/)
- **Interactive API Docs (Live):** [https://shopsathi-ai.onrender.com/docs](https://shopsathi-ai.onrender.com/docs)
- **GitHub Repository:** [https://github.com/Mahendra7073/shopsathi-ai](https://github.com/Mahendra7073/shopsathi-ai)
- **Project Wiki:** [https://github.com/Mahendra7073/shopsathi-ai/wiki](https://github.com/Mahendra7073/shopsathi-ai/wiki)
- **College Documentation & Slides:** [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md) · [`docs/DEMO_GUIDE.md`](docs/DEMO_GUIDE.md) · [`docs/PPT_CONTENT.md`](docs/PPT_CONTENT.md)

---

## 1. Project Overview

**ShopSathi AI** (*"Shopping Companion"*) connects a 100-product Indian retail storefront (`PRD101`–`PRD200`) with a database-grounded AI shopping and order support assistant (`English`, `Hindi`, and `Hinglish`), functional Cash on Delivery (`cod`) checkout, and an enterprise administration suite built for B.Tech CSE Minor Project evaluation (**MBM University, Jodhpur**) and hackathon readiness.

Every product recommendation, comparison specification, inventory deduction, order lookup, and role permission check runs authoritatively on the FastAPI + SQLAlchemy backend so neither client scripts nor LLM outputs can bypass business rules.

---

## 2. Key Features

- **100-SKU Multi-Category Storefront:** 6 categories (`Electronics`, `Fashion`, `Footwear`, `Home & Kitchen`, `Beauty & Personal Care`, `Sports & Fitness`), facet filters, sorting, pagination, wishlist, and persistent database cart.
- **Grounded Gemini AI & Voice Companion:** Natural-language product discovery, budget recommendations, spec comparison (`"Not specified"` on missing fields), isolated conversation memory, and Web Speech Voice UI.
- **Functional COD vs. `DEMO_ONLY` Online Mode:** Atomic inventory deduction (`stock >= qty`), idempotent checkout, printable invoices, pre-dispatch cancellations, 7-day returns, refunds, and isolated non-revenue demo online payment simulation.
- **Enterprise Admin Control Center (`17` Modules):** Executive KPIs with period deltas, `16` interactive SVG charts, Product & Supplier/PO ERP, Customer CRM, Support Queue, Finance & Expenses, HRMS, Notifications/Approvals, and Security Audit Logs.
- **Unified Employee Identity & RBAC:** `15` predefined employee accounts (`SA101`–`BA115`) supporting unified login by username, Employee ID, or email across `#/admin` and storefront shopping without privilege leakage.

---

## 3. Customer Storefront Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/01-storefront-home.png" alt="Storefront Homepage" width="460" /><br/>
      <strong>Homepage — Hero, Categories &amp; Featured Deals (<code>#/</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/02-product-listing.png" alt="Product Listing" width="460" /><br/>
      <strong>100-Product Catalog with Facet Filters (<code>#/products</code>)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/03-product-detail.png" alt="Product Detail" width="460" /><br/>
      <strong>Product Detail, Stock Status &amp; Delivery Check (<code>PRD101</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/04-ai-shopping-assistant.png" alt="AI Shopping Assistant" width="460" /><br/>
      <strong>Gemini AI Assistant — Grounded Hinglish Recommendations</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/05-cart.png" alt="Shopping Cart" width="460" /><br/>
      <strong>Database-Synced Shopping Cart (<code>#/cart</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/06-checkout.png" alt="Secure Checkout COD and Demo Mode" width="460" /><br/>
      <strong>Checkout — Functional COD &amp; <code>DEMO_ONLY</code> Simulator</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/07-order-tracking.png" alt="Order Tracking" width="460" /><br/>
      <strong>Order History &amp; Fulfillment Tracking (<code>#/orders</code>)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/08-customer-profile.png" alt="Customer Profile" width="460" /><br/>
      <strong>Customer Profile &amp; Address Book (<code>#/profile</code>)</strong>
    </td>
  </tr>
</table>

---

## 4. AI Shopping Assistant & Gemini Integration

All Gemini functionality runs exclusively inside [`app/services/gemini_service.py`](app/services/gemini_service.py) through one shared backend API key (`GEMINI_API_KEY`) and the official `google-genai` SDK (`gemini-3.5-flash-lite`), bounded by a `12s` timeout and a `30 req/min` rate limit:

- **Database Grounding Only:** Gemini analyzes natural language intent/language (`en`, `hi`, `hinglish`) and crafts replies strictly from verified SQLAlchemy `Product`, `Order`, `Return`, and `Refund` records.
- **No Unnecessary LLM Overhead:** Direct database lookups and cancellations execute deterministically without invoking Gemini.
- **Resilient Graceful Fallback:** If `GEMINI_API_KEY` is absent, disabled, timed out, or rate-limited, the deterministic multilingual engine returns identical DB-grounded results without downtime.
- **Local vs. Render Configuration Status:** Local `.env` is verified live (`gemini_configured: true`, `used_gemini: true`). Live Render (`/ai/status`) currently reports `gemini_configured: false` until the existing `GEMINI_API_KEY` is added in the Render Dashboard Environment tab, running cleanly on deterministic fallback in the meantime.

---

## 5. Enterprise Admin Control Center Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/10-super-admin-overview.png" alt="Super Admin Dashboard" width="460" /><br/>
      <strong>Super Admin Dashboard — 31 Permissions &amp; Full Governance</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/11-admin-overview.png" alt="Admin Dashboard" width="460" /><br/>
      <strong>Admin Dashboard — 29 Permissions (Role-Scoped Access)</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/12-analytics-dashboard.png" alt="Analytics Dashboard" width="460" /><br/>
      <strong>Analytics &amp; 16 Live SQLAlchemy SVG Charts</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/13-product-management.png" alt="Product Management" width="460" /><br/>
      <strong>Product &amp; Pricing Catalog Management</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/14-inventory-management.png" alt="Inventory and Suppliers" width="460" /><br/>
      <strong>Inventory Stock Ledger, Suppliers &amp; Purchase Orders</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/15-sales-orders.png" alt="Sales and Orders" width="460" /><br/>
      <strong>Sales, Order Transitions &amp; Printable Invoices</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/16-crm-customers.png" alt="Customer CRM" width="460" /><br/>
      <strong>Customer CRM Segmentation &amp; LTV Analytics</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/17-customer-support.png" alt="Customer Support Queue" width="460" /><br/>
      <strong>Customer Support Queue &amp; Ticket Resolution</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/18-finance.png" alt="Finance and Expenses" width="460" /><br/>
      <strong>Finance — Real COD Revenue, Refunds &amp; Expenses</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/19-hrms.png" alt="HRMS and Attendance" width="460" /><br/>
      <strong>HRMS — Departments, Daily Attendance &amp; Leave Workflow</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/20-staff-directory.png" alt="Staff Directory" width="460" /><br/>
      <strong>Enterprise Staff Directory (Searchable &amp; Filtered)</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/21-rbac-permissions.png" alt="RBAC Roles and Permissions" width="460" /><br/>
      <strong>RBAC Matrix — 15 Roles &amp; 31 Granular Permissions</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/22-audit-logs.png" alt="Security Audit Logs" width="460" /><br/>
      <strong>Immutable Security Audit Logs</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/23-security-posture.png" alt="Security Posture" width="460" /><br/>
      <strong>Security Posture &amp; Runtime Controls (Super Admin Only)</strong>
    </td>
  </tr>
</table>

---

## 6. Employee Identity & RBAC System

All `15` enterprise positions authenticate through unified `POST /auth/login` using normalized **Username**, **Employee ID**, or **Email**, verified against `bcrypt` hashes and bound to backend RBAC permissions. Storing and rendering identity exclusively from `/admin/rbac/me` prevents stale `localStorage` identity leaks across tabs or role switches.

| Position | Username | Employee ID | Permissions | Governance Scope |
|---|---|---|---:|---|
| **Super Admin** | `superadmin101` | `SA101` | `31 / 31` | Unrestricted platform, RBAC & security posture |
| **Admin** | `admin102` | `ADM102` | `29 / 31` | Operations admin; blocked from `roles.manage`, `settings.manage` & modifying Super Admins |
| **General Manager** | `generalmanager103` | `GM103` | `23 / 31` | Operations & catalog oversight |
| **Sales Manager / Executive** | `salesmanager104` / `salesexecutive105` | `SM104` / `SE105` | `11` / `5` | Fulfillment, cancellations, COD/returns vs. frontline updates |
| **Inventory Manager / Executive** | `inventorymanager106` / `inventoryexecutive107` | `IM106` / `IE107` | `9` / `5` | Catalog SKUs, suppliers & stock counts |
| **Support Manager / Agent** | `supportmanager108` / `supportagent109` | `CSM108` / `CSA109` | `9` / `6` | Support queue, escalations & returns |
| **Finance Manager / Executive** | `financemanager110` / `financeexecutive111` | `FM110` / `FE111` | `9` / `4` | COD settlements, refunds & expense ledger |
| **HR Manager / Executive** | `hrmanager112` / `hrexecutive113` | `HRM112` / `HRE113` | `7` / `4` | Staff directory, departments, attendance & leaves |
| **Marketing Manager** | `marketingmanager114` | `MKT114` | `7 / 31` | Analytics, customer CRM & AI merchandising |
| **Business Analyst / Auditor** | `businessanalyst115` | `BA115` | `9 / 31` | Read-only BI analytics, exports & audit logs |

Full demo account reference (passwords marked **DEMO ONLY**): [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](docs/DEMO_EMPLOYEE_ACCOUNTS.md)

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/09-admin-login.png" alt="Unified Login Screen" width="460" /><br/>
      <strong>Unified Login — Username, Email &amp; Employee ID</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/24-identity-sales-manager.png" alt="Sales Manager Identity View" width="460" /><br/>
      <strong>Sales Manager (<code>SM104</code>) — 11 Scoped Permissions</strong>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/project-showcase/25-identity-inventory-manager.png" alt="Inventory Manager Identity View" width="460" /><br/>
      <strong>Inventory Manager (<code>IM106</code>) — 9 Scoped Permissions</strong>
    </td>
    <td align="center" width="50%">
      <img src="docs/project-showcase/26-identity-support-agent.png" alt="Support Agent Identity View" width="460" /><br/>
      <strong>Customer Support Agent (<code>CSA109</code>) — 6 Scoped Permissions</strong>
    </td>
  </tr>
</table>

---

## 7. Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Vite 6, Vanilla ES6 Modules, Custom CSS Design Tokens, Inline SVG Charts |
| **Backend** | Python 3.12, FastAPI, Pydantic v2, Uvicorn |
| **ORM & Databases** | SQLAlchemy 2.0, SQLite (WAL mode locally), Neon Managed PostgreSQL (`psycopg[binary]`, `sslmode=require`) |
| **Auth & Security** | `bcrypt`, `PyJWT` (`HS256` + DB `revoked_tokens`), CORS allowlists, sliding-window rate limiters |
| **AI & Voice** | Google Gemini API (`google-genai`, `gemini-3.5-flash-lite`), Web Speech API |
| **Testing & CI** | Pytest, Smoke & PostgreSQL integration scripts, Node QA, Playwright Chromium E2E |

---

## 8. System Architecture

```mermaid
flowchart TB
    Client["Vite + Vanilla ES6 SPA (/app/ — 15 Routes)"] --> API["FastAPI REST Layer (16 Routers + /api/*)"]
    API --> Guard["CORS + Security Headers + Rate Limiter + JWT/RBAC Guards"]
    Guard --> Services["Commerce, COD/Demo Payments, Analytics, RBAC & Gemini Services"]
    Services --> Gemini["Google Gemini API (gemini-3.5-flash-lite) + Deterministic Fallback"]
    Services --> DB[("SQLAlchemy 2.0 ORM\nSQLite (Local WAL) | Neon PostgreSQL (Prod SSL)")]
```

---

## 9. Database Overview (`34` Relational Tables)

Configured in [`app/core/database.py`](app/core/database.py) with automatic dialect-safe startup column/index migrations (`_ensure_column_migrations()`):

- **Catalog & Analytics (`2`):** `products`, `product_views`
- **Identity, Auth & Addresses (`3`):** `customers`, `addresses`, `revoked_tokens`
- **Cart, Orders & Payments (`5`):** `cart_items`, `orders`, `order_items`, `payments` (COD real revenue), `demo_payment_attempts` (isolated `DEMO_ONLY`)
- **Support & AI Memory (`6`):** `returns`, `refunds`, `support_tickets`, `audit_logs`, `ai_conversations`, `ai_messages`
- **WhatsApp Future Foundation (`3`):** `whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`
- **Enterprise RBAC, ERP & HRMS (`15`):** `roles`, `permissions`, `role_permissions`, `departments`, `staff_members`, `staff_permission_overrides`, `suppliers`, `purchase_orders`, `inventory_movements`, `expense_records`, `attendance_records`, `leave_requests`, `internal_notifications`, `approval_requests`, `security_audit_logs`

Deep dive: [`docs/DATABASE.md`](docs/DATABASE.md) and [`docs/NEON_POSTGRES_SETUP.md`](docs/NEON_POSTGRES_SETUP.md)

---

## 10. Security Features

- **Authentication & Session Revocation:** `bcrypt` password hashing; `HS256` JWT with `jti` revocation recorded server-side on logout (`POST /auth/logout` invoked from both `#/profile` and `#/admin`).
- **Server-Enforced RBAC:** Protected `/admin/*` endpoints verify database permissions (`require_permission`); non-Super-Admins cannot alter roles (`roles.manage`), platform settings (`settings.manage`), or modify/deactivate `Super Admin` accounts (`403 Forbidden`).
- **Rate Limiting & Data Isolation:** Sliding-window rate limiters protect `/auth/login` (`15/min`), `/ai/chat` (`30/min`), and `/whatsapp/webhook`; cross-customer lookups fail with `403`, CSV exports neutralize formula injection (`=`, `+`, `-`, `@`), and production CORS rejects wildcards.

See [`SECURITY.md`](SECURITY.md).

---

## 11. Installation & Setup

### Prerequisites
- Python `3.11+` or `3.12`
- Node.js `18+` / `20+`
- Git

### Steps
```bash
git clone https://github.com/Mahendra7073/shopsathi-ai.git
cd shopsathi-ai

python -m venv venv
# Windows PowerShell: .\venv\Scripts\Activate.ps1
# macOS / Linux:      source venv/bin/activate

pip install -r requirements.txt
cd frontend && npm install && npm run build && cd ..
```

---

## 12. Environment Variables

Copy [`.env.example`](.env.example) to `.env` (`.env` and `*.db` are excluded via `.gitignore`):

| Variable | Description | Default / Production Note |
|---|---|---|
| `DATABASE_URL` | SQLAlchemy connection string | Unset -> local SQLite; Neon PostgreSQL pooled `?sslmode=require` in prod |
| `ENVIRONMENT` | Runtime mode (`development` / `production`) | `production` enables strict CORS & secret length enforcement |
| `JWT_SECRET_KEY` | Secret key signing `HS256` tokens | Required `>= 32` chars in `production` |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins | Explicit origin `https://shopsathi-ai.onrender.com` in prod |
| `GEMINI_API_KEY` | Single shared Google Gemini API key | Optional locally/prod; never commit to Git |
| `GEMINI_MODEL` | Active Gemini model | `gemini-3.5-flash-lite` |
| `KIPPS_WHATSAPP_ENABLED` | WhatsApp adapter toggle | `false` (disabled/postponed foundation) |

---

## 13. Run Locally

```bash
python -m uvicorn app.main:app --reload --port 8000
```

- **Storefront:** http://127.0.0.1:8000/app/
- **Enterprise Admin:** http://127.0.0.1:8000/app/#/admin
- **Swagger UI:** http://127.0.0.1:8000/docs
- **Health Check:** http://127.0.0.1:8000/health

On startup against an empty database, `seed_db()` populates `100` products, `5` customer profiles, `52` orders with matching COD `Payment` records, `15` RBAC roles, `31` permissions, and the `15` predefined employee accounts without overwriting existing passwords on restarts.

---

## 14. API Documentation

- **OpenAPI 3.0 / Swagger UI:** `/docs` and `/redoc` across `16` modular routers (`health`, `auth`, `products`, `cart`, `orders`, `payments`, `customers`, `returns`, `refunds`, `support`, `ai`, `whatsapp`, `admin`, `admin_rbac`, `admin_enterprise`, `analytics`), mirrored under `/api/*`.
- **Written Endpoint Reference:** [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md)

---

## 15. Testing & Final QA Results (`247 / 247` Passed, `0` Failed)

| Suite | Command | Result | Scope |
|---|---|---|---|
| **Backend Pytest Suite** | `python -m pytest tests/ -q` | **138 / 138 passed** | Catalog, Auth/JWT, 15 Employee Identities & RBAC, Checkout/COD, Enterprise Admin, PostgreSQL & AI |
| **Backend API Smoke Tests** | `python scripts/smoke_test.py` | **10 / 10 passed** | Health, `100` SKUs/`52` orders integrity, `401`/`403` isolation, returns, refunds & analytics |
| **Frontend AI & Voice QA** | `cd frontend && npm test` | **55 / 55 passed** | English/Hindi/Hinglish intents, auth guards, TTS formatting & latency |
| **Playwright Employee & RBAC E2E** | `node frontend/tests/e2e_employee_rbac.mjs` | **4 / 4 passed** | Role filtering, stale identity reconciliation, server logout & Admin vs. Super Admin guards |
| **Playwright Enterprise Admin E2E** | `node frontend/tests/e2e_enterprise_admin.mjs` | **6 / 6 passed** | 17 tabs, 16 SVG charts, themes, date filters & responsive layout |
| **Playwright Storefront & Phase 2–4 E2E** | `node frontend/tests/e2e_*.mjs` | **34 / 34 passed** | Storefront (`8`), Phase 2 E-Commerce (`10`), Phase 3 AI (`10`), Phase 4 COD/Demo (`6`) |
| **Vite Production Build** | `cd frontend && npm run build` | **0 errors** | `36` modules bundled cleanly |

Full verification log: [`docs/FINAL_QA_REPORT.md`](docs/FINAL_QA_REPORT.md)

---

## 16. Deployment Information

Deployed cleanly on **Render Free** (Docker via [`Dockerfile`](Dockerfile) & [`render.yaml`](render.yaml)) connected to **Neon Free PostgreSQL**. Add `GEMINI_API_KEY` inside the Render Dashboard Environment variables to enable cloud LLM responses alongside the existing deterministic fallback. Detailed instructions: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) and [`docs/NEON_POSTGRES_SETUP.md`](docs/NEON_POSTGRES_SETUP.md).

---

## 17. Demo Instructions

Follow [`docs/DEMO_GUIDE.md`](docs/DEMO_GUIDE.md) for the complete 12-minute evaluation script covering customer shopping, COD vs. `DEMO_ONLY` checkout, Hinglish AI discovery, and switching between `BA115`, `ADM102`, and `SA101` to demonstrate live RBAC enforcement. All demo credentials are listed in [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](docs/DEMO_EMPLOYEE_ACCOUNTS.md).

---

## 18. Known Limitations

- Online Payment operates strictly in educational `DEMO_ONLY` simulation mode; only Cash on Delivery (`cod`) creates real payable orders.
- Kipps.AI WhatsApp messaging remains intentionally disabled (`KIPPS_WHATSAPP_ENABLED=false`) awaiting official provider credentials.
- Render Free instances experience brief cold starts after idle periods; rate limit counters run in single-instance memory.

---

## 19. Future Scope

- Enable live merchant payment gateway settlements and HMAC webhooks.
- Activate Kipps.AI WhatsApp Business notifications (`KIPPS_WHATSAPP_ENABLED=true`).
- Introduce Redis-backed rate limiting, distributed caching, and multi-vendor marketplace support.

---

## 20. Project Conclusion & Credits

ShopSathi AI delivers a cohesive, production-tested e-commerce storefront, grounded Gemini shopping companion, and enterprise 15-role RBAC platform backed by dual SQLite/Neon PostgreSQL persistence and `247 / 247` passing automated checks.

**Developers (B.Tech CSE Minor Project — MBM University, Jodhpur):**
- **Mahendra Gurjar** (`24UCSE4018`)
- **Kailash** (`24UCSE4014`)
