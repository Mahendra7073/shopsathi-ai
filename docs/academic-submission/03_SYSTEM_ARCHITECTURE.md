# 03 — System Architecture

This document details the technical architecture of **ShopSathi AI** as verified in [app/main.py](../../app/main.py), [frontend/src/main.js](../../frontend/src/main.js), and [app/models.py](../../app/models.py).

---

## 1. High-Level 3-Tier Architecture

```mermaid
flowchart TB
    subgraph Client ["Presentation Tier (Browser / Vite ES6 SPA)"]
        SPA["15 Hash-Routed Views\n(Home, Products, Cart, Checkout, Admin, etc.)"]
        Store["Reactive Store\n(frontend/src/store/index.js)\nJWT + Cart + Wishlist Sync"]
        AIUI["Floating AI Launcher\n(AiLauncher.js)\nChat Drawer + W3C Voice Panel"]
        APIClient["REST Client\n(frontend/src/services/api.js)\nBearer JWT + X-Customer-ID"]
    end

    subgraph Backend ["Application & Intelligence Tier (Python FastAPI)"]
        MW["CORS + X-Process-Time + Global Error Handler"]
        Sec["Security & Rate Limit\n(bcrypt, HS256 JWT, RevokedToken, Sliding Window)"]
        Routers["14 API Routers (Direct + /api prefix)\nauth, products, cart, orders, payments,\ncustomers, returns, refunds, support, admin,\nai, whatsapp, analytics, health"]
        Services["Business Services\norder_service, payment_service,\nrecommendation_service, comparison_service,\nai_assistant_service, ai_insights_service"]
        Gemini["Gemini Adapter\n(gemini_service.py)\ngoogle-genai: gemini-3.5-flash-lite"]
        Kipps["Kipps.AI Adapter\n(kipps_service.py)\nDisabled / Mocked Foundation"]
    end

    subgraph Data ["Persistence Tier (SQLite + Local Assets)"]
        DB[("SQLite shopsathi.db\nWAL Mode + Foreign Keys ON\n19 Relational Tables")]
        Assets["Static SVG Assets\n(100 Product SVGs + 6 Category SVGs)"]
    end

    SPA --> Store --> APIClient
    AIUI --> APIClient
    APIClient -->|"HTTP / JSON"| MW --> Sec --> Routers
    Routers --> Services
    Services --> Gemini
    Services --> Kipps
    Services -->|"SQLAlchemy 2.0 ORM"| DB
    SPA -->|"GET /static/images/*"| Assets
```

---

## 2. Frontend Architecture

Built cleanly without external UI frameworks using **Vanilla JavaScript ES6 modules** bundled by **Vite**:
- **Entry & Routing**: [main.js](../../frontend/src/main.js) mounts `Header`, `#main-content`, `Footer`, and `AiLauncher`, then initializes hash routing across `15` registered routes via [router.js](../../frontend/src/router.js).
- **State Store**: [store/index.js](../../frontend/src/store/index.js) manages reactive subscriptions for `user`, `token`, local guest cart (`shopsathi_cart`), and wishlist (`shopsathi_wishlist`), syncing guest cart items into `/cart/sync` upon login.
- **API Abstraction & XSS Safety**: [services/api.js](../../frontend/src/services/api.js) handles token injection, `X-Customer-ID` compatibility, 401 session normalization, and asset URL resolution (`resolveImageUrl`), while [utils/html.js](../../frontend/src/utils/html.js) centralizes `escapeHtml` / `escapeAttr` sanitization across all views.
- **Production Serving**: `npm run build` compiles to `frontend/dist/`, mounted automatically by FastAPI at `/app/` (and `/assets/`).

---

## 3. Backend Architecture & API Layer

[app/main.py](../../app/main.py) initializes SQLite schema migrations and idempotent demo seeding (`seed_db()`), mounts CORS middleware, tracks per-request latency via `X-Process-Time`, registers a safe global exception handler (hiding tracebacks behind HTTP 500 JSON), and registers all **14 FastAPI routers** both at root (`/...`) and under `/api/...`:

| Router Module | Prefix | Responsibility |
|---|---|---|
| `health.py` | `/health` | Uptime & DB liveness probe |
| `auth.py` | `/auth` | Registration, JWT login/logout, profile, address CRUD |
| `products.py` | `/products` | 100-item catalog, facets, pagination, Hindi/Hinglish search, view tracking |
| `cart.py` | `/cart` | DB cart CRUD, stock cap validation, guest-to-DB sync |
| `orders.py` | `/orders` | Atomic COD checkout, idempotency, tracking, cancellation, stock restore |
| `payments.py` | `/payments` | Payment mode inspection (`COD` vs `DEMO_ONLY`) & isolated demo simulator |
| `customers.py` | `/customers` | Customer profile & customer-isolated order lookups |
| `returns.py` | `/returns`, `/orders` | 7-day return eligibility verification & return filing |
| `refunds.py` | `/refunds`, `/orders` | Refund status lookup & expected payout date |
| `support.py` | `/support` | Ticket creation, lookup & Tier-2 escalation |
| `ai.py` | `/ai` | AI status, grounded chat, recommendations, compare, isolated sessions |
| `whatsapp.py` | `/whatsapp` | Postponed Kipps.AI webhook/preferences/admin monitor (`KIPPS_WHATSAPP_ENABLED=false`) |
| `admin.py` | `/admin` | RBAC-protected KPIs, CRUD, fulfillment, COD collection, AI insights |
| `analytics.py` | `/analytics` | API audit log & latency summary metrics |

---

## 4. Database Architecture

- **Engine**: SQLite via SQLAlchemy `create_engine` in [app/core/database.py](../../app/core/database.py) with `check_same_thread=False` and `pool_pre_ping=True`.
- **SQLite Pragmas**: Every connection executes `PRAGMA journal_mode=WAL;`, `PRAGMA synchronous=NORMAL;`, and `PRAGMA foreign_keys=ON;` so relational cascades and concurrent reads perform reliably.
- **Safe Migrations**: `_ensure_column_migrations()` in [seed_data.py](../../app/services/seed_data.py) inspects existing columns (`PRAGMA table_info`) and applies additive `ALTER TABLE` / `CREATE INDEX IF NOT EXISTS` statements non-destructively before idempotent seeding.

---

## 5. Gemini AI Integration Architecture

1. **Configuration (`get_ai_config()`)**: Reads `GEMINI_API_KEY`, `GEMINI_MODEL` (default `gemini-3.5-flash-lite`), `AI_ENABLED`, and `AI_TIMEOUT_SECONDS` from backend `.env`—never exposed to frontend code.
2. **Bounded Execution (`_invoke_model()`)**: Calls official `google-genai` (`genai.Client`) inside a single-worker `ThreadPoolExecutor` enforcing transport + wall-clock timeout and mapping `429`/quota errors or exceptions safely to fallback status codes.
3. **Grounded Retrieval First**: Catalog recommendations, product comparisons, and order lookups are always queried from SQLite first (`recommendation_service.py`, `comparison_service.py`), ensuring the AI cannot fabricate prices, stock, or order records.
4. **Multilingual & Voice Continuity**: Supports English, Hindi, and Hinglish both via Gemini prompts and deterministic fallback regex rules + browser W3C Speech API.

---

## 6. Payment Architecture

- **Active Real Payment (`COD`)**: `payment_service.initiate_payment()` only permits `cod` for real checkouts (`SUPPORTED_REAL_PAYMENT_METHODS = {"cod"}`), creating both an `Order` (`payment_status="Pending"`) and a `Payment` row (`provider="cod"`). Admins collect COD via `PATCH /admin/orders/{order_id}/payment` or `Delivered` status updates.
- **Educational Simulation (`DEMO MODE`)**: `POST /payments/demo/simulate` logs only into `demo_payment_attempts` (`DEMO_SUCCESS` / `DEMO_FAILED`), strictly rejecting card/CVV/PIN inputs (`extra="forbid"`) and keeping demo metrics separated from revenue in `GET /admin/payments/overview` and `GET /admin/dashboard`.

---

## 7. Admin Architecture

Protected end-to-end by `require_admin` in [security.py](../../app/core/security.py), which checks the Bearer JWT against the live database row to confirm `customer.is_active == True` and `customer.role == "admin"` (header spoofing and non-admin JWTs receive `HTTP 403 Forbidden`). `#/admin` provides tabbed management over Overview KPIs, Products/Stock CRUD, Order Transitions, Payments & Demo Telemetry, Customer Accounts, Grounded AI Insights, and the disabled WhatsApp Support monitor.
