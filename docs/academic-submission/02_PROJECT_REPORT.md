# 02 — Complete Academic Project Report

**Project:** ShopSathi AI — An AI-Powered E-Commerce and Customer Support Platform
**Institution:** MBM University, Jodhpur (Department of Computer Science & Engineering, B.Tech Semester VII)
**Developers:** Mahendra Gurjar (`24UCSE4018`) & Kailash (`24UCSE4014`)

---

## 1. Introduction

E-commerce platforms handle complex multi-step state transitions: discovering items inside large catalogs, maintaining cart quantities across sessions, guaranteeing atomic inventory deduction at checkout, tracking logistics milestones, enforcing return eligibility cutoffs, and assisting shoppers in natural language. **ShopSathi AI** is engineered as a complete end-to-end solution combining a modern Indian retail marketplace with an AI-assisted shopping companion and a role-protected Admin Operations portal.

Unlike prototype templates powered by mock JSON arrays in the browser, every product, customer, address, cart item, order, payment ledger, return request, refund payout, AI conversation, and audit entry in ShopSathi AI is persisted in a normalized relational **SQLite** database (`shopsathi.db`) accessed through **FastAPI** and **SQLAlchemy ORM**.

---

## 2. Existing System & Limitations

Typical academic or baseline e-commerce implementations exhibit the following gaps:
- **Client-Side State Only**: Cart totals, orders, and stock counts exist only in `localStorage` or static arrays, allowing price tampering and double-spending of stock.
- **Weak Authentication**: Customer identity relies purely on unverified headers or plaintext demo credentials without token expiration or revocation.
- **Uncontrolled AI Chatbots**: Generic LLM prompts lack real-time database constraints, resulting in hallucinated SKUs, inaccurate discounts, or unauthorized leakage of another user's order data.
- **Missing Operational Tooling**: No centralized admin panel exists to inspect real-time revenue vs. pending COD collections, manage low-stock products, or audit customer escalations.
- **Ambiguous Payment Simulations**: Many demo checkouts pretend card numbers succeed without distinguishing simulated tests from real accounting revenue.

---

## 3. Proposed System

ShopSathi AI directly addresses every gap above:
- **Authoritative FastAPI Backend**: Computes subtotals, MRP savings, delivery fees (`Free >= ₹499`, else `₹49`), atomic inventory locks, and state transitions solely on the server.
- **Dual-Mode Auth Security**: Implements **bcrypt** hashing, **HS256 JWT** access tokens (`JWT_SECRET_KEY`), and server-side logout blacklisting (`revoked_tokens`) alongside backward-compatible legacy headers on core endpoints, while Admin endpoints strictly enforce DB `role == "admin"`.
- **Grounded Gemini AI (`google-genai`)**: Extracts user intent and parameters via `gemini-3.5-flash-lite`, executes validated SQLAlchemy queries on the server, and renders interactive product cards, comparison tables, and isolated conversation history—falling back seamlessly to multilingual rules (`English`, `Hindi`, `Hinglish`) when Gemini is unavailable.
- **Browser Voice Mode**: Supports hands-free Web Speech API interaction with acoustic mutex protection and formatted numeric/ID speech output.
- **Honest Payment Separation**: Functional **Cash on Delivery (COD)** accounting paired with a strictly isolated **`DEMO MODE`** online payment simulator that stores zero card/CVV/PIN data.
- **Postponed External Messaging Foundation**: Pre-built Kipps.AI WhatsApp webhook/notification module preserved behind `KIPPS_WHATSAPP_ENABLED=false` (`mocked_adapter_foundation`).

---

## 4. Functional Requirements

1. **Product Catalog & Discovery**: Browse 100 active SKUs (`PRD101`–`PRD200`) across 6 categories, filter by category/subcategory/brand/price/rating/stock/returnability, sort by price/rating/relevance/newest, paginate results, and search using English/Hindi/Hinglish keywords.
2. **Wishlist & Cart Management**: Save favorite products locally and synchronize persistent DB cart items (`POST /cart/sync`) with real-time stock limits.
3. **User Accounts & Addresses**: Register with validation, log in/out via JWT, update profile details, and manage multiple Indian shipping addresses (with 6-digit PIN and 10-digit mobile checks).
4. **Atomic COD Checkout**: Validate non-empty cart/items, verify stock availability, compute final totals server-side, prevent duplicate orders via `idempotency_key`, decrement product stock, and create `Order`, `OrderItem`, and COD `Payment` (`Pending`) rows atomically.
5. **Order Tracking, Cancellation, Returns & Refunds**: Track live order stages, cancel eligible pre-shipment orders (automatically restoring inventory), check 7-day return eligibility (rejecting non-returnable items), file returns, view refund ETA, and escalate disputes to Tier-2 support tickets.
6. **AI Shopping & Support Assistant**: Natural-language product search, budget recommendations, similar products, 2–4 item spec comparison, isolated conversation history CRUD, and customer-owned order lookup.
7. **Admin Control Center (`#/admin`)**: Real-time DB metrics, Product CRUD & stock adjustments, Order fulfillment status & tracking updates, COD collection toggle (`Pending` ➔ `Paid`), isolated Demo telemetry view, Customer enable/disable toggles, Grounded AI Business Insights, and WhatsApp monitor tab.

---

## 5. Non-Functional Requirements

- **Security**: Zero plaintext passwords (`bcrypt`), zero exposed secrets/keys in frontend JS or logs, parameterized ORM queries preventing SQL injection, global exception handler hiding raw tracebacks (`HTTP 500`), and sliding-window rate limiting (`AI_RATE_LIMIT_PER_MINUTE`, `WHATSAPP_RATE_LIMIT_PER_MINUTE`).
- **Performance**: SQLite configured with `PRAGMA journal_mode=WAL;`, `PRAGMA synchronous=NORMAL;`, composite indexes on hot columns (`orders`, `support_tickets`, `whatsapp_messages`), eager `joinedload` query optimization preventing N+1 queries, and `X-Process-Time` latency headers.
- **Reliability & Backward Compatibility**: Idempotent database initialization (`seed_db()`) and non-destructive `ALTER TABLE ... ADD COLUMN` / `CREATE INDEX IF NOT EXISTS` migrations preserve existing records across restarts.
- **Responsiveness & Usability**: Clean blue (`#2563EB`), navy (`#0F172A`), and cyan (`#06B6D4`) UI tested cleanly at `1440px`, `1280px`, `768px`, `375px`, and `320px` viewports with zero horizontal overflow or console errors.

---

## 6. Technology Stack

| Layer | Technology / Library | Purpose in ShopSathi AI |
|---|---|---|
| **Frontend UI** | Vanilla JavaScript ES6, HTML5, CSS3 | 15 modular views (`router.js`), zero external UI bloat |
| **Frontend Build** | Vite (`^6.3.0` / `6.4.3`) | Asset bundling (`dist/index.html`, CSS/JS chunks) served at `/app/` |
| **Backend Web Framework** | FastAPI (`>=0.110.0`), Uvicorn (`>=0.28.0`) | Async/sync REST endpoints with OpenAPI `/docs` & `/redoc` |
| **ORM & Database** | SQLAlchemy (`>=2.0.28`), SQLite | 19 relational tables in `shopsathi.db` |
| **Validation** | Pydantic v2 (`>=2.6.4`) | Strict request/response contracts & `extra="forbid"` checks |
| **Security & Auth** | `PyJWT` (`>=2.8.0`), `bcrypt` (`>=4.1.0`) | HS256 JWT tokens, password hashing, DB token revocation |
| **AI & LLM SDK** | `google-genai` (`>=3.9.0`), `gemini-3.5-flash-lite` | Server-side grounded intent extraction & response generation |
| **Speech Interface** | W3C Web Speech API | Browser-native `SpeechRecognition` & `SpeechSynthesis` |
| **Testing Stack** | `pytest` (`>=8.1.1`), `httpx`, Node.js, `playwright` | 106 backend, 55 AI/Voice QA, 10 smoke, 34 Playwright E2E checks |

---

## 7. System Architecture

*(Full architectural breakdown and diagrams are detailed in [`03_SYSTEM_ARCHITECTURE.md`](03_SYSTEM_ARCHITECTURE.md).)*
ShopSathi AI strictly decouples:
1. **Presentation Layer**: Vite ES6 SPA (`#/`, `#/products`, `#/checkout`, `#/admin`, floating `#ai-panel`).
2. **Application & AI Layer**: FastAPI HTTP routers (`/auth`, `/products`, `/cart`, `/orders`, `/payments`, `/customers`, `/returns`, `/refunds`, `/support`, `/ai`, `/whatsapp`, `/admin`, `/analytics`, `/health`) plus `/api/*` mirror.
3. **Persistence Layer**: SQLite (`shopsathi.db`) managed via `SessionLocal` and SQLAlchemy models.

---

## 8. Module-Wise Summary

*(Detailed in [`06_MODULE_DESCRIPTION.md`](06_MODULE_DESCRIPTION.md).)*
Core modules cover Storefront & 100-Product Catalog, Search & Multi-Facet Filtering, Cart & Wishlist, Auth & Address Management, Atomic Checkout & Inventory, COD Payment + Demo Simulator, Grounded Gemini AI + Voice, Returns/Refunds/Support, Admin Dashboard, and the disabled Kipps/WhatsApp adapter.

---

## 9. Database Design Summary

*(Complete schema & ER diagram in [`04_DATABASE_DESIGN.md`](04_DATABASE_DESIGN.md).)*
`19` normalized tables cover catalog (`products`), identity/security (`customers`, `addresses`, `revoked_tokens`), commerce (`cart_items`, `orders`, `order_items`, `payments`, `demo_payment_attempts`), support (`returns`, `refunds`, `support_tickets`, `audit_logs`), AI (`ai_conversations`, `ai_messages`, `product_views`), and future messaging (`whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`).

---

## 10. AI Integration Architecture

1. **Intent & Parameter Extraction**: `gemini_service.extract_shopping_intent_with_gemini()` parses natural language queries with a strict JSON system prompt (`temperature=0.25`, bounded `AI_TIMEOUT_SECONDS=12` via `ThreadPoolExecutor`), capped at `AI_RATE_LIMIT_PER_MINUTE=30`.
2. **Database Retrieval**: `recommendation_service.py` and `comparison_service.py` query real active `Product` rows (`stock > 0`), tags, views, and purchase frequency. Missing specifications are explicitly rendered as `"Not specified"`—never fabricated.
3. **Order Ownership Guard**: Private order/refund/return questions inside `/ai/chat` check authenticated customer ownership and return `401`/`403` protection rather than exposing another shopper's order.
4. **Deterministic Fallback**: If `GEMINI_API_KEY` is blank, `AI_ENABLED=false`, timeout triggers, or `429 RESOURCE_EXHAUSTED` occurs, `ai_assistant_service.py` executes deterministic multilingual fallback (`English`, `Hindi`, `Hinglish`) using the exact same live SQLite catalog/order results.

---

## 11. Payment Workflow

- **Cash on Delivery (Real Functional Method)**: Selected by default at `#/checkout`. `POST /orders/checkout` creates a confirmed COD order (`payment_status="Pending"`, `payment_reference="COD-{order_id}"`) and a corresponding row in `payments`. Authorized admins later collect payment (`PATCH /admin/orders/{id}/payment` or transition to `Delivered`), marking it `Paid`. Cancelled COD orders restore stock and update payment status to `Cancelled`.
- **Online Payment (`DEMO MODE`)**: Explicitly badged **DEMO MODE ONLY** in checkout (`UPI Demo`, `Card Demo`, `NetBanking Demo`). `POST /payments/demo/simulate` logs only into the isolated `demo_payment_attempts` table (`DEMO_SUCCESS` / `DEMO_FAILED`), refuses sensitive card/CVV/PIN inputs (`ConfigDict(extra="forbid")` -> `422`), and **never creates real `Payment` rows or marks any `Order` as `Paid`**. Legacy `POST /orders/payment/verify` is intentionally disabled (`400 Bad Request`).

---

## 12. Security Implementation

- Passwords hashed with `bcrypt` (`rounds=10`, sliced safely to 72 UTF-8 bytes) and never serialized in `CustomerResponse`.
- JWT Bearer (`HS256`) tokens carry `sub`, `role`, `jti`, `type="access"`, `iat`, `exp`; logout inserts `jti` into `revoked_tokens`.
- Production environments enforce non-empty `JWT_SECRET_KEY`; dev/test uses an ephemeral runtime random secret (`secrets.token_urlsafe(48)`).
- WhatsApp webhooks enforce HMAC-SHA256 verification (`X-Kipps-Signature` / `X-Webhook-Signature` / `X-Hub-Signature-256`) and replay deduplication via unique `external_message_id`.

---

## 13. Testing & Results

*(Complete test breakdown in [`07_TESTING_AND_RESULTS.md`](07_TESTING_AND_RESULTS.md).)*
All **`205 / 205`** automated tests and checks pass: `106` Backend Pytest tests, `55` Frontend AI/Voice QA tests, `10` Backend API Smoke checks, and `34` Playwright headless Chromium E2E checks across Storefront (`8`), E-Commerce/Admin (`10`), Gemini AI (`10`), and COD/Demo Payments (`6`), alongside clean Vite production bundling (`0` errors).

---

## 14. Limitations

1. **No Live Payment Gateway**: Only Cash on Delivery processes real orders; online payment is strictly a non-monetary educational simulation.
2. **WhatsApp / Kipps.AI Postponed**: Outbound messaging runs in `mocked_adapter_foundation` mode (`KIPPS_WHATSAPP_ENABLED=false`) until live provider credentials and endpoints are supplied.
3. **Single-Node SQLite**: Ideal for academic evaluation and moderate traffic; multi-instance horizontal scaling would require migrating to PostgreSQL.
4. **Browser Voice API Support**: Live microphone input (`SpeechRecognition`) requires Chromium-family browsers and HTTPS/`localhost` permissions.

---

## 15. Future Scope

1. **Merchant Payment Gateway Activation**: Integrate live Razorpay/PayU order & webhook signature verification once merchant keys are available.
2. **Live Kipps.AI WhatsApp Dispatch**: Enable `KIPPS_WHATSAPP_ENABLED=true` with verified webhook secrets and WhatsApp Business approved templates.
3. **PostgreSQL & Redis Cache**: Migrate database engine via `DATABASE_URL` and replace in-memory sliding-window rate limiting with Redis for multi-worker deployments.
4. **Multimodal Return Verification**: Accept customer-uploaded defect/damage photos using multimodal vision models to automate return approval.

---

## 16. Conclusion

ShopSathi AI successfully demonstrates a cohesive, secure, and well-tested AI-powered e-commerce platform suitable for academic minor-project evaluation and real-world software engineering portfolios. By combining clean ES6 frontend engineering, strict FastAPI transactional business logic, grounded Google Gemini (`gemini-3.5-flash-lite`) assistance, transparent payment boundaries, and comprehensive automated verification (`205/205` checks passed), the system achieves both functional completeness and architectural clarity.
