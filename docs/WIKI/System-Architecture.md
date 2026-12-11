# System Architecture

**ShopSathi AI** follows a decoupled 3-tier web architecture separating browser presentation, FastAPI REST business logic + Gemini AI orchestration, and dual SQLite / Neon PostgreSQL persistence.

```mermaid
flowchart TB
    subgraph Presentation ["Frontend Tier (Vite + Vanilla ES6 SPA — 15 Routes)"]
        UI["Storefront, Cart, Checkout & 17-Module Admin Views"]
        AIUI["Floating AI Chat Drawer & W3C Voice Panel"]
        Store["Reactive Store + Cross-Tab Sync + utils/html.js"]
    end

    subgraph Application ["Backend Tier (Python FastAPI — 16 Modular Routers)"]
        MW["CORS + Security Headers + X-Process-Time Header + Global Exception Handler"]
        Auth["Security & RBAC (bcrypt, HS256 JWT, revoked_tokens, 15-Role/31-Perm RBAC, Rate Limit)"]
        Services["Core Services (Order, COD/Demo Payment, Analytics, HRMS, ERP, AI Insights)"]
        Gemini["gemini_service.py (Single GEMINI_API_KEY -> gemini-3.5-flash-lite + Fallback)"]
        Kipps["kipps_service.py (Disabled / Mocked Adapter Foundation)"]
    end

    subgraph Persistence ["Data Tier (SQLite Local WAL / Neon PostgreSQL SSL — 34 Tables)"]
        DB[("SQLAlchemy 2.0 ORM\nSQLite (shopsathi.db) | Neon PostgreSQL (psycopg)")]
        SVG["Static Assets (100 Product SVGs + 6 Category SVGs)"]
    end

    UI --> Store --> MW
    AIUI --> MW
    MW --> Auth --> Services
    Services --> Gemini
    Services --> Kipps
    Services --> DB
    UI --> SVG
```

---

## End-to-End Request Flow

```mermaid
sequenceDiagram
    autonumber
    actor Shopper
    participant SPA as Frontend SPA (api.js)
    participant API as FastAPI Backend
    participant AI as Gemini / Fallback Engine
    participant DB as SQLite (shopsathi.db)

    Shopper->>SPA: Interacts with Catalog / Checkout / AI Drawer
    SPA->>API: HTTP Request (+ Bearer JWT)
    API->>DB: Verify JWT / Ownership & Rate Limit
    opt AI Chat Request
        API->>AI: Extract intent/budget JSON (gemini-3.5-flash-lite)
        AI-->>API: Structured intent (or deterministic fallback)
        API->>DB: Query real active Products / Customer Orders
    end
    DB-->>API: Grounded SQLite Records
    API-->>SPA: Validated Pydantic JSON (+ X-Process-Time header)
    SPA-->>Shopper: Updated DOM + Sanitized Product Cards / Order View
```

Next: Explore [Frontend Architecture](Frontend.md) and [Backend Architecture & API](Backend-API.md).
