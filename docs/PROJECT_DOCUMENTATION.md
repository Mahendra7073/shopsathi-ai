# ShopSathi AI — Complete Project Documentation

**Project Name:** ShopSathi AI — AI-Powered Indian E-Commerce Storefront & Enterprise RBAC Control Center
**Developers:** Mahendra Gurjar (`24UCSE4018`) & Kailash (`24UCSE4014`)
**Institution:** MBM University, Jodhpur (B.Tech CSE Minor Project)
**Repository:** [https://github.com/Mahendra7073/shopsathi-ai](https://github.com/Mahendra7073/shopsathi-ai)
**Production URL:** [https://shopsathi-ai.onrender.com/app/](https://shopsathi-ai.onrender.com/app/)

---

## 1. Project Introduction

ShopSathi AI (*"Shopping Companion"*) is a commercial-grade full-stack e-commerce platform combining a 100-SKU retail storefront, a grounded conversational & voice AI shopping assistant powered by Google Gemini (`gemini-3.5-flash-lite`) with deterministic offline fallback, and a 15-role RBAC Enterprise Admin Control Center. The codebase preserves dual SQLite (local development) and Neon PostgreSQL (cloud production) compatibility and deploys at zero cost on Render Free + Neon Free.

## 2. Problem Statement

Conventional academic e-commerce projects suffer from four common deficiencies:
1. **Unverified AI Hallucinations:** Chatbots invent fake products, fabricated discounts, or unverified order statuses outside the live inventory database.
2. **Insecure Session & Role Boundaries:** Weak frontend-only role checks allow unauthorized users to inspect admin routes or cross-customer orders.
3. **Flat Admin Interfaces:** Demo dashboards lack multi-department RBAC separation, atomic inventory ledgers, financial isolation between real vs. simulated payments, and audit logging.
4. **Ephemeral Deployment Failures:** SQLite files deployed directly on free ephemeral containers lose records on redeploy or sleep cycles.

## 3. Objectives

- Deliver a responsive, multi-category **100-product Indian e-commerce storefront** (`PRD101`–`PRD200`).
- Ground every AI product recommendation, comparison, and customer support response strictly in SQLAlchemy database facts using **one centralized Gemini API configuration (`GEMINI_API_KEY`)** with deterministic multilingual fallback (`en`, `hi`, `hinglish`).
- Enforce **strict JWT authentication, token revocation, sliding-window rate limiting, customer data isolation, and 15-role / 31-permission RBAC** verified on the FastAPI backend.
- Provide **15 unified enterprise employee identities** (`SA101`–`BA115`) usable across both `#/admin` and customer storefront shopping without leaking admin rights into customer APIs.
- Guarantee safe zero-cost cloud persistence using **Neon PostgreSQL** and **Render Free**.

## 4. Existing System vs. Proposed System

| Aspect | Traditional Retail Demo | Proposed ShopSathi AI Platform |
|---|---|---|
| **Catalog & Discovery** | Static cards, single filter | `100` SKUs, 6 categories, price/brand/rating filters, global AI Find |
| **AI Assistant** | Generic ungrounded LLM wrapper | DB-grounded Gemini `gemini-3.5-flash-lite` + deterministic fallback & isolated conversations |
| **Payments** | Unsafe mock "Paid" flags | Functional **Cash on Delivery (`cod`)** + strictly isolated **`DEMO_ONLY`** online simulation |
| **Admin Governance** | Single shared `admin` toggle | `15` predefined employee positions, `15` RBAC roles, `31` permissions, protected `Super Admin`, immutable `SecurityAuditLog` |
| **Database** | Ephemeral local SQLite only | Dual dialect: SQLite WAL locally, Neon SSL-pooled PostgreSQL in production |

## 5. System Architecture

```mermaid
flowchart LR
    Browser["Vite + Vanilla ES6 SPA (/app/)<br/>Storefront • Cart • AI Drawer • Enterprise Admin"] -->|HTTPS / REST + Bearer JWT| API["FastAPI Backend (16 Routers)<br/>CORS • Security Headers • Rate Limit"]
    API -->|Depends: require_jwt_customer / require_permission| RBAC["RBAC & Security Core<br/>bcrypt • HS256 JWT • RevokedToken • 15 Roles"]
    API -->|Business Services| Services["Orders • Payments (COD/Demo) • Analytics<br/>Recommendations • AI Assistant • HRMS"]
    Services -->|Centralized genai.Client via GEMINI_API_KEY| Gemini["Google Gemini API<br/>(gemini-3.5-flash-lite)<br/>+ Deterministic Fallback"]
    Services -->|SQLAlchemy 2.0 ORM| DB[("SQLite (Local WAL)<br/>Neon PostgreSQL (Prod SSL)")]
```

## 6. Technology Stack

- **Backend:** Python `3.12`, FastAPI, Pydantic v2, SQLAlchemy 2.0 ORM, Uvicorn.
- **Database:** SQLite (`shopsathi.db`, WAL mode) locally; Neon Managed PostgreSQL (`psycopg[binary]`, `sslmode=require`) in production.
- **Authentication & Security:** `bcrypt` (`rounds=10`), `PyJWT` (`HS256` + `jti` DB revocation table), CORS allowlists, `X-Frame-Options: DENY`, `Cache-Control: no-store`.
- **AI & Voice:** Official `google-genai` SDK (`gemini-3.5-flash-lite`), Web Speech API (`SpeechRecognition` + `speechSynthesis`) with acoustic mutex.
- **Frontend:** Vite `6.x`, Vanilla ES6 Modules, CSS Design Tokens (`admin.css`, `pages.css`, `components.css`), custom inline SVG analytics charts (zero heavy chart-library bloat).
- **Testing & CI:** Pytest, custom smoke & PostgreSQL integration runners, Node AI/Voice QA, Playwright Chromium E2E suites.

## 7. Frontend Architecture (`frontend/src/`)

- **Hash Router (`router.js`):** 15 SPA routes (`/`, `/products`, `/products/:id`, `/cart`, `/wishlist`, `/checkout`, `/order-confirmation/:id`, `/orders`, `/orders/:id`, `/returns`, `/support`, `/profile`, `/login`, `/info/:slug`, `/admin`).
- **Centralized Store (`store/index.js`):** Reactive pub/sub state for JWT tokens (`shopsathi_auth_token`), customer/employee identity (`shopsathi_current_customer`), cart, wishlist, and cross-tab `storage` synchronization.
- **Identity & Admin Shell (`AdminDashboard.js`, `admin/enterpriseSections.js`, `admin/operationsSections.js`, `admin/chartsRenderer.js`):**
  - Reconciles stored identity against JWT-verified `GET /admin/rbac/me` on mount so stale customer records cannot leak into admin banners.
  - Dynamically renders only role-permitted sidebar tabs (`hasAnyPermission`) while backing every action with server-side RBAC.
- **XSS Safety (`utils/html.js`):** All dynamic database strings are escaped via `escapeHtml()` and `escapeAttr()`.

## 8. Backend Architecture (`app/`)

- **16 Modular Routers (`app/routers/`):** `health`, `auth`, `products`, `cart`, `orders`, `payments`, `customers`, `returns`, `refunds`, `support`, `ai`, `whatsapp`, `admin`, `admin_rbac`, `admin_enterprise`, `analytics` (all mirrored under `/api/*`).
- **Service Layer (`app/services/`):** Isolates checkout transaction locks, COD vs. Demo accounting, RBAC resolution, analytics aggregations, Gemini client calls, and idempotent database seeding (`seed_data.py`).

## 9. Database Design

- **Core Commerce & Payments:** `products` (100 SKUs), `product_views`, `customers`, `addresses`, `cart_items`, `orders`, `order_items`, `payments` (COD real settlement records), `demo_payment_attempts` (non-revenue telemetry).
- **Post-Purchase & Support:** `returns`, `refunds`, `support_tickets`, `audit_logs`.
- **AI & Messaging:** `ai_conversations`, `ai_messages`, `whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`.
- **Enterprise RBAC, ERP & HRMS:** `roles` (15), `permissions` (31), `role_permissions`, `departments` (6), `staff_members` (with `username`, `employee_code`, `position`, `last_login_at`), `staff_permission_overrides`, `suppliers`, `purchase_orders`, `purchase_order_items`, `inventory_movements`, `expenses`, `attendance_records`, `leave_requests`, `internal_notifications`, `approval_requests`, `security_audit_logs`, `revoked_tokens`.
- **Additive Migrations (`_ensure_column_migrations`):** Dialect-safe `ALTER TABLE` & `CREATE INDEX IF NOT EXISTS` supporting SQLite and PostgreSQL without touching existing records.

## 10. API Architecture

- RESTful JSON endpoints documented automatically at `/docs` (Swagger UI) and `/redoc`.
- Uniform Pydantic request/response schemas (`app/schemas.py`), deterministic HTTP errors (`401` unauthenticated, `403` unauthorized, `404` missing, `409` duplicate, `422` validation error, `429` rate limited), and `X-Process-Time` latency instrumentation.

## 11. Authentication and JWT

- **Unified Login (`POST /auth/login`):** Accepts case-insensitive `username`, `employee_code`, `email`, or `customer_id` + case-sensitive password.
- **Token Structure:** `HS256` JWT carrying `sub` (`customer_id`), `role`, `jti`, `iat`, and `exp`.
- **Revocation:** Both `#/profile` (`#logout-btn`) and `#/admin` (`#ea-logout-btn`) call `POST /auth/logout`, inserting `jti` into `revoked_tokens` so logged-out JWTs immediately return `401`.
- **Brute-Force Guard:** `enforce_login_rate_limit()` enforces a per-(IP, identifier) 60-second sliding window (`LOGIN_RATE_LIMIT_PER_MINUTE`, default `15/min`).

## 12. RBAC and Employee Hierarchy

- **15 Predefined Employees (`SA101`–`BA115`):** Seeded idempotently with `bcrypt`-hashed passwords in `ensure_rbac_seed()` (never overwriting existing hashes on restart). See [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](DEMO_EMPLOYEE_ACCOUNTS.md).
- **Strict Privilege Separation:**
  - Only `SA101` (`superadmin101`) and legacy bootstrap `CUST102` hold `role_super_admin` (`31` permissions, `is_super_admin=True`).
  - `Admin` (`admin102`, `ADM102`, `29` permissions) cannot access `roles.manage`, `settings.manage`, `#ea-demo-employee-accounts`, or modify/deactivate `Super Admin` accounts (`HTTP 403`).
  - Department heads (`GM103`, `SM104`, `IM106`, `CSM108`, `FM110`, `HRM112`, `MKT114`), executives (`SE105`, `IE107`, `CSA109`, `FE111`, `HRE113`), and read-only `Business Analyst / Auditor` (`BA115`) each receive least-privilege backend permissions.
- **Dual Storefront Usage:** Any employee can shop on `#/products` and `#/cart` using their `customer_id` without exposing admin privileges to customer routes (`/customers/*`, `/orders/*`).

## 13. Gemini AI Integration (`gemini_service.py`)

- **Single Shared Key:** Uses a single backend environment variable `GEMINI_API_KEY` inside `_invoke_model()` (`google-genai` SDK, `gemini-3.5-flash-lite`), keeping the key completely absent from frontend bundles, logs, and API responses.
- **Grounded Pipelines:** Powers natural-language intent/language extraction (`en`/`hi`/`hinglish`), catalog-grounded chat replies (`ai_assistant_service.py`), side-by-side product comparisons (`comparison_service.py`), and executive merchandising/insights (`ai_insights_service.py`).
- **Deterministic Fallback & Efficiency:** Ordinary order lookups/cancellations avoid unnecessary LLM calls, while missing/unconfigured keys, timeouts (`12s`), or quota errors fall back seamlessly to deterministic DB-grounded logic.

## 14. Storefront Workflows

- **Discovery:** 6 categories, search, price/brand/rating filters, sort options, and wishlist.
- **Cart & Checkout:** Persistent server-synced cart (`cart_items`), saved delivery addresses (`addresses`), atomic stock deduction (`with_for_update` / transactional lock), idempotent checkout keys, functional **Cash on Delivery (`cod`)**, and explicitly labeled **`DEMO_ONLY`** online simulation telemetry (`demo_payment_attempts`).
- **Post-Purchase:** Order timeline tracking, pre-dispatch cancellation with stock restoration, 7-day return eligibility & review, refund status lookup, and categorized support ticket escalation.

## 15. Admin Workflows (`#/admin`)

17 role-filtered sidebar sections spanning Executive Overview KPIs (today/7d/30d/90d/custom ranges), Analytics & 16 live SVG charts, Product CRUD, Inventory & Suppliers/Purchase Orders ledger, Orders & printable Invoices + CSV export, COD Collection vs. Demo Telemetry isolation, Returns & Refunds, CRM Segmentation, Support Queue, disabled WhatsApp foundation, AI Ops, Finance & Expense Ledger, HRMS (Departments/Attendance/Leaves), Staff & RBAC Directory (search + filters + Super-Admin-only `DEMO EMPLOYEE ACCOUNTS` directory without hashes), Alerts/Approvals, Security Audit Logs, and Security Posture.

## 16. Security Features

- Bcrypt password hashing; JWT revocation; role/permission guards (`require_admin`, `require_permission`); customer data isolation (`401`/`403`); anti-self-escalation & last/super-admin protection; CSV formula-injection escaping (`=`, `+`, `-`, `@`); login/AI/WhatsApp rate limiters; production CORS strictness (`ENVIRONMENT=production`); production blocking of legacy static console (`/static/index.html`).

## 17. Testing and Results

Full breakdown and observed run counts are documented in [`docs/FINAL_QA_REPORT.md`](FINAL_QA_REPORT.md).

## 18. Deployment Architecture (`render.yaml`, `Dockerfile`)

- **Render Free Web Service:** Docker runtime running `uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}`, serving both FastAPI REST APIs and Vite production static assets (`/app/`).
- **Neon Free PostgreSQL:** Connected via `DATABASE_URL` (`postgresql+psycopg://...?sslmode=require`), startup-migrated safely via `_ensure_column_migrations()` + idempotent `seed_db()`.

## 19. Limitations

- Online payment gateways (Razorpay/Stripe/Paytm) operate strictly in **educational `DEMO_ONLY` simulation mode** without live bank/UPI/card processing.
- Kipps.AI WhatsApp messaging remains in **isolated/disabled foundation mode** (`KIPPS_WHATSAPP_ENABLED=false`) awaiting external provider credentials.
- In-memory sliding-window rate limiting and Render Free cold-start spin-down apply to single-instance free-tier hosting.

## 20. Future Scope

- Live payment gateway integration with cryptographic webhook settlements.
- Multi-worker Redis rate limiting and background task queues.
- Activation of Kipps.AI WhatsApp Business outbound notifications and automated catalog embeddings.

## 21. Conclusion

ShopSathi AI demonstrates a complete, secure, database-grounded AI e-commerce and enterprise operations platform ready for academic evaluation, technical interviews, and future SaaS expansion.
