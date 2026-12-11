# 08 — Setup, Installation & Execution Guide

This guide enables any evaluator or new developer to clone, configure, initialize, run, and test **ShopSathi AI** cleanly from scratch.

---

## 1. Prerequisites

- **Python**: `3.11` or `3.12` (with `pip` and `venv`)
- **Node.js**: `v18+` or `v20+` (with `npm`)
- **Git**: Any modern version
- *(Optional)* **Google Gemini API Key** from Google AI Studio for live AI enhancement (application runs completely in grounded deterministic fallback mode even without a key)

---

## 2. Clone Repository

```bash
git clone https://github.com/Mahendra7073/shopsathi-ai.git
cd shopsathi-ai
git checkout phase4-payments-whatsapp
```

---

## 3. Backend Python Environment Setup

### Create & Activate Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Install Python Dependencies
```bash
pip install -r requirements.txt
```
*(Installs FastAPI, Uvicorn, SQLAlchemy, Pydantic, PyJWT, Bcrypt, python-dotenv, google-genai, Pytest, and Httpx.)*

---

## 4. Environment Configuration (`.env`)

Copy `.env.example` to `.env` in the repository root (`.env` is strictly excluded from Git via `.gitignore`):

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**
```bash
cp .env.example .env
```

Inspect and customize `.env` safely (do **not** commit `.env`):
```dotenv
HOST=0.0.0.0
PORT=8000
DEBUG=True
ENVIRONMENT=development
ALLOWED_ORIGINS=*

DATABASE_URL=sqlite:///./shopsathi.db
JWT_SECRET_KEY=replace_with_a_strong_random_secret_in_production
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=1440

DEMO_CUSTOMER_PASSWORD=ShopSathi@123
ADMIN_DEMO_PASSWORD=Admin@123

# Optional: Leave GEMINI_API_KEY empty for deterministic DB-grounded fallback mode
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
AI_ENABLED=true
AI_TIMEOUT_SECONDS=12
AI_RATE_LIMIT_PER_MINUTE=30

# WhatsApp / Kipps.AI postponed foundation (keep false)
KIPPS_WHATSAPP_ENABLED=false
```

To generate a strong random `JWT_SECRET_KEY`:
```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

---

## 5. Frontend Node.js Setup & Production Build

```bash
cd frontend
npm install
npm run build
cd ..
```
This builds the optimized production bundle into `frontend/dist/`, which FastAPI mounts automatically at `/app/`.

*(If running Playwright E2E tests for the first time, install Chromium binaries once via `cd frontend && npx playwright install chromium`.)*

---

## 6. Database Initialization & Seeding

When you start the backend (or run the initializer explicitly), `seed_db()` automatically creates `shopsathi.db` with all `19` SQLite tables, non-destructive indexes, `100` products (`PRD101`–`PRD200`), `5` demo profiles (`CUST101`–`CUST105`), saved addresses, and `52` orders:

```bash
python -c "from app.services.seed_data import seed_db; seed_db()"
```

---

## 7. Running the Application

### Option A — Single Command (Backend + Built SPA at `/app/`)
```bash
python -m uvicorn app.main:app --reload --port 8000
```
- **Storefront SPA**: http://localhost:8000/app/
- **Admin Control Center**: http://localhost:8000/app/#/admin
- **Swagger OpenAPI Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

### Option B — Live Frontend Hot-Reload Development Mode
Run backend on port `8000` in Terminal 1, and Vite dev server on port `5173` in Terminal 2:
```bash
cd frontend
npm run dev
```

### Demo Credentials (Local Evaluation)
| Role | Identifier / Email | Default Seed Password |
|---|---|---|
| **Customer (`CUST101`)** | `mahendra.gurjar@shopsathi.ai` | `ShopSathi@123` (`DEMO_CUSTOMER_PASSWORD`) |
| **Customer (`CUST103`)** | `hr@shopsathi.ai` | `ShopSathi@123` |
| **Customer (`CUST104`)** | `kailash@shopsathi.ai` | `ShopSathi@123` |
| **Admin (`CUST102`)** | `admin@shopsathi.ai` | `Admin@123` (`ADMIN_DEMO_PASSWORD`) |

---

## 8. Running Automated Test Suites

```bash
# 1. Backend Pytest Suite (106 tests)
python -m pytest tests/ -v

# 2. API Smoke Tests (10 checks)
python scripts/smoke_test.py

# 3. Frontend AI & Voice QA Suite (55 tests)
cd frontend && npm test

# 4. Playwright E2E Suites (34 checks — run from project root)
node frontend/tests/e2e_storefront.mjs
node frontend/tests/e2e_phase2.mjs
node frontend/tests/e2e_phase3.mjs
node frontend/tests/e2e_phase4_payments.mjs
```

---

## 9. Troubleshooting

| Issue | Likely Cause | Fix |
|---|---|---|
| `/app/` returns JSON instead of frontend UI | `frontend/dist/` not built | Run `cd frontend && npm run build` |
| `401 Unauthorized` on Admin Portal | Logged in with customer account or stale token | Log out and sign in as `admin@shopsathi.ai` |
| AI chat shows fallback instead of live Gemini | `GEMINI_API_KEY` empty, expired, or rate-limited | Expected safe fallback behavior; check `/ai/status` and `.env` |
| `sqlite3.OperationalError: database is locked` | Duplicate Uvicorn instances writing simultaneously | Ensure only one backend server process runs on port `8000` |
| Playwright browser fails to launch | Chromium browser binary missing | Run `cd frontend && npx playwright install chromium` |
