# ShopSathi AI — System Architecture & Design Document

**B.Tech CSE Minor Project — MBM University, Jodhpur**
Mahendra Gurjar (24UCSE4018) · Kailash (24UCSE4014)

---

## 1. System Overview

ShopSathi AI is a full-stack AI-powered e-commerce and customer support platform. It integrates a Vanilla JavaScript Single Page Application frontend, a FastAPI Python backend, a SQLite database via SQLAlchemy ORM, and browser-based AI Chat and Voice assistants — all in one cohesive system.

```
                  +--------------------------------------+
                  |      Customer & Admin Browser SPA    |
                  |   15 Views + AI Chat + Voice UI      |
                  +------------------+-------------------+
                                     |
                                     | HTTP + JWT Bearer / X-Customer-ID
                                     |
                  +------------------v-------------------+
                  |    ShopSathi FastAPI Backend         |
                  |  AI (Gemini 3.5 Flash Lite + DB)     |
                  |  Auth | Cart | Products | Orders     |
                  |  Payments (COD/Demo) | Admin         |
                  |  Returns | Refunds | Support | WA*   |
                  +------------------+-------------------+
                                     |
                                     | SQLAlchemy ORM
                                     |
                  +------------------v-------------------+
                  |    SQLite Database (shopsathi.db)    |
                  |  19 Relational Tables (WAL + FK ON)  |
                  +--------------------------------------+
```
*\*`WA`: Kipps.AI / WhatsApp integration preserved as a disabled/mocked foundation (`KIPPS_WHATSAPP_ENABLED=false`).*

![ShopSathi AI Architecture Diagram](assets/architecture.png)

---

## 2. AI Assistant Architecture

The Chat Agent and Voice Assistant are built entirely within the browser and ShopSathi backend:

```
User Input (Text or Voice)
         |
         v
processAgentQuery()     ← JavaScript NLP (AiLauncher.js)
         |
   Pattern Matching
   (intent + params)
         |
         v
Backend REST API Call   ← fetch() with X-Customer-ID header
  GET /orders/{id}
  POST /returns
  GET /products/search
  POST /support/tickets
         |
         v
JSON Response           ← FastAPI + SQLAlchemy
         |
         v
Formatted Reply (Chat)  ← Markdown to HTML
     OR
Spoken Reply (Voice)    ← SpeechSynthesis API
```

---

## 3. Intent-to-Function Mapping

| User Intent | AI Tool Called | REST Endpoint | Method | Output |
|---|---|---|---|---|
| Order Tracking | `check_order_status` | `/orders/{order_id}` | GET | Status, delivery date |
| Return Eligibility | `check_return_eligibility` | `/orders/{id}/return-eligibility` | GET | Eligible boolean |
| Request Return | `create_return_request` | `/returns` | POST | Return ID |
| Refund Status | `check_refund_status` | `/orders/{id}/refund` | GET | Refund ID, payout date |
| Product Search | `search_products` | `/products/search` | GET | Matching products |
| Cancel Order | `cancel_order` | `/orders/{id}/cancel` | POST | Cancelled status |
| Create Ticket | `create_support_ticket` | `/support/tickets` | POST | Ticket ID |
| Human Escalation | `escalate_support_ticket` | `/support/tickets/{id}/escalate` | POST | Escalated status |

---

## 4. Database Entity Relationships

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER ||--o{ SUPPORT_TICKET : creates
    PRODUCT ||--o{ ORDER : contains
    ORDER ||--o| RETURN_REQUEST : has
    ORDER ||--o| REFUND : generates
    ORDER ||--o{ SUPPORT_TICKET : references

    CUSTOMER {
        string customer_id PK
        string name
        string phone
        string email
    }

    PRODUCT {
        string product_id PK
        string name
        string category
        string subcategory
        string brand
        float price
        float mrp
        float rating
        int review_count
        string image_url
        text specifications
        string tags
        boolean is_featured
        boolean returnable
    }

    ORDER {
        string order_id PK
        string customer_id FK
        string product_id FK
        string status
        datetime order_date
        string expected_delivery
    }

    RETURN_REQUEST {
        string return_id PK
        string order_id FK
        string reason
        string status
    }

    REFUND {
        string refund_id PK
        string order_id FK
        float amount
        string status
    }

    SUPPORT_TICKET {
        string ticket_id PK
        string customer_id FK
        string order_id FK
        string category
        string priority
        string status
        string assigned_to
    }
```

---

## 5. Security Architecture

| Layer | Mechanism | Enforcement |
|---|---|---|
| Authentication | `Authorization: Bearer <JWT>` (HS256) + bcrypt password hashing | Required for `/auth/me`, `/auth/addresses`, `/auth/logout`, `/admin/*`; preferred across customer routes |
| Legacy Compatibility | `X-Customer-ID` header fallback | Preserved for existing customer/order/return/refund/support integration & AI tools (never accepted for `/admin/*`) |
| Token Revocation | Server-side `revoked_tokens` (`jti`) table | Invalidates JWTs immediately upon `POST /auth/logout` |
| Role-Based Access | `require_admin` FastAPI dependency | Always reads `Customer.role` & `is_active` from SQLite; returns `403 Forbidden` to non-admins |
| Guest Blocking | `CUST105`/`GUEST` & `is_active == False` check | Treated as unauthenticated / blocked |
| API Key | `X-API-Key` header + env var | Optional; enforced if `SHOP_SATHI_API_KEY` is set |
| Error & SQL Protection | Global exception handler + SQLAlchemy ORM | No stack traces, no password hashes exposed |
| Secrets | Configured in `.env` (`JWT_SECRET_KEY`, etc.) | Never hardcoded or committed |

---

## 6. Order Management & Cancellation Workflow

```mermaid
flowchart TD
    A["Customer Places Order"] --> B["Processing"]
    B --> C["Confirmed"]
    C --> D["Packed"]
    D --> E["Shipped"]
    E --> F["Out for Delivery"]
    F --> G["Delivered"]

    B -- "Cancel Request (Allowed)" --> H["Cancelled"]
    C -- "Cancel Request (Allowed)" --> H
    D -- "Cancel Request" --> I["HTTP 400 Blocked: Dispatch Started"]
    E -- "Cancel Request" --> I
    F -- "Cancel Request" --> I
    G -- "Cancel Request" --> I
```

---

## 7. Return & Refund Evaluation Workflow

```mermaid
flowchart TD
    Start["Customer Requests Return for Delivered Order"] --> ChkHygiene{"Product Returnable? (e.g. PRD105 Hygiene Check)"}
    ChkHygiene -- "No (returnable=False)" --> RejectHygiene["Reject: Non-returnable hygiene item"]
    ChkHygiene -- "Yes" --> ChkTime{"Delivered <= 7 Days Ago?"}
    ChkTime -- "No (> 7 Days)" --> RejectTime["Reject: Exceeded 7-day policy window"]
    ChkTime -- "Yes (<= 7 Days)" --> Approve["Approve: Create ReturnRequest (RETXXXX)"]
    Approve --> Pickup["Schedule Courier Pickup (24-48 hrs)"]
    Pickup --> ItemReceived["Item Returned & Verified"]
    ItemReceived --> RefundInit["Initiate Refund Payout (REFXXXX)"]
    RefundInit --> RefundComplete["Amount Credited to Customer Source Account"]
```

---

## 8. AI-to-Human Support Escalation Pipeline

```mermaid
flowchart LR
    Customer["Customer Issue"] --> NLP["Chat / Voice Agent NLP"]
    NLP --> ToolExec{"Can AI resolve via Tool?"}
    ToolExec -- "Yes" --> Reply["Automated Resolution & Ground-truth Reply"]
    ToolExec -- "No / Complex Dispute" --> CreateTkt["create_support_ticket (High Priority)"]
    CreateTkt --> Escalate["escalate_support_ticket (Status: Escalated)"]
    Escalate --> Human["Tier 2 Human Support Manager Assigned"]
    Human --> Contact["Human Representative Contacts Customer"]
```

---

## 9. Modular Codebase & Directory Architecture

To ensure high maintainability, clear separation of concerns, and ease of academic review, the codebase is partitioned into distinct technical layers:

### 9.1 Backend Architecture (`app/`)
* **`app/core/`**: Infrastructure layer containing SQLite WAL/FK engine (`database.py`), bcrypt/JWT/RBAC security dependencies (`security.py`), sliding-window AI & webhook rate limiting (`rate_limit.py`), and observability audit logging (`logging_config.py`).
* **`app/services/`**: Application & AI services (`seed_data.py`, `catalog_seed.py`, `order_service.py`, `payment_service.py`, `gemini_service.py` via `google-genai` `gemini-3.5-flash-lite`, `recommendation_service.py`, `comparison_service.py`, `ai_assistant_service.py`, `ai_insights_service.py`, `kipps_service.py`, `whatsapp_service.py`).
* **`app/routers/`**: `14` modular REST API routers (`ai.py`, `auth.py`, `cart.py`, `admin.py`, `analytics.py`, `customers.py`, `health.py`, `orders.py`, `payments.py`, `products.py`, `refunds.py`, `returns.py`, `support.py`, `whatsapp.py`).
* **`app/models.py`, `app/schemas.py` & `app/schemas_whatsapp.py`**: `19` declarative SQLAlchemy ORM models and Pydantic v2 validation contracts.
* **`app/static/`**: Operations API tester dashboard and local SVG asset library (`app/static/images/`).
* **`app/main.py`**: Central ASGI entry point configuring CORS, latency middleware, router mounts (`/api/*`), and static SPA serving.

### 9.2 Frontend Architecture (`frontend/src/`)
* **`components/common/`**: Reusable atomic UI elements (`Logo.js`, `Modal.js`, `Toast.js`, `ProductCard.js` with synced backend cart actions).
* **`components/layout/`**: Structural layout components (`Header.js` with search bar, categories, admin link, mobile bottom nav; `Footer.js`).
* **`components/ai/`**: Conversational Smart AI Chat Drawer & Voice HUD (`AiLauncher.js` with grounded product cards, spec comparison table, conversation history & retry).
* **`pages/`**: `15` SPA views (`Home.js`, `Products.js`, `ProductDetail.js` with AI Similar/Compare/FBT, `Cart.js`, `Wishlist.js`, `Checkout.js`, `OrderConfirmation.js`, `Orders.js`, `OrderDetail.js`, `Returns.js`, `Support.js`, `Profile.js`, `Login.js`, `Info.js`, `AdminDashboard.js` with COD/Demo, AI Insights & WhatsApp monitor tabs).
* **`utils/`**: Shared XSS-safe escaping helpers (`html.js`).
* **`services/`**: Centralized API client (`api.js`) attaching Bearer JWT, `X-Customer-ID`, and `X-AI-Session` headers cleanly.
* **`store/`**: Reactive state store (`index.js`) managing JWT session, user profile, synced cart, and wishlist.
* **`tests/`**: Automated frontend QA testing suites (`test_ai_agent.js`, `e2e_storefront.mjs`, `e2e_phase2.mjs`, `e2e_phase3.mjs`, `e2e_phase4_payments.mjs`).
