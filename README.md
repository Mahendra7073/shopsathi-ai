# ShopSathi AI — An AI-Powered E-Commerce and Customer Support Platform

> **B.Tech Computer Science and Engineering Minor Project — MBM University, Jodhpur**

[![Backend Tests](https://img.shields.io/badge/Backend%20Pytest-106%2F106%20Passed-16a34a?style=flat-square&logo=pytest)](https://github.com/Mahendra7073/shopsathi-ai)
[![Frontend AI Tests](https://img.shields.io/badge/Frontend%20AI-55%2F55%20Passed-2563eb?style=flat-square&logo=node.js)](https://github.com/Mahendra7073/shopsathi-ai)
[![Playwright E2E](https://img.shields.io/badge/Playwright%20E2E-34%2F34%20Passed-0ea5e9?style=flat-square&logo=playwright)](https://github.com/Mahendra7073/shopsathi-ai)
[![Smoke Tests](https://img.shields.io/badge/API%20Smoke-10%2F10%20Passed-06b6d4?style=flat-square)](https://github.com/Mahendra7073/shopsathi-ai)
[![Production Live](https://img.shields.io/badge/Production-Live%20on%20Render-8b5cf6?style=flat-square&logo=render)](https://shopsathi-ai.onrender.com/app/)

---

## Academic Project Details

| Academic Field | Information |
|---|---|
| **Project Title** | ShopSathi AI: An AI-Powered E-Commerce and Customer Support Platform |
| **Project Type** | B.Tech Computer Science and Engineering Minor Project |
| **Institution** | MBM University, Jodhpur |
| **Department** | Department of Computer Science and Engineering |
| **Semester** | Semester VII |
| **Academic Year** | 2026 |
| **Developer 1** | **Mahendra Gurjar** — Roll No. 24UCSE4018 |
| **Developer 2** | **Kailash** — Roll No. 24UCSE4014 |
| **Repository** | [https://github.com/Mahendra7073/shopsathi-ai](https://github.com/Mahendra7073/shopsathi-ai) |

---

## Abstract

**ShopSathi AI** (*"Shopping Companion"*) is a full-stack, AI-driven e-commerce and customer support platform built for the Indian retail market. The platform provides a 100-product catalog (`PRD101`–`PRD200`), JWT-secured customer & admin workflows, transactional Cash on Delivery (COD) checkout, an educational Online Payment `DEMO MODE` simulator, real-time shipment tracking, 7-day return eligibility & refund tracking, and an autonomous customer support system.

Built with **FastAPI**, **SQLAlchemy ORM**, **SQLite**, **Vite**, **Vanilla JavaScript ES6**, and the official **Google GenAI SDK (`gemini-3.5-flash-lite`)**, ShopSathi pairs complete e-commerce operations with a **Multilingual Smart Shopping & Support AI** (English, Hindi, Hinglish) and a **Real-Time Voice Assistant** (W3C Web Speech API). All product recommendations, side-by-side comparisons, and order responses are strictly grounded in live SQLite queries, with role-based JWT isolation preventing cross-customer data leakage. An isolated **Kipps.AI / WhatsApp integration foundation** is also implemented behind `KIPPS_WHATSAPP_ENABLED=false` (mocked outbound mode, postponed pending external provider credentials).

---

## 1. Problem Statement

Modern e-commerce platforms suffer from major customer service bottlenecks:
1. **Disjointed User Journeys**: Customers must navigate across disparate interfaces for product discovery, order tracking portals, return forms, and detached help desks.
2. **Static Scripted Chatbots**: Traditional e-commerce bots rely on static FAQs or ungrounded generative models that cannot execute transactions (such as cancellations or return requests) and risk hallucinating fake products, prices, tracking numbers, or policy terms.
3. **Dead-End Frustrations**: When an order dispute arises (e.g. duplicate payment deductions), bots trap shoppers in loops rather than cleanly routing context to human supervisors.
4. **Language & Accessibility Barriers**: Millions of Indian consumers communicate in Hindi, Hinglish, or prefer natural conversational voice calls over typing lengthy text.
5. **Customer Data Privacy Risks**: Loose authorization often leaks order records and customer contact details across user sessions.

---

## 2. Project Objectives

The key engineering objectives of ShopSathi AI are:
1. **Full-Stack E-Commerce Platform**: Deliver a responsive 15-page Single Page Application with a 100-product catalog (`PRD101`–`PRD200`), multi-facet search/filters, wishlist, DB-persisted cart, saved addresses, atomic COD checkout, and an Admin Control Center.
2. **Grounded Gemini + Deterministic AI Assistant**: Combine Google Gemini (`gemini-3.5-flash-lite`) via `google-genai` with SQLite product grounding, side-by-side comparison, isolated conversation history, and zero-key deterministic fallback across English, Hindi, and Hinglish.
3. **Browser Voice Assistant**: Integrate the W3C Web Speech API (`SpeechRecognition` + `SpeechSynthesis`) with speech formatting, audio waveform feedback, and low-latency sentence streaming.
4. **JWT Security & Strict Customer Isolation**: Enforce bcrypt password hashing, JWT Bearer authentication with token revocation, server-side ownership checks (`401` / `403`), rate limiting, and `require_admin` RBAC guards.
5. **Deterministic Policy & Payment Rules**: Implement atomic COD stock reservation/restoration, honest `DEMO MODE` online payment simulation strictly separated from real revenue, 7-day post-delivery return guards, and Tier-2 human ticket escalation.
6. **Modular WhatsApp Future Foundation**: Provide a verified HMAC-signed Kipps.AI webhook/notification adapter disabled by default (`mocked_adapter_foundation`) ready for future activation once provider credentials are provisioned.
7. **Comprehensive Automated Verification**: Maintain 100% pass coverage across **205 automated checks** (106 backend Pytest tests, 55 frontend AI tests, 10 API smoke tests, and 34 Playwright E2E browser checks).

---

## 3. Key Features

* 🛍️ **100-Product Indian Storefront Catalog**: 100 seeded products (`PRD101`–`PRD200`) across 6 categories (**Electronics**, **Fashion**, **Footwear**, **Home & Kitchen**, **Beauty & Personal Care**, **Sports & Fitness**) with bespoke local SVG illustrations, MRP/discount pricing, paginated discovery, multi-facet filters, and sorting.
* 📦 **Database-Backed Orders, Cart & Inventory**: Atomic COD checkout with idempotency keys, transactional stock deduction/cancellation restoration, address book, and milestone tracking (`Processing`, `Confirmed`, `Packed`, `Shipped`, `Out for Delivery`, `Delivered`, `Cancelled`).
* 💳 **COD + Educational Online Payment DEMO MODE**: Cash on Delivery is the sole real functional payment method; Online Payment is strictly `DEMO MODE` (zero real charges, never marks an order as genuinely Paid, metrics isolated).
* 🤖 **Gemini Smart Shopping & Support AI**: Floating chat drawer (`AiLauncher.js`) powered by `gemini-3.5-flash-lite` (`POST /ai/chat`) with live DB product cards, `+ Cart`, spec comparison (`POST /ai/compare`), persisted conversation memory, English/Hindi/Hinglish NLP, and automatic deterministic fallback.
* 🎙️ **Real-Time Browser Voice Assistant**: Hands-free voice conversations using W3C Web Speech API with spoken ID formatting (`ORD1001` ➔ `O R D 1 0 0 1`).
* 🛡️ **JWT RBAC & Customer Data Isolation**: Bcrypt authentication (`/auth/*`), token revocation blacklist, role-based Admin guards, rate limiting, and strict cross-account `403 Forbidden` isolation.
* 🛠️ **Admin Control Center (`#/admin`)**: Live DB KPIs, Product/Inventory CRUD, Order fulfillment transitions, Customer toggles, Real COD vs. Demo payment telemetry, Grounded AI Business Insights, and WhatsApp Support monitor.
* 📱 **WhatsApp / Kipps.AI Future-Integration Foundation (Postponed)**: Isolated adapter (`/whatsapp/*`) disabled by default (`KIPPS_WHATSAPP_ENABLED=false`) with HMAC signature verification, replay protection, and mocked outbound dispatch pending external credentials.
* ⚖️ **Returns, Refunds & Tier-2 Support**: 7-day post-delivery return eligibility engine, hygiene/non-returnable item guards, refund status tracking, and human-escalated support tickets.
* 🧪 **205 Automated Checks**: 106 backend Pytest tests, 55 frontend AI QA tests, 10 API smoke tests, and 34 Playwright E2E checks across desktop and mobile viewports.

---

## 4. Technology Stack

| Layer | Technologies | Purpose |
|---|---|---|
| **Frontend Framework** | Vanilla JavaScript (ES6 Modules), HTML5, CSS3 | Single Page Application (15 views), zero framework bloat |
| **Build & Bundler** | Vite v6.x | Module bundling, hot reload, production optimization |
| **Backend Framework** | Python 3.12, FastAPI, Uvicorn (ASGI) | High-performance asynchronous REST API server |
| **ORM & Database** | SQLAlchemy ORM v2.0, SQLite (`shopsathi.db`) | 19 relational tables, safe schema migrations & seeding |
| **Authentication & Security** | PyJWT, Bcrypt, In-Memory Rate Limiter | Stateless JWT auth, token revocation, HMAC webhook checks |
| **Data Validation** | Pydantic v2 | Request/response schema contracts and type safety |
| **AI & LLM Engine** | Google GenAI SDK (`gemini-3.5-flash-lite`) + Regex Fast-Path | DB-grounded shopping recommendations, comparison & multilingual fallback |
| **Voice & Speech** | W3C Web Speech API (`SpeechRecognition`, `SpeechSynthesis`) | Browser-native voice input and audio streaming |
| **Testing** | Pytest, Httpx/TestClient, Node.js, Playwright | 205 unit, integration, API smoke, AI QA, and E2E browser tests |
| **DevOps & Cloud** | Docker (`python:3.12-slim`), Render Web Services, GitHub Actions | CI/CD pipeline and cloud container deployment |

---

## 5. System Architecture

ShopSathi AI employs a decoupled 3-tier architecture separating presentation, autonomous agent logic, application business rules, and relational persistence.

```
                        CUSTOMER INTERACTION LAYER
               ┌──────────────────────────────────────────┐
               │  Web Browser SPA (11 Views)              │
               │  Chat Agent (Floating Slideout Drawer)   │
               │  Voice Assistant (W3C Web Speech API)    │
               └────────────────────┬─────────────────────┘
                                    │ HTTP Requests
                                    │ X-Customer-ID Header (Auth)
                                    ▼
                    SHOPSATHI FASTAPI BACKEND LAYER
               ┌──────────────────────────────────────────┐
               │  Routers: Products, Orders, Returns,     │
               │           Refunds, Support, Analytics    │
               │  Security: Customer isolation (401/403)  │
               │  Business Rules: 7-day return policy     │
               │  Tier-2 Human Escalation Pipeline        │
               │  Structured Audit Logging                │
               └────────────────────┬─────────────────────┘
                                    │ SQLAlchemy ORM
                                    ▼
                       DATA PERSISTENCE LAYER
               ┌──────────────────────────────────────────┐
               │  SQLite Database (shopsathi.db)          │
               │  7 Relational Tables                     │
               │  Products, Orders, Customers, Returns,   │
               │  Refunds, Support Tickets, Audit Logs    │
               └──────────────────────────────────────────┘
```

![ShopSathi AI Architecture Diagram](docs/assets/architecture.png)

### End-to-End Autonomous Request Flow

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer / Browser
    participant AI as AI Engine (AiLauncher.js)
    participant API as FastAPI Backend (Uvicorn)
    participant DB as SQLite (SQLAlchemy)

    Customer->>AI: Types "Where is my order ORD1001?"
    Note over AI: Local Intent Detection (0.012 ms)<br/>Intent: TRACKING, OrderID: ORD1001
    AI->>API: GET /orders/ORD1001 [Header: X-Customer-ID: CUST101]
    Note over API: Security check (verify ownership)<br/>X-Process-Time: ~4.0 ms
    API->>DB: Query Order(order_id='ORD1001')
    DB-->>API: Order record (Status: Out for Delivery)
    API-->>AI: HTTP 200 JSON Response
    Note over AI: Natural Language Formatting + Quick Action Buttons
    AI-->>Customer: Displays status & delivery timeline
```

---

## 6. Frontend Modules & Views

The frontend is a modular Single Page Application featuring client-side hash routing:

1. **Home (`#/`)**: Promotional storefront hero, 6 category cards, Deal of the Day, Trending Products, Best Sellers (demo picks), Department tabs, AI Shopping Assistant promo banner, and Trust pillars.
2. **Products (`#/products`)**: 4-column desktop / 2-column mobile grid across 100 products with sidebar filters (category, subcategory, brand, min/max price, rating, in-stock, returnable), sorting, active filter chips, and pagination.
3. **Product Detail (`#/products/:id`)**: Product image gallery, brand/rating badges, MRP & discount savings, technical specifications table, demo pincode delivery estimator, wishlist & stock-capped Add to Cart, related products, and Ask ShopSathi AI CTA.
4. **Cart (`#/cart`) & Wishlist (`#/wishlist`)**: Persistent `localStorage` stores with product thumbnails, stock-capped quantities, and Move-to-Cart support.
5. **Checkout (`#/checkout`)**: Contact & shipping address form, saved addresses, order summary, **Cash on Delivery (COD)** (the only currently functional payment method), and optional **Online Payment (`DEMO MODE`)** educational simulator (zero real charge, zero credential inputs, isolated from real revenue; see [docs/PAYMENTS_COD_DEMO.md](docs/PAYMENTS_COD_DEMO.md)).
6. **My Orders (`#/orders`)**: Real-time order list filtered by authenticated customer, with status badges across 52 orders.
7. **Order Detail (`#/orders/:id`)**: 6-step visual delivery timeline (`Order Placed` ➔ `Confirmed` ➔ `Packed` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered`) with cancellation guards.
8. **Returns & Refunds (`#/returns`)**: Return submission wizard (eligibility check, reason input, submission) and live refund payout tracker.
9. **Support Center (`#/support`)**: Ticket generation form, category selector, priority level, and human escalation trigger.
10. **Customer Profile (`#/profile`)**: Profile identity, customer ID, email, phone, and role badge.
11. **Login Switcher (`#/login`)**: Fast demo profile switcher (`CUST101` Mahendra Gurjar, `CUST102` Admin, `CUST103` HR, `CUST104` Kailash, `CUST105` Guest).
12. **Info & Policy Pages (`#/info/:slug`)**: About, Contact, Privacy Policy, Terms of Service, and Return Policy pages.

---

## 7. Backend REST API Modules

The FastAPI backend exposes **14 modular routers** mounted directly and under the `/api` alias (see [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md)):

```
FastAPI Application
├── /health                        # GET: System uptime and health verification
├── /auth                          # POST/GET: Registration, JWT login, profile, logout revocation
├── /products                      # GET/POST: 100-product catalog, search, filters, view tracking
├── /cart                          # GET/POST/PATCH/DELETE: Persistent DB cart & stock validation
├── /orders                        # GET/POST: Atomic COD checkout, tracking timeline, cancellation
├── /payments                      # GET/POST: COD payment status + isolated DEMO MODE simulator
├── /customers                     # GET/POST/PATCH/DELETE: Profile, order history & saved addresses
├── /returns                       # POST: Return eligibility and request creation
├── /refunds                       # GET/POST: Payout status tracking
├── /support                       # GET/POST: Support tickets and human escalation
├── /ai                            # GET/POST/DELETE: Gemini 3.5 Flash Lite chat, compare, history
├── /whatsapp                      # GET/POST/PATCH: Postponed Kipps.AI adapter (disabled by default)
├── /admin                         # GET/POST/PATCH/DELETE: RBAC KPIs, CRUD, fulfillment, AI insights
├── /analytics                     # GET: Observability metrics and execution audit logs
├── /static                        # Static files: Legacy Operations Console
└── /app                           # Static files: Production Frontend SPA
```

---

## 8. Database Design & Entities

The database utilizes **SQLAlchemy ORM** managing **19 relational tables** in `shopsathi.db` with WAL journaling, foreign keys, and composite indexes (`orders`, `support_tickets`, `whatsapp_messages`) — see [`docs/DATABASE.md`](docs/DATABASE.md) for the complete schema reference:

```mermaid
erDiagram
    CUSTOMER ||--o{ ADDRESS : saves
    CUSTOMER ||--o{ CART_ITEM : holds
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER ||--o{ SUPPORT_TICKET : creates
    CUSTOMER ||--o{ AI_CONVERSATION : owns
    CUSTOMER ||--o{ DEMO_PAYMENT_ATTEMPT : simulates
    PRODUCT ||--o{ ORDER_ITEM : contains
    ORDER ||--|{ ORDER_ITEM : includes
    ORDER ||--o| PAYMENT : records
    ORDER ||--o| RETURN_REQUEST : generates
    ORDER ||--o| REFUND : triggers
    ORDER ||--o{ SUPPORT_TICKET : references
    AI_CONVERSATION ||--o{ AI_MESSAGE : stores
```

---

## 9. Gemini AI, Smart Shopping & Voice Assistant

### Gemini-Powered & DB-Grounded Chat Agent
The AI assistant integrates `google-genai` (`gemini-3.5-flash-lite`) via backend `/ai/chat`, paired with client-side regex fast-path classification in `AiLauncher.js`:
* **Database Grounding**: All recommended product IDs, titles, prices, ratings, and stock counts come directly from live SQLite queries—Gemini never invents catalog products, prices, or tracking states.
* **Side-by-Side Comparison**: `POST /ai/compare` evaluates 2–4 products side-by-side and labels unavailable fields as `"Not specified"`.
* **Graceful Fallback**: When `GEMINI_API_KEY` is missing, rate-limited, or times out, deterministic multilingual logic seamlessly answers queries without crashing.
* **Multilingual Coverage**: Full support for **English**, **Hindi (Devanagari)**, and **Hinglish** (e.g., *"5000 ke andar achhe headphones dikhao"*).
* **Isolated Conversation Memory**: Per-customer sessions in `ai_conversations` / `ai_messages` with cross-user `403` isolation, Start New Conversation, Clear History, and Retry controls.

### Real-Time Voice Assistant
The Voice Assistant leverages the browser-native **W3C Web Speech API**:
* **Speech Input**: `SpeechRecognition` / `webkitSpeechRecognition` with live speech-to-text transcript.
* **Speech Output**: `window.speechSynthesis` with character spacing for alphanumeric IDs (`ORD1001` ➔ `O R D 1 0 0 1`, `₹2499` ➔ `2499 rupees`).
* **Time-to-First-Audio**: Punctuation-based sentence chunking begins audio playback quickly.
* **Acoustic Mutex Lock**: Speech recognition is automatically paused while audio plays, eliminating self-hearing feedback loops.

---

## 10. Authentication & Customer Data Privacy

```mermaid
flowchart TD
    Req[Incoming HTTP Request] --> CheckAuth{Bearer JWT or<br/>Legacy X-Customer-ID?}
    CheckAuth -- Missing / Revoked / Guest CUST105 --> PubCheck{Is Public Route?<br/>health, products}
    PubCheck -- Yes --> Allow[Serve 200 OK]
    PubCheck -- No --> Deny401[HTTP 401 Unauthorized]

    CheckAuth -- Authenticated --> RoleCheck{Admin Route?}
    RoleCheck -- Yes & Not Admin --> Deny403Admin[HTTP 403 Forbidden]
    RoleCheck -- No --> OwnerCheck{Does Resource Belong<br/>to Customer?}
    OwnerCheck -- No --> Deny403[HTTP 403 Forbidden<br/>Access Restricted]
    OwnerCheck -- Yes --> Allow
```

1. **JWT + Bcrypt Authentication**: Passwords are hashed with `bcrypt` (`never serialized`); login issues signed JWT tokens (`HS256`) tracked against `revoked_tokens` on logout.
2. **Admin RBAC (`require_admin`)**: Strict role verification from DB/JWT rejects spoofed headers and non-admin tokens with **HTTP 403 Forbidden**.
3. **Strict Cross-Customer Isolation**: Attempting to query an order, address, return, refund, AI conversation, or support ticket belonging to another customer returns **HTTP 403 Forbidden**.
4. **Rate Limiting & Secret Hygiene**: Rate limiters protect auth, AI, and webhook endpoints; `.env`, `GEMINI_API_KEY`, and `shopsathi.db` are never bundled into frontend builds or returned in API responses.

---

## 11. Installation & Local Setup

### Prerequisites
* Python 3.11 or 3.12
* Node.js v18 or v20+
* Git

### Step 1: Clone Repository
```bash
git clone https://github.com/Mahendra7073/shopsathi-ai.git
cd shopsathi-ai
```

### Step 2: Set Up Python Backend
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Step 3: Configure Environment Variables
```bash
cp .env.example .env
```

### Step 4: Run FastAPI Backend
```bash
python -m uvicorn app.main:app --reload --port 8000
```
On startup, `seed_db()` automatically creates `shopsathi.db` with 100 catalog products (`PRD101`–`PRD200`), 52 orders, 5 customer profiles, 3 refunds, 3 returns, and 3 support tickets.

### Step 5: (Optional) Run Frontend in Dev Mode
```bash
cd frontend
npm install
npm run dev
```
Frontend development server starts at `http://localhost:5173`.
The production built SPA is also served directly by FastAPI at `http://localhost:8000/app/`.

---

## 12. Testing & Verified Results

The repository features a multi-tiered automated testing suite with **205 total checks**:

```text
======================================================================
1. BACKEND PYTEST SUITE (106 Tests — Catalog, Auth, Checkout, Admin, AI, COD/Demo, WhatsApp)
   Command: python -m pytest tests/ -v
   Result:  106 passed (100% Pass)
======================================================================
2. FRONTEND AI AGENT QA SUITE (55 Tests)
   Command: cd frontend && npm test
   Result:  QA TEST SUMMARY: 55 PASSED | 0 FAILED | 55 TOTAL
======================================================================
3. BACKEND API SMOKE TESTS (10 Scenarios)
   Command: python scripts/smoke_test.py
   Result:  All 10 Smoke Tests PASSED successfully!
======================================================================
4. PLAYWRIGHT STOREFRONT & RESPONSIVE SUITE (8 Checks)
   Command: node frontend/tests/e2e_storefront.mjs
   Result:  8 PASSED | 0 FAILED (1440px, 1280px, 768px, 375px, 320px)
======================================================================
5. PLAYWRIGHT PHASE 2 FULL-STACK E2E SUITE (10 Checks)
   Command: node frontend/tests/e2e_phase2.mjs
   Result:  10 PASSED | 0 FAILED (Auth, Cart, Checkout, Confirmation, Admin)
======================================================================
6. PLAYWRIGHT PHASE 3 AI INTELLIGENCE E2E SUITE (10 Checks)
   Command: node frontend/tests/e2e_phase3.mjs
   Result:  10 PASSED | 0 FAILED (AI Recs, Compare, Auth Orders, History, Mobile)
======================================================================
7. PLAYWRIGHT PHASE 4 COD & ONLINE DEMO MODE SUITE (6 Checks)
   Command: node frontend/tests/e2e_phase4_payments.mjs
   Result:  6 PASSED | 0 FAILED (COD Checkout, Demo Mode Isolation, Admin COD Controls)
======================================================================
8. FRONTEND VITE PRODUCTION BUILD
   Command: cd frontend && npm run build
   Result:  built with 0 errors
======================================================================
TOTAL AUTOMATED CHECKS: 205 / 205 PASSED
======================================================================
```

---

## 13. Live Deployment & Demo Credentials

* **Production Web Application**: [https://shopsathi-ai.onrender.com/app/](https://shopsathi-ai.onrender.com/app/)
* **Admin Control Center (Frontend SPA)**: `#/admin` (Requires Administrator JWT)
* **Interactive Swagger API Documentation**: `/docs`
* **Uptime Health Check API**: `/health`

### Pre-Seeded Demo Accounts (JWT Authenticated via `/auth/login`)

| Customer ID | Identifier / Email | Password (Local Demo Default) | Role | Purpose |
|---|---|---|---|---|
| `CUST101` | `mahendra.gurjar@shopsathi.ai` | `ShopSathi@123` (env: `DEMO_CUSTOMER_PASSWORD`) | `customer` | Primary shopper demo (`ORD1001`, saved address `ADDR101`) |
| `CUST102` | `admin@shopsathi.ai` | `Admin@123` (env: `ADMIN_DEMO_PASSWORD`) | `admin` | Administrator access to `#/admin` & `/admin/*` endpoints |
| `CUST103` | `hr@shopsathi.ai` | `ShopSathi@123` | `customer` | Return eligibility & support testing (`ORD1003`) |
| `CUST104` | `kailash@shopsathi.ai` | `ShopSathi@123` | `customer` | Customer order history demo |
| `CUST105` | Guest Browse | — | `guest` | View-only catalog browsing (account/checkout/admin blocked) |

> **Security Note**: Never deploy with default demo passwords or an unset `JWT_SECRET_KEY`. Always generate a random `JWT_SECRET_KEY` and configure `ADMIN_DEMO_PASSWORD` in `.env` before production deployment. See [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md) and [`docs/DATABASE.md`](docs/DATABASE.md) for complete Phase 2 API and schema specifications.

---

## 14. Screenshots of Working Application

Genuine screenshots captured from the running application (`26` views — see [`docs/SCREENSHOTS.md`](docs/SCREENSHOTS.md)):

| View | Screenshot | Route / Interface |
|---|---|---|
| **Home Page** | ![Home](docs/screenshots/latest/01-home.png) | `#/` |
| **Category View** | ![Category](docs/screenshots/latest/19-category-electronics.png) | `#/products?category=Electronics` |
| **Product Catalog** | ![Products](docs/screenshots/latest/02-products.png) | `#/products` |
| **Product Detail** | ![Product Detail](docs/screenshots/latest/03-product-detail.png) | `#/products/PRD101` |
| **Shopping Cart** | ![Cart](docs/screenshots/latest/04-cart.png) | `#/cart` |
| **Checkout Flow (COD + Demo)** | ![Checkout](docs/screenshots/latest/05-checkout.png) | `#/checkout` |
| **Order History** | ![Orders](docs/screenshots/latest/06-orders.png) | `#/orders` |
| **Order Timeline** | ![Order Detail](docs/screenshots/latest/07-order-detail.png) | `#/orders/ORD1001` |
| **Returns & Policy** | ![Returns](docs/screenshots/latest/08-returns.png) | `#/returns` |
| **Refund Tracker** | ![Refund Status](docs/screenshots/latest/09-refund-status.png) | `#/returns` |
| **Customer Support** | ![Support](docs/screenshots/latest/10-support.png) | `#/support` |
| **Customer Profile** | ![Profile](docs/screenshots/latest/11-profile.png) | `#/profile` |
| **Profile Switcher** | ![Login](docs/screenshots/latest/12-login.png) | `#/login` |
| **Smart AI Chat** | ![Chat Agent](docs/screenshots/latest/13-chat-assistant.png) | Floating drawer (`#ai-panel`) |
| **AI Recommendations** | ![AI Recommendations](docs/screenshots/latest/24-ai-recommendations.png) | Floating drawer (`#ai-panel`) |
| **Voice Assistant** | ![Voice Agent](docs/screenshots/latest/14-voice-assistant.png) | Audio modal (`#ai-voice-panel`) |
| **Admin Control Center** | ![Admin Portal](docs/screenshots/latest/21-admin-portal.png) | `#/admin` |
| **Admin Orders** | ![Admin Orders](docs/screenshots/latest/22-admin-orders.png) | `#/admin` (Orders Tab) |
| **Admin AI Insights** | ![Admin Insights](docs/screenshots/latest/23-admin-ai-insights.png) | `#/admin` (AI Insights Tab) |
| **Admin COD & Demo Payments** | ![Admin Payments](docs/screenshots/latest/25-admin-payments-demo.png) | `#/admin` (Payments & Demo Tab) |
| **Admin WhatsApp Monitor** | ![Admin WhatsApp](docs/screenshots/latest/26-admin-whatsapp.png) | `#/admin` (WhatsApp Support Tab) |
| **Legacy Ops Console** | ![Admin](docs/screenshots/latest/15-admin-dashboard.png) | `/static/index.html` |
| **Swagger API Docs** | ![Swagger](docs/screenshots/latest/16-swagger-docs.png) | `/docs` |
| **Mobile Home** | ![Mobile Home](docs/screenshots/latest/17-mobile-home.png) | Mobile viewport (375×812) |
| **Mobile Products** | ![Mobile Products](docs/screenshots/latest/20-mobile-products.png) | Mobile viewport (375×812) |
| **Mobile Orders** | ![Mobile Orders](docs/screenshots/latest/18-mobile-orders.png) | Mobile viewport (375×812) |

---

## 15. Limitations, Integration Status & Future Scope

### Current Scope & Known Limitations
1. **Payment Gateway Status (COD Only + Demo Mode)**: **Cash on Delivery (COD)** is the only functional payment method connected to real database orders and revenue. The optional **Online Payment** panel is strictly an educational `DEMO MODE` simulator—zero real money is charged, zero card/CVV/UPI PIN fields are collected, and simulated outcomes never mark an actual order as `Paid` (see [`docs/PAYMENTS_COD_DEMO.md`](docs/PAYMENTS_COD_DEMO.md)).
2. **WhatsApp / Kipps.AI Integration Status (Postponed / Mocked Foundation)**: Live WhatsApp messaging and external Kipps.AI dispatch are **postponed** because official provider credentials and endpoints are not configured. All Phase 4B models, HMAC-verified webhooks, ownership guards, notification templates, UI controls, and tests are preserved safely with `KIPPS_WHATSAPP_ENABLED=false` (`mode: "mocked_adapter_foundation"`). No actual WhatsApp messages are sent (see [`docs/KIPPS_AI_INTEGRATION.md`](docs/KIPPS_AI_INTEGRATION.md)).
3. **Browser Voice Dependency**: The Voice Assistant relies on the W3C Web Speech API, which requires browser microphone permissions and functions most reliably in Chromium browsers.
4. **Single-Node SQLite**: Suitable for minor project evaluation and single-instance deployments; high-concurrency multi-worker production deployments would migrate to PostgreSQL.

### Future Scope
1. **Live Payment Gateway Integration (Deferred)**: Connect Razorpay/PayU with server-side webhook signature verification once merchant KYC credentials are provisioned.
2. **Live Kipps.AI / WhatsApp Activation**: Enable `KIPPS_WHATSAPP_ENABLED=true` once official Kipps.AI API credentials, base URL, and webhook secret are configured.
3. **Multi-Modal Vision Inspection**: Allow customers to upload packaging photos for automated damage classification and return triage.

---

## 16. Repository Structure

```
ShopSathi-AI-Minor-Project/
├── .github/workflows/ci.yml      # Automated CI workflow
├── app/                          # FastAPI backend application (14 routers, 12 services, 19 models)
│   ├── main.py                   # App initialization, CORS, middleware, router mounts
│   ├── models.py                 # 19 SQLAlchemy ORM tables & performance indexes
│   ├── schemas.py                # Pydantic v2 e-commerce & AI schemas
│   ├── schemas_whatsapp.py       # WhatsApp/Kipps adapter Pydantic schemas
│   ├── core/                     # database.py, security.py, rate_limit.py, logging_config.py
│   ├── services/                 # ai_assistant, gemini, recommendation, comparison, ai_insights,
│   │                             # order, payment, catalog_seed, seed_data, kipps, whatsapp
│   ├── routers/                  # health, auth, products, cart, orders, payments, customers,
│   │                             # returns, refunds, support, ai, whatsapp, admin, analytics
│   └── static/                   # Legacy dark operations console
├── frontend/                     # Vite Vanilla ES6 Single Page Application (15 views)
│   ├── src/
│   │   ├── main.js, router.js    # SPA bootstrap & client-side hash router
│   │   ├── store/index.js        # Reactive cart, wishlist & JWT session store
│   │   ├── services/api.js       # Centralized REST client & safe error normalization
│   │   ├── utils/html.js         # Shared XSS-safe HTML/attribute escaping helpers
│   │   ├── components/           # Header, Footer, ProductCard, Modal, Toast, Logo, AiLauncher
│   │   ├── pages/                # 15 pages (Home, Products, ProductDetail, Cart, Checkout,
│   │   │                         # OrderConfirmation, Orders, OrderDetail, Returns, Support,
│   │   │                         # Profile, Login, Wishlist, Info, AdminDashboard)
│   │   └── styles/               # Design tokens, component & responsive CSS
│   ├── tests/                    # 55 AI/Voice QA tests + 4 Playwright E2E suites (34 checks)
│   └── dist/                     # Vite production bundle served by FastAPI at /app/
├── tests/                        # Backend Pytest suite (14 test modules, 106 tests)
├── scripts/                      # smoke_test.py, benchmark_backend.py, capture_latest_screenshots.js
├── docs/                         # Technical documentation, API references, WIKI & screenshots/latest/
├── .env.example                  # Safe environment variable template (no real secrets)
├── .gitignore                    # Excludes .env, *.db, venv, node_modules, caches
├── requirements.txt              # Python production dependencies (10 packages)
├── Dockerfile, Procfile, render.yaml
└── README.md
```

---

## 17. Academic Evaluation & Credits

This project was conceived, designed, and implemented as an academic **Minor Project** under the **Bachelor of Technology in Computer Science and Engineering** curriculum at **MBM University, Jodhpur**.

**Developers & Contributors:**
* **Mahendra Gurjar** — Roll No. 24UCSE4018, B.Tech CSE (Semester VII)
* **Kailash** — Roll No. 24UCSE4014, B.Tech CSE (Semester VII)

*Developed for academic and educational evaluation.*
