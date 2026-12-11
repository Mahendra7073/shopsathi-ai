# ShopSathi AI — Presentation Deck Outline (18 Slides)

> Ready-to-use slide-by-slide content, speaker notes, and genuine screenshot paths from [`docs/project-showcase/`](project-showcase/).

---

### Slide 1 — Title Slide
- **Title:** ShopSathi AI — AI-Powered Indian E-Commerce Platform & Enterprise RBAC Control Center
- **Subtitle:** B.Tech CSE Minor Project · MBM University, Jodhpur
- **Team:** Mahendra Gurjar (`24UCSE4018`) & Kailash (`24UCSE4014`)
- **Speaker Notes:** Introduce ShopSathi AI as an end-to-end retail commerce platform combining grounded Gemini AI shopping assistance with enterprise operations and 15-role RBAC security.

### Slide 2 — Introduction
- Full-stack Indian e-commerce platform (`100` catalog SKUs across `6` categories).
- Unified customer storefront, multilingual AI chat/voice companion, and 17-module Enterprise Admin portal.
- Dual-database ready: SQLite locally, Neon SSL-pooled PostgreSQL on Render Free.
- **Visual:** `docs/project-showcase/01-storefront-home.png`

### Slide 3 — Problem Statement
- Generic AI chatbots hallucinate products, prices, and order statuses not backed by inventory.
- Typical student projects lack real JWT revocation, multi-role RBAC, atomic inventory locking, and financial separation.
- Ephemeral cloud deployments lose SQLite data across container restarts.
- **Speaker Notes:** Emphasize engineering depth—solving hallucination, privilege escalation, and cloud persistence together.

### Slide 4 — Project Objectives
- Ground every AI answer in live database records via a single centralized Gemini integration.
- Separate functional COD checkout from educational online payment simulations.
- Implement 15 realistic corporate employee roles (`SA101`–`BA115`) with unified login and server-side RBAC.
- Build a responsive SPA + modular FastAPI backend verified by automated regression suites.

### Slide 5 — Proposed Solution
- Hybrid AI + Deterministic Commerce Engine: FastAPI executes SQL queries first, then sends verified `grounded_facts` to Gemini `gemini-3.5-flash-lite` (with deterministic fallback if offline/rate-limited).
- Single identity system allowing employees to manage operations in `#/admin` and shop cleanly in `#/products` without privilege leakage.

### Slide 6 — Key Features
- **Storefront:** 100 SKUs, category/price/brand filters, wishlist, persistent cart, COD checkout, 7-day return & refund tracker.
- **AI Companion:** English/Hindi/Hinglish NLP, catalog cards, product spec comparison, Web Speech API voice assistant.
- **Enterprise Admin:** 17 sections, 16 live SVG charts, inventory ledger & POs, finance PnL, HRMS, 15-role RBAC, immutable audit logs.
- **Visual:** `docs/project-showcase/02-product-listing.png`

### Slide 7 — Technology Stack
- **Frontend:** Vite 6, Vanilla ES6 Modules, Custom Design Tokens CSS, inline SVG Charts.
- **Backend:** Python 3.12, FastAPI, Pydantic v2, SQLAlchemy 2.0 ORM, `google-genai` SDK.
- **Security:** `bcrypt`, `PyJWT` (`HS256` + `jti` DB revocation), CORS hardening, sliding-window rate limiters.
- **Hosting & QA:** Render Free (Docker), Neon Free PostgreSQL, Pytest & Playwright Chromium E2E.

### Slide 8 — System Architecture
- Three-tier architecture: SPA Frontend -> 16-Router FastAPI API -> Business Services -> Gemini API + SQLite/Neon DB.
- Diagram reference from [`docs/PROJECT_DOCUMENTATION.md`](PROJECT_DOCUMENTATION.md#5-system-architecture).

### Slide 9 — Database Design
- `34` relational tables across Commerce, Payments/Demo Isolation, AI Conversations, WhatsApp Foundation, Inventory/Suppliers/POs, Finance, HRMS, and RBAC.
- Additive startup column migrations (`_ensure_column_migrations`) compatible with both SQLite and PostgreSQL.
- Foreign keys with transactional stock locks and idempotency keys preventing double-checkout.

### Slide 10 — AI & Gemini Integration
- **Single Existing Key Architecture:** One `GEMINI_API_KEY` managed strictly in backend `.env` inside `app/services/gemini_service.py`.
- Model: `gemini-3.5-flash-lite` with `12s` bounded timeout and `30 req/min` rate limiter.
- Graceful fallback ensures zero downtime during network outage or missing cloud key.
- **Visual:** `docs/project-showcase/04-ai-shopping-assistant.png`

### Slide 11 — Customer Shopping & Payment Workflow
- Browse `PRD101`–`PRD200` -> Inspect Detail -> Add to Server Cart -> Checkout.
- Cash on Delivery (`cod`) creates real `orders` + `payments` (`Pending`), while Online Payment (`DEMO_ONLY`) records isolated telemetry without marking any order `Paid`.
- **Visuals:** `docs/project-showcase/03-product-detail.png`, `docs/project-showcase/05-cart.png`, `docs/project-showcase/06-checkout.png`, `docs/project-showcase/07-order-tracking.png`

### Slide 12 — Enterprise Admin Control Center
- Real-time KPIs with period-over-period `%` deltas and custom/preset date windows.
- `16` interactive SVG charts, Product & Supplier PO management, Returns/Refunds, Customer CRM, Finance Expenses, and HRMS.
- **Visuals:** `docs/project-showcase/12-analytics-dashboard.png`, `docs/project-showcase/14-inventory-management.png`, `docs/project-showcase/18-finance.png`

### Slide 13 — Unified Employee Identity & 15-Role RBAC
- `15` predefined positions (`SA101` Super Admin through `BA115` Auditor) logging in via username, Employee ID, or email.
- Server-verified identity sync (`/admin/rbac/me`) across sidebar, topbar pill, header, and profile.
- Strict separation: `Super Admin` (`31` perms) vs `Admin` (`29` perms, blocked from `roles.manage`, `settings.manage`, and Super Admin deactivation).
- **Visuals:** `docs/project-showcase/10-super-admin-overview.png`, `docs/project-showcase/11-admin-overview.png`, `docs/project-showcase/20-staff-directory.png`, `docs/project-showcase/21-rbac-permissions.png`

### Slide 14 — Security Architecture
- Bcrypt password hashing + `HS256` JWT + server-side `RevokedToken` table on logout.
- Customer isolation (`401`/`403`), anti-self-escalation, CSV formula-injection protection, security HTTP headers, and brute-force login rate limiting.
- **Visual:** `docs/project-showcase/22-audit-logs.png`, `docs/project-showcase/23-security-posture.png`

### Slide 15 — Role Diversity & Live Showcase
- Visual walkthrough across Sales Manager (`SM104`), Inventory Manager (`IM106`), and Support Agent (`CSA109`) showing tailored sidebars and least-privilege APIs.
- **Visuals:** `docs/project-showcase/24-identity-sales-manager.png`, `docs/project-showcase/25-identity-inventory-manager.png`, `docs/project-showcase/26-identity-support-agent.png`

### Slide 16 — Testing & Quality Assurance Results
- Automated verification spanning Backend Pytest, API Smoke Tests, Frontend AI/Voice QA, Vite Production Build, and 6 Playwright E2E Suites (`247+` automated checks passed).
- Live Render read-only verification baseline documented cleanly in [`docs/FINAL_QA_REPORT.md`](FINAL_QA_REPORT.md).

### Slide 17 — Future Scope
- Live Razorpay/UPI gateway integration with HMAC webhook verification.
- Activation of the existing Kipps.AI WhatsApp Business foundation (`KIPPS_WHATSAPP_ENABLED=true`).
- Redis distributed rate limiting and multi-vendor marketplace onboarding.

### Slide 18 — Conclusion & Q&A
- Delivered a clean, production-deployed, fully tested e-commerce + Enterprise AI platform.
- Ready for live interactive walkthrough and technical viva defense.
- **Visual:** `docs/project-showcase/08-customer-profile.png`
