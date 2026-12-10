# Project Overview

**ShopSathi AI** is a full-stack e-commerce marketplace and customer assistance application engineered around **Python FastAPI**, **SQLAlchemy ORM**, **SQLite (`19` relational tables)**, **Vanilla JavaScript ES6 + Vite (`15` SPA routes)**, and **Google Gemini (`gemini-3.5-flash-lite` via `google-genai`)**.

## Verified Capabilities Matrix

| Area | Implemented Behavior | Status |
|---|---|---|
| **Storefront & Catalog** | `100` products (`PRD101`–`PRD200`) across `6` retail categories with bespoke SVG illustrations, faceted filtering, sorting, and pagination | Functional |
| **Auth & RBAC** | `bcrypt` password hashing, `HS256` JWT Bearer sessions, `revoked_tokens` logout blacklist, saved Indian PIN addresses, `require_admin` RBAC | Functional |
| **Cart, Checkout & Orders** | DB-persisted cart sync, atomic stock deduction (`stock >= qty`), `idempotency_key` deduplication, timeline tracking, cancellation stock restore | Functional |
| **Payments** | **Cash on Delivery (`cod`)** creates real orders & payment rows (`Pending` ➔ Admin `Paid`) | Functional |
| **Online Payment** | Educational **DEMO MODE** simulator (`/payments/demo/simulate`), zero card/CVV/PIN inputs, never marks orders `Paid` | Demo Simulation Only |
| **AI & Voice** | Backend `gemini-3.5-flash-lite` + DB retrieval grounding + automatic English/Hindi/Hinglish fallback + W3C Web Speech Voice UI | Functional |
| **Admin Control Center** | Live DB KPIs, Product/Stock CRUD, Order status transitions, COD collection controls, Demo telemetry isolation, Grounded AI Insights | Functional |
| **WhatsApp / Kipps.AI** | Modular webhook/preferences/notification adapter (`KIPPS_WHATSAPP_ENABLED=false`) in `mocked_adapter_foundation` mode | Postponed / Disabled |

Next: Read [Problem Statement](Problem-Statement.md) or jump to [System Architecture](System-Architecture.md).
