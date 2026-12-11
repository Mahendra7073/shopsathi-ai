# Contributing to ShopSathi AI

Thank you for your interest in improving **ShopSathi AI**! This guide outlines our repository conventions, local setup, and quality expectations.

---

## Repository Branches & Scope
- `main`: Baseline verified minor project release.
- `phase4-payments-whatsapp`: Active feature branch containing the 100-product storefront, JWT RBAC backend, Google Gemini (`gemini-3.5-flash-lite`) integration, COD + Demo Online Payment mode, disabled/mocked WhatsApp adapter foundation, and academic documentation.

> **Important Boundaries:**
> - Real online payment gateways are intentionally **deferred** (`DEMO MODE` only in `/payments/demo/simulate`). Do not bypass server-side price calculations or mark demo payments as paid orders.
> - Live WhatsApp / Kipps.AI dispatch is **postponed** behind `KIPPS_WHATSAPP_ENABLED=false`. External provider tests must use mocks.

---

## Getting Started Locally

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/Mahendra7073/shopsathi-ai.git
   cd shopsathi-ai
   ```
2. Set up the Python `3.11+` virtual environment and install backend packages:
   ```bash
   python -m venv venv
   # Activate venv (Windows: .\venv\Scripts\Activate.ps1 | macOS/Linux: source venv/bin/activate)
   pip install -r requirements.txt
   ```
3. Configure local environment variables safely:
   ```bash
   cp .env.example .env
   ```
   Never commit `.env`, API keys, or local `.db` SQLite files.
4. Install frontend dependencies and build the SPA bundle:
   ```bash
   cd frontend
   npm install
   npm run build
   cd ..
   ```

---

## Coding & Architecture Standards
- **Backend (`app/`)**: Keep FastAPI routers thin and validate all inputs/outputs with Pydantic v2 schemas (`app/schemas.py`). Use SQLAlchemy ORM parameterized queries and eager loading (`joinedload`) where nesting relationships.
- **Frontend (`frontend/src/`)**: Use clean ES6 modules without adding unnecessary frontend framework bloat. Sanitize every dynamic template string with `escapeHtml` / `escapeAttr` from `frontend/src/utils/html.js`.
- **Database Migrations**: Keep schema additions non-destructive in `app/services/seed_data.py` (`_ensure_column_migrations`) so existing customer and order records remain intact.

---

## Verification Checklist Before Opening a Pull Request

Run all checks before submitting a PR:

```bash
# Backend unit & integration tests (mocked LLM/WhatsApp calls)
python -m pytest tests/ -v

# Backend API smoke suite
python scripts/smoke_test.py

# Frontend AI & Voice QA suite
cd frontend && npm test && npm run build && cd ..

# Playwright E2E browser checks (requires Chromium binary)
node frontend/tests/e2e_storefront.mjs
node frontend/tests/e2e_phase2.mjs
node frontend/tests/e2e_phase3.mjs
node frontend/tests/e2e_phase4_payments.mjs
```

Also ensure `git diff --cached --check` passes cleanly and update documentation in `docs/` if routes, environment variables, or schema models change.
