# Testing & Verification Strategy

ShopSathi AI verifies correctness across **`247 / 247` automated checks** with zero skipped or weakened assertions.

---

## Verified Suite Results

| Test Suite | Command | Passed | Scope |
|---|---|---:|---|
| **Backend Pytest Suite** | `python -m pytest tests/ -v` | **138 / 138** | Catalog (`100` SKUs), Auth/JWT, 15 Employee Identities & RBAC, Cart, Checkout, COD/Demo Payments, Enterprise Admin, PostgreSQL & Production Storage, Security Hardening, AI & WhatsApp |
| **Frontend AI & Voice QA** | `cd frontend && npm test` | **55 / 55** | English/Hindi/Hinglish intents, guest/403 security blocks, W3C TTS formatting & latency checks |
| **API Smoke Tests** | `python scripts/smoke_test.py` | **10 / 10** | Health, `100` products/`52` orders integrity, search, `401`/`403` isolation, returns/refunds & RBAC-protected `/analytics/summary` |
| **Playwright Employee & RBAC E2E** | `node frontend/tests/e2e_employee_rbac.mjs` | **4 / 4** | Auditor restriction, Super Admin search/`DEMO EMPLOYEE ACCOUNTS`, stale identity sync, server-revoked logout & switch `SA101 -> ADM102`, storefront shopping |
| **Playwright Enterprise Admin E2E** | `node frontend/tests/e2e_enterprise_admin.mjs` | **6 / 6** | 17 sidebar sections, 16 SVG charts, Dark/Light theme, custom date filters & `375px`/`768px`/`1280px` mobile drawer check |
| **Playwright Storefront E2E** | `node frontend/tests/e2e_storefront.mjs` | **8 / 8** | Homepage, categories (`18` Electronics), filters, search, `PRD101` detail, cart & `1280px`–`320px` responsive check |
| **Playwright Phase 2 E2E** | `node frontend/tests/e2e_phase2.mjs` | **10 / 10** | UI register/JWT, cart sync, checkout, confirmation, `403` admin guard, Admin CRUD & status update |
| **Playwright Phase 3 AI E2E** | `node frontend/tests/e2e_phase3.mjs` | **10 / 10** | AI drawer, Hinglish query, DB recommendation cards, compare, order ownership (`403`), session clear & mobile view |
| **Playwright Phase 4 COD/Demo E2E** | `node frontend/tests/e2e_phase4_payments.mjs` | **6 / 6** | COD checkout + isolated `DEMO MODE` telemetry without credential inputs, Admin COD collection & customer `Paid` badge |
| **Vite Production Build** | `cd frontend && npm run build` | **0 errors** | Clean production asset bundle (`36` modules) |

> Unit tests for Gemini (`tests/test_phase3_ai.py`) and WhatsApp (`tests/test_phase4b_whatsapp.py`) mock external API calls so suites execute offline deterministically without API spend. See detailed breakdown in [`07_TESTING_AND_RESULTS.md`](../academic-submission/07_TESTING_AND_RESULTS.md).
