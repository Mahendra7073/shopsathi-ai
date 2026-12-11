# Changelog

All notable engineering milestones in **ShopSathi AI** derived from verified repository history and current code.

---

## [Unreleased] — GitHub Presentation, Documentation & Academic Submission
- Created complete academic submission bundle under [`docs/academic-submission/`](docs/academic-submission/01_PROJECT_ABSTRACT.md) (`11` documents, `8` validated Mermaid system/ER/DFD/UML diagrams, setup & demo scripts, screenshot index, and `56` Viva Q&As).
- Removed absolute local filesystem paths from documentation, synchronized [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), upgraded root [`README.md`](README.md), refreshed [`docs/WIKI/`](docs/WIKI/Home.md), and added [`CONTRIBUTING.md`](CONTRIBUTING.md), [`SECURITY.md`](SECURITY.md), [`CHANGELOG.md`](CHANGELOG.md), and [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md).

---

## [`0c5e97e`] — Phase 4 (COD + Demo Online Payments, Postponed WhatsApp Foundation & Cleanup)
### Cash on Delivery & Demo Online Payment Mode (`Phase 4A`)
- Preserved **Cash on Delivery (`cod`)** as the sole functional payment method with transactional `Payment` tracking (`payments` table) and authorized Admin COD collection (`PATCH /admin/orders/{order_id}/payment`).
- Built isolated **Online Payment (`DEMO MODE`)** workflow (`POST /payments/demo/simulate`) backed by `demo_payment_attempts`, rejecting card/CVV/PIN fields via Pydantic `ConfigDict(extra="forbid")` (`HTTP 422`) and separating demo telemetry from real COD revenue in `/admin/dashboard` and `/admin/payments/overview`.
- Explicitly disabled `POST /orders/payment/verify` (`400 Bad Request`) to prevent spoofed online payment verification.

### Kipps.AI / WhatsApp Future-Integration Foundation (`Phase 4B — Disabled by Default`)
- Added isolated adapter foundation (`app/routers/whatsapp.py`, `app/services/kipps_service.py`, `app/services/whatsapp_service.py`, `app/schemas_whatsapp.py`) running in `mocked_adapter_foundation` mode when `KIPPS_WHATSAPP_ENABLED=false`.
- Implemented HMAC-SHA256 webhook signature verification, unique `external_message_id` replay deduplication, phone ownership verification, `STOP`/`START` opt-out preferences, deduplicated template notification logs, and Admin monitor controls.

### Cleanup & Optimization
- Centralized XSS HTML/attribute escaping in `frontend/src/utils/html.js` across `11` frontend files.
- Eliminated N+1 queries via SQLAlchemy `joinedload` and extracted `_compute_cod_and_demo_metrics()` in `app/routers/admin.py`.
- Added 5 performance indexes on `orders`, `support_tickets`, and `whatsapp_messages`, removed unused `pydantic-settings`, cleaned `16` unused Python/JS imports, and removed `27` outdated unreferenced legacy screenshots and `7` superseded historical audit reports (`4.14 MB` freed).
- Added automated test suites `tests/test_phase4_payments.py`, `tests/test_phase4b_whatsapp.py`, and `frontend/tests/e2e_phase4_payments.mjs` (`205 / 205` checks passing).

---

## [`5a0555e`] — Phase 3: Google Gemini AI & Smart Shopping Intelligence
- Integrated the official `google-genai` Python SDK (`gemini-3.5-flash-lite`) server-side with bounded `AI_TIMEOUT_SECONDS`, `enforce_ai_rate_limit` (`30 req/min`), and zero API key leakage.
- Added database-grounded conversational search (`POST /ai/chat`), recommendation engine (`POST /ai/recommendations`, `GET /ai/trending`, `GET /ai/frequently-bought-together/{id}`), and honest product comparison (`POST /ai/compare`).
- Added isolated customer conversation persistence (`ai_conversations`, `ai_messages`), product view analytics (`product_views`), Admin AI Business Insights (`GET /admin/ai/insights`), English/Hindi/Hinglish fallback support, and `tests/test_phase3_ai.py` + `frontend/tests/e2e_phase3.mjs`.

---

## [`4ec986f`] — Phase 1 Storefront Redesign & Phase 2 E-Commerce Backend
- Redesigned customer SPA to a `15`-route modern Indian marketplace with **100 seeded products (`PRD101`–`PRD200`)** across `6` categories with bespoke SVG illustrations, multi-facet filtering, sorting, pagination, wishlist, and responsive layouts (`1440px` to `320px`).
- Added `bcrypt` password hashing, `HS256` JWT authentication (`/auth/register`, `/auth/login`, `/auth/logout` revocation), delivery address book CRUD, DB-persisted cart sync, atomic idempotent checkout with stock locking, inventory restoration on cancel, Admin Control Center (`#/admin`), `tests/test_catalog_100.py`, `tests/test_phase2_ecommerce.py`, `e2e_storefront.mjs`, and `e2e_phase2.mjs`.

---

## [`9d63947`] — Baseline Platform Architecture & Automated Support Agent
- Established core FastAPI backend, SQLite persistence (`52` orders, `5` demo profiles), 7-day return & refund guards, Tier-2 ticket escalation, W3C Web Speech Voice UI, customer isolation (`401`/`403`), and `55`-test AI QA suite.
