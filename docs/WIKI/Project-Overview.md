# Project Overview

**ShopSathi AI** is a full-stack e-commerce storefront, grounded AI shopping assistant, and 15-role Enterprise Admin Control Center engineered around **Python FastAPI (`16` routers)**, **SQLAlchemy 2.0 ORM (`34` relational tables across local SQLite & production Neon PostgreSQL)**, **Vanilla JavaScript ES6 + Vite (`15` SPA routes)**, and **Google Gemini (`gemini-3.5-flash-lite` via `google-genai`)**.

![ShopSathi AI Storefront](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/01-storefront-home.png)
*ShopSathi AI Storefront Homepage (`#/`) serving 100 curated products across 6 categories.*

## Verified Capabilities Matrix

| Area | Implemented Behavior | Status |
|---|---|---|
| **Storefront & Catalog** | `100` products (`PRD101`–`PRD200`) across `6` retail categories with bespoke SVG illustrations, faceted filtering, sorting, and pagination | Functional |
| **Unified Auth & RBAC** | `bcrypt` password hashing, `HS256` JWT sessions with DB revocation, `15` predefined employee accounts (`SA101`–`BA115`), `15` RBAC roles & `31` permissions | Functional |
| **Cart, Checkout & Orders** | DB-persisted cart sync, atomic stock deduction (`stock >= qty`), `idempotency_key` deduplication, timeline tracking, cancellation stock restore | Functional |
| **Payments** | **Cash on Delivery (`cod`)** creates real orders & payment rows (`Pending` -> Admin `Paid`) | Functional |
| **Online Payment** | Educational **DEMO MODE** simulator (`/payments/demo/simulate`), zero card/CVV/PIN inputs, never marks orders `Paid` | Demo Simulation Only |
| **AI & Voice** | Single-key `GEMINI_API_KEY` (`gemini-3.5-flash-lite`) + DB retrieval grounding + English/Hindi/Hinglish fallback + Web Speech Voice UI | Functional (Local Live / Cloud Fallback) |
| **Enterprise Admin Portal** | `17` role-filtered modules, `16` live SVG charts, Inventory/Suppliers/POs, Finance, HRMS, Staff Directory, Super-Admin protection, Security Audit Logs | Functional |
| **WhatsApp / Kipps.AI** | Modular webhook/preferences/notification adapter (`KIPPS_WHATSAPP_ENABLED=false`) in `mocked_adapter_foundation` mode | Postponed / Disabled |

**Navigation:** [Home](Home.md) · [Problem Statement](Problem-Statement.md) · [System Architecture](System-Architecture.md) · [Admin & RBAC](Admin-Dashboard-and-Inventory.md)
