# 01 — Project Abstract & Proposal

**Project Title:** ShopSathi AI — An AI-Powered E-Commerce and Customer Support Platform
**Degree / Program:** Bachelor of Technology (Computer Science & Engineering — Semester VII Minor Project)
**Institution:** MBM University, Jodhpur
**Developers:** Mahendra Gurjar (`24UCSE4018`) & Kailash (`24UCSE4014`)
**Repository:** https://github.com/Mahendra7073/shopsathi-ai (`phase4-payments-whatsapp` branch)

---

## 1. Abstract

**ShopSathi AI** (*"Shopping Companion"*) is a full-stack web e-commerce and intelligent customer support platform tailored for Indian retail workflows. Unlike conventional online storefronts that separate product discovery, checkout, shipment tracking, returns, and help-desk queries across disconnected forms, ShopSathi AI unifies a **100-product Indian retail storefront (`PRD101`–`PRD200`)** with a **database-grounded multilingual AI Shopping & Support Assistant** (`English`, `Hindi`, and `Hinglish`) and a **browser-based Voice Assistant**.

The system is built using a modular three-tier architecture: a responsive **Vanilla JavaScript ES6 + Vite** Single Page Application (15 client routes), a **Python FastAPI** REST backend exposing 14 modular routers, and a **SQLite (`shopsathi.db`)** relational database managed through **SQLAlchemy ORM** across 19 normalized tables. Security is enforced through **bcrypt** password hashing, **HS256 JWT Bearer** authentication with token revocation (`revoked_tokens`), strict server-side customer ownership isolation (`401`/`403`), sliding-window rate limiting, and role-based Admin guards (`require_admin`).

The AI intelligence layer integrates the official **Google GenAI SDK (`google-genai`, model `gemini-3.5-flash-lite`)** alongside deterministic SQLite retrieval, enabling natural-language product search, budget recommendations, and side-by-side product comparisons while automatically falling back to deterministic multilingual rules whenever API credentials are missing, rate-limited, or timed out. Payment handling enforces **Cash on Delivery (COD)** as the sole functional transactional method alongside a clearly separated educational **Online Payment (`DEMO MODE`)** simulator, while a **Kipps.AI / WhatsApp integration layer** is preserved as a disabled/mocked future-integration foundation (`KIPPS_WHATSAPP_ENABLED=false`). Verification across **205 automated checks** confirms `100%` pass status without regressions.

---

## 2. Problem Statement

Conventional small- and medium-scale e-commerce web applications frequently exhibit five core engineering and user-experience problems:

1. **Fragmented Shopping & Post-Purchase Flows**: Shoppers switch repeatedly between catalog pages, separate order trackers, static FAQ pages, and email support forms.
2. **Ungrounded / Hallucinating Chatbots**: Generic LLM wrappers can invent product specifications, fabricate prices or tracking numbers, or overlook live inventory availability.
3. **Lack of Regional Language & Voice Accessibility**: Many Indian online buyers prefer conversational Hindi, transliterated Hinglish queries (e.g., *"5000 ke andar achhe headphones dikhao"*), or spoken voice interaction.
4. **Weak Customer Data Isolation & Client-Trusted Logic**: Student and prototype e-commerce systems often trust client-supplied prices, lack atomic inventory deduction against concurrent orders, or permit horizontal privilege escalation (`IDOR`) on order/return records.
5. **Misleading Payment & External Channel Claims**: Demo projects frequently simulate fake card payments while marking real orders `Paid`, or mix test telemetry into business revenue metrics.

---

## 3. Proposed Solution

ShopSathi AI resolves these limitations through five verified architectural pillars:

1. **Responsive Storefront & 100-SKU Catalog**: A blue/navy/cyan e-commerce UI organized across 6 retail departments (`Electronics`, `Fashion`, `Footwear`, `Home & Kitchen`, `Beauty & Personal Care`, `Sports & Fitness`) with 100 locally illustrated SVGs (`PRD101`–`PRD200`), faceted search, sorting, pagination, wishlist, and persistent DB-synced cart.
2. **Database-Grounded Gemini + Deterministic AI Engine**: Natural-language intents are classified and strictly grounded in live SQLite queries before formulating responses—ensuring Gemini (`gemini-3.5-flash-lite`) only cites real product IDs, actual prices, verified stock counts, and authenticated customer orders, with automatic fallback when offline/unconfigured.
3. **W3C Web Speech Voice Companion**: Native `SpeechRecognition` and `SpeechSynthesis` pipeline with ID spacing (`ORD1001` ➔ `O R D 1 0 0 1`) and microphone mutex protection.
4. **Atomic Transactional Backend & JWT RBAC**: Conditional SQLite stock updates (`WHERE stock >= qty`), checkout `idempotency_key` deduplication, strict server-side pricing (`Free delivery >= ₹499`, else `₹49`), order state transition validation, bcrypt + JWT auth, and dedicated Admin Control Center.
5. **Honest Payment Boundaries & Future-Ready Adapters**: Clear separation between functional **COD** orders and isolated **`DEMO MODE`** online payment simulations (zero card/CVV/PIN inputs), plus a modular HMAC-verified **Kipps.AI / WhatsApp adapter** disabled cleanly until live provider credentials are configured.

---

## 4. Project Objectives

1. Design and implement a responsive, commercial-grade e-commerce storefront (`15` SPA views, `100` products across `6` categories) without heavy frontend framework overhead.
2. Build a RESTful Python FastAPI backend backed by `19` relational SQLite tables with idempotent schema upgrades and seed synchronization.
3. Enforce strong application security: bcrypt password hashing, JWT authentication with revocation, customer ownership checks (`403 Forbidden`), Admin RBAC, rate limiting, and zero secret exposure.
4. Implement atomic COD checkout, transactional stock deduction/restoration, saved shipping addresses, shipment tracking, 7-day return eligibility rules, refund tracking, and Tier-2 support escalation.
5. Integrate Google Gemini (`gemini-3.5-flash-lite`) via `google-genai` for database-grounded shopping recommendations, product comparison, isolated conversation history, and Admin AI business insights with deterministic Hindi/English/Hinglish fallback.
6. Verify complete end-to-end reliability across automated Pytest unit/integration tests, API smoke tests, Frontend AI/Voice QA tests, and headless Chromium Playwright E2E suites.

---

## 5. Scope of the Project

### Included in Current Scope (`Phase 1`–`Phase 4`)
- Complete customer storefront: Home hero, 6 category landing filters, faceted search, Product Detail, Wishlist, DB-synced Cart, Address Book, COD Checkout, Order Confirmation, Order Timeline, Cancel/Return/Refund flows, Support Tickets, Profile, and Login/Register.
- Server-side Gemini AI Shopping Assistant + Voice UI + Admin AI Business Insights (`Most Purchased`, `Most Viewed`, `Category Demand`, sales trends).
- Cash on Delivery (COD) end-to-end fulfillment + isolated Online Payment `DEMO MODE` UI and telemetry.
- Admin Control Center (`#/admin`): KPIs, Product & Inventory CRUD, Order transition controls with courier/tracking assignment, COD payment collection controls, Customer enable/disable toggles, and WhatsApp Support monitor UI.
- Disabled/mocked **Kipps.AI WhatsApp** integration foundation (`/whatsapp/*`) complete with HMAC-SHA256 verification and unit tests.

### Out of Scope / Deferred
- Live online payment gateway processing (Razorpay, Stripe, Paytm) requiring merchant KYC credentials.
- Live external WhatsApp message dispatch via Kipps.AI (postponed until official `KIPPS_OUTBOUND_URL`, `KIPPS_API_KEY`, `KIPPS_AGENT_ID`, `KIPPS_WEBHOOK_SECRET`, and `WHATSAPP_VERIFY_TOKEN` are provisioned).
- Multi-node database clustering (PostgreSQL/Redis migration for horizontal scaling).

---

## 6. Expected Outcomes

- A clean, submission-ready full-stack web application runnable locally in under two minutes via Python + Node/Vite or FastAPI static bundle (`/app/`).
- Honest engineering transparency demonstrating real COD transactions, non-deceptive Demo Online Payment simulations, grounded LLM safeguards, and reproducible `205 / 205` automated test coverage.
- Modular documentation covering architecture, database ER schema, DFDs/UML diagrams, API specifications, setup steps, and viva defense preparation.
