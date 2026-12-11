# ShopSathi AI — Documentation Wiki

> **"Smart Shopping. Better Choices."**
> *An AI-powered Indian e-commerce platform, intelligent shopping assistant, and customer support system built as a **B.Tech CSE Minor Project** at **MBM University, Jodhpur**.*

**Developers:** Mahendra Gurjar (`24UCSE4018`) & Kailash (`24UCSE4014`)
**Repository:** [https://github.com/Mahendra7073/shopsathi-ai](https://github.com/Mahendra7073/shopsathi-ai) (`main` branch) · **Live App:** [https://shopsathi-ai.onrender.com/app/](https://shopsathi-ai.onrender.com/app/)

![ShopSathi AI Super Admin & Storefront](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/01-storefront-home.png)
*ShopSathi AI Storefront (`#/`) — `100` products, grounded Gemini assistant, functional COD & `DEMO_ONLY` simulator.*

---

## Navigation Directory

### 1. Project Foundation & Architecture
- [Project Overview](Project-Overview.md) — Scope, objectives, implemented capabilities, and technology stack
- [Problem Statement](Problem-Statement.md) — Gaps in traditional retail storefronts and ungrounded chatbots
- [Solution Architecture](Solution.md) — Engineering approach combining deterministic commerce and grounded AI
- [System Architecture](System-Architecture.md) — 3-tier architecture, request lifecycle, and Mermaid topology

### 2. Application Layers & Data Model
- [Frontend Architecture](Frontend.md) — Vite + Vanilla ES6 SPA (`15` routes), state store, catalog UI, and XSS safety
- [Backend Architecture & API](Backend-API.md) — `16` FastAPI routers, Pydantic v2 contracts, and OpenAPI docs
- [Database Schema & ERD](Database.md) — `34` SQLAlchemy tables, composite indexes, Mermaid ERD, and idempotent seeding
- [Authentication & Security](Security.md) — bcrypt, HS256 JWT, 15-role/31-permission RBAC, audit logs, and rate limiting

### 3. E-Commerce, AI & Operations Modules
- [Cart, Checkout & Order Lifecycle](Order-and-Return-Workflow.md) — Atomic stock locking, cancellations, and 7-day return policy
- [COD & Demo Payment Architecture](COD-and-Demo-Payment.md) — Functional Cash on Delivery vs. isolated `DEMO MODE` simulation
- [Support & Disabled WhatsApp Foundation](Support-and-Escalation-Workflow.md) — Support tickets, Tier-2 escalation, and postponed Kipps.AI adapter
- [Admin Dashboard & Inventory](Admin-Dashboard-and-Inventory.md) — RBAC portal, SKU CRUD, stock updates, COD collection, and AI Insights

### 4. Gemini AI & Voice Companions
- [AI Architecture Overview](AI-Agents.md) — Server-side Google Gemini + deterministic fallback hybrid design
- [AI Functions & Endpoints](AI-Functions.md) — `/ai/chat`, `/ai/recommendations`, `/ai/compare`, and isolated memory
- [Multilingual Chat Agent](Chat-Agent.md) — English, Hindi, and Hinglish NLP + DB-grounded product cards
- [Voice Assistant](Voice-Agent.md) — W3C Web Speech API, spoken ID formatting, and acoustic mutex lock

### 5. Setup, Verification, Limitations & Academic Defense
- [Getting Started & Local Development](Local-Development.md) — Prerequisites, `.env` setup, DB seeding, and local startup
- [Demo Scenarios](Demo-Scenarios.md) — Verified evaluation accounts and pre-seeded test orders (`ORD1001`–`ORD1052`)
- [Testing & Verification](Testing-and-Verification.md) — `247 / 247` checks across Pytest, Smoke, AI QA, and Playwright E2E
- [Project Documentation](../PROJECT_DOCUMENTATION.md) · [Live Demo Guide](../DEMO_GUIDE.md) · [PPT Deck Outline](../PPT_CONTENT.md) · [Final QA Report](../FINAL_QA_REPORT.md)
- [Deployment Guide](Deployment.md) — Render (`render.yaml`), Docker (`Dockerfile`), and production environment setup
- [Troubleshooting](Troubleshooting.md) — Fixes for common setup, auth, Gemini fallback, and SQLite lock issues
- [Limitations & Future Scope](Future-Scope.md) — Payment deferral, postponed WhatsApp, and scaling roadmap
- [Academic Documentation & Viva Prep](Academic-and-Viva.md) — Links to the `11`-document minor project & viva preparation package

> **Note:** Also inspect the root [`README.md`](../../README.md) and [`docs/academic-submission/`](../academic-submission/01_PROJECT_ABSTRACT.md).
