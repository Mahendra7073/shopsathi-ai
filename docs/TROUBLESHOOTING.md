# ShopSathi AI — Troubleshooting Guide

Common setup, runtime, AI, authentication, and testing issues and their verified fixes.

---

## 1. Frontend & Static Build Issues

| Symptom | Cause | Solution |
|---|---|---|
| `GET /app/` returns JSON instead of the storefront UI | `frontend/dist/` has not been built yet | Run `cd frontend && npm install && npm run build && cd ..`, then restart Uvicorn. |
| Assets fail to load or appear stale after frontend edits | Browser cached old JS/CSS hashes or `npm run build` was not re-run | Run `cd frontend && npm run build` and hard-refresh the browser (`Ctrl + Shift + R`). |
| Voice Assistant microphone button does not transcribe audio | Browser lacks W3C `SpeechRecognition` support or microphone permission was denied | Use a Chromium-based desktop browser (Chrome/Edge) over `http://localhost` or `https://` and allow microphone access. |

---

## 2. Backend, Environment & Database Issues

| Symptom | Cause | Solution |
|---|---|---|
| `ModuleNotFoundError` when starting Uvicorn or Pytest | Python virtual environment is inactive or dependencies missing | Activate `venv` (`.\venv\Scripts\Activate.ps1` or `source venv/bin/activate`) and run `pip install -r requirements.txt`. |
| `RuntimeError: JWT_SECRET_KEY environment variable must be set to a strong secret (>= 32 chars) in production.` | `ENVIRONMENT=production` is set with missing, short (`< 32` chars), or placeholder `JWT_SECRET_KEY` | Generate a strong secret (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) and configure `JWT_SECRET_KEY` in `.env` or Render Environment Variables. |
| Neon PostgreSQL SSL / connection drop or slow first request after idle | Render Free (`~15m` idle spin-down) and Neon Free (`~5m` scale-to-zero) cold start, or missing `sslmode=require` | Wait 20–50s on cold wake-up; confirm pooled Neon URI in `DATABASE_URL` (`app/core/database.py` automatically normalizes `postgres://` and enables `sslmode=require` + `pool_pre_ping=True`). See [`docs/NEON_POSTGRES_SETUP.md`](NEON_POSTGRES_SETUP.md). |
| `No module named 'psycopg'` when connecting to PostgreSQL | `psycopg[binary]` not installed in Python environment | Run `pip install -r requirements.txt` to install `psycopg[binary]>=3.2.0`. |
| `sqlite3.OperationalError: database is locked` | Multiple Uvicorn workers or processes accessing `shopsathi.db` concurrently | Stop duplicate `uvicorn` instances so only a single backend process accesses local SQLite. |
| Database schema missing newly added columns or indexes | Upgrading from an older `shopsathi.db` | Restart FastAPI or run `python -c "from app.services.seed_data import seed_db; seed_db()"` so `_ensure_column_migrations()` runs safely. |

---

## 3. Authentication & API Access Issues

| Symptom | Cause | Solution |
|---|---|---|
| `401 Unauthorized` when opening Orders, Cart, or Profile | Missing/expired JWT or browsing with Guest profile `CUST105` | Log in via `#/login` (`POST /auth/login`) with a customer or admin account. |
| `403 Forbidden` when opening `#/admin` | Logged in as a regular `customer` (`CUST101` etc.) instead of `admin` | Sign out and sign in with the seeded admin account (`admin@shopsathi.ai`). |
| `403 Forbidden` on `/orders/{order_id}` or `/ai/conversations/{id}` | Requested record belongs to a different customer account | Intentional security isolation—query only records owned by your authenticated account. |

---

## 4. Gemini AI, Payments & WhatsApp Questions

| Symptom | Cause | Solution |
|---|---|---|
| `GET /ai/status` shows `gemini_configured: false` | `GEMINI_API_KEY` is blank/placeholder, `.env` saved as `.env.txt`, or server wasn't restarted | Place key in root `.env`, confirm `AI_ENABLED=true`, and restart Uvicorn. Note: deterministic grounded fallback continues working without a key. |
| Online payment at `#/checkout` does not mark an order `Paid` | Online Payment is strictly `DEMO MODE` only | Switch to **Cash on Delivery (COD)** to place a real database order (`Pending` until collected by Admin). |
| `POST /payments/demo/simulate` returns `422` | Sent disallowed credential fields (`card_number`, `cvv`, `upi_pin`) | Do not submit sensitive credentials—only send `{ channel, outcome, amount }`. |
| `GET /whatsapp/status` shows `mode: "mocked_adapter_foundation"` | Kipps.AI WhatsApp integration is postponed & disabled by default (`KIPPS_WHATSAPP_ENABLED=false`) | Expected behavior. Live outbound WhatsApp messaging is not enabled without official provider credentials. |

---

## 5. Testing Issues

| Symptom | Cause | Solution |
|---|---|---|
| Playwright scripts fail to launch headless Chromium | Playwright browser binaries not downloaded | Run `cd frontend && npx playwright install chromium && cd ..`. |
| `/ai/chat` or `/whatsapp/webhook` returns `HTTP 429` | Sliding-window rate limiter (`30` req/min default) triggered during rapid testing | Wait up to `60` seconds or adjust `AI_RATE_LIMIT_PER_MINUTE` / `WHATSAPP_RATE_LIMIT_PER_MINUTE` in `.env` for local testing. |
