# ShopSathi AI — Production Deployment, Persistent Storage & Backup Guide

This guide covers safe Render Web Service deployment for **ShopSathi AI** (`shopsathi-ai-backend`), persistent SQLite configuration on `/var/data/shopsathi.db`, mandatory environment variables, and database backup/restoration procedures.

---

## 1. Persistent SQLite Storage on Render (`render.yaml`)

SQLite is a file-based database. Render's default container filesystem is ephemeral and resets across redeploys. Therefore:

1. **Render Plan Requirement**: Persistent disks on Render require a **paid plan** (e.g., `starter`) and single-instance hosting (`1` instance; SQLite does not support horizontal multi-instance file sharing). **Render Free Tier does NOT support persistent disks.**
2. **Mount Configuration ([`render.yaml`](../render.yaml))**:
   - Service Name: `shopsathi-ai-backend` (`type: web`, `runtime: python`, `plan: starter`)
   - Disk Mount Path: `/var/data` (`sizeGB: 1`, `name: shopsathi-data`)
   - SQLAlchemy URL: `DATABASE_URL=sqlite:////var/data/shopsathi.db` *(4 slashes for absolute POSIX path `/var/data/shopsathi.db`)*
   - Health Check Path: `/health`
3. **Application Directory & Seeding Guarantees (`app/core/database.py`, `app/services/seed_data.py`)**:
   - `ensure_sqlite_directory()` parses `DATABASE_URL` via SQLAlchemy `make_url()` and creates parent directories cleanly before SQLite initializes.
   - `configure_sqlite_pragmas()` enforces `PRAGMA journal_mode=WAL;`, `PRAGMA synchronous=NORMAL;`, `PRAGMA foreign_keys=ON;`, and `PRAGMA busy_timeout=5000;`.
   - `seed_db()` preserves all existing customers, products, orders, payments, returns, and refunds on startup, applying only additive column/index migrations—never wiping an already-populated database (or skip seeding on an empty DB via `DISABLE_AUTO_SEED=true`).

---

## 2. Production Environment Variables (Names & Instructions Only)

Configure these variables directly inside the **Render Dashboard -> Environment** (never store real secrets in `.env.example`, Git commits, or `render.yaml`):

| Variable Name | Required in Prod | Safe Configuration Guidance |
|---|---|---|
| `ENVIRONMENT` | **Yes** | Set to `production`. Enables strict JWT secret validation on startup. |
| `JWT_SECRET_KEY` | **Yes** | Strong random secret (`>= 32` characters, e.g., generated via `python -c "import secrets; print(secrets.token_urlsafe(48))"`). Startup fails fast with `RuntimeError` if missing or placeholder. |
| `DATABASE_URL` | **Yes** | `sqlite:////var/data/shopsathi.db` (matching Render Persistent Disk `mountPath: /var/data`), or managed PostgreSQL URI for multi-worker scaling. |
| `ALLOWED_ORIGINS` | **Yes** | Set explicit HTTPS origin(s), e.g., `https://shopsathi-ai.onrender.com`. Avoid wildcard `*` in production; if `*` is used, `allow_credentials` is disabled automatically. |
| `GEMINI_API_KEY` | Optional | Your Google AI Studio key. Leave empty if only deterministic DB-grounded fallback is desired. Never expose to frontend code. |
| `GEMINI_MODEL` | Yes (defaulted) | `gemini-3.5-flash-lite` (alongside `AI_ENABLED=true`, `AI_TIMEOUT_SECONDS=12`, `AI_RATE_LIMIT_PER_MINUTE=30`). |
| `KIPPS_WHATSAPP_ENABLED` | **Keep `false`** | Keep disabled (`false`) unless official Kipps.AI credentials and endpoints are provisioned. |
| `SHOP_SATHI_API_KEY` | Optional | Leave empty unless requiring an extra `X-API-Key` header on API requests. |

---

## 3. Manual Render Dashboard Verification Checklist

Before deploying from `main`, confirm in **Render Dashboard -> `shopsathi-ai-backend`**:
1. **Plan & Disks**: Verify a paid instance plan is active and a persistent disk named `shopsathi-data` is mounted at `/var/data`.
2. **Branch & Commands**: Verify connected branch is `main`, Build Command is `pip install -r requirements.txt`, Start Command is `python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT`, and Health Check Path is `/health`.
3. **Environment Variables**: Verify all variables in Section 2 are set securely (`ENVIRONMENT=production`, strong `JWT_SECRET_KEY`, `DATABASE_URL=sqlite:////var/data/shopsathi.db`, explicit `ALLOWED_ORIGINS`, `KIPPS_WHATSAPP_ENABLED=false`).
4. **Frontend Build**: Ensure `frontend/dist/` is freshly built (`cd frontend && npm run build`) so FastAPI serves the SPA cleanly at `/app/`.

---

## 4. Database Backup & Restoration Procedure (Before Migration / Redeploy)

Never perform a manual migration or filesystem move on a populated SQLite database without first taking and verifying an online backup inside Render Shell (requires persistent disk + Shell access):

### Step A — Verify Existing DB Location & Integrity
```bash
ls -lh /var/data/shopsathi.db
sqlite3 /var/data/shopsathi.db "PRAGMA integrity_check;"
sqlite3 /var/data/shopsathi.db "SELECT COUNT(*) AS customers FROM customers; SELECT COUNT(*) AS orders FROM orders;"
```

### Step B — Take Safe Online WAL Backup
Use SQLite's online `.backup` command (never plain `cp` while writes/WAL files are active unless the server is stopped):
```bash
mkdir -p /var/data/backups
sqlite3 /var/data/shopsathi.db ".backup '/var/data/backups/shopsathi-backup-$(date +%Y%m%d-%H%M%S).db'"
sqlite3 /var/data/backups/shopsathi-backup-*.db "PRAGMA integrity_check;"
```
*(Render also provides automatic daily persistent disk snapshots retained per Render plan settings.)*

### Step C — Restore Procedure (If Needed)
```bash
# Stop backend writes / shell maintenance mode first, preserve broken file, then restore:
mv /var/data/shopsathi.db /var/data/shopsathi.db.corrupt.$(date +%s)
sqlite3 /var/data/backups/<chosen-backup>.db ".backup '/var/data/shopsathi.db'"
sqlite3 /var/data/shopsathi.db "PRAGMA integrity_check;"
sqlite3 /var/data/shopsathi.db "SELECT COUNT(*) FROM customers; SELECT COUNT(*) FROM orders;"
```

---

## 5. Production Smoke Verification After Deploy

```bash
curl https://<YOUR_PUBLIC_URL>/health
curl https://<YOUR_PUBLIC_URL>/ai/status
curl https://<YOUR_PUBLIC_URL>/payments/mode
curl https://<YOUR_PUBLIC_URL>/whatsapp/status
```
Expected verification boundaries:
- `/payments/mode` confirms `functional_methods: ["cod"]` and `online_payment_mode: "DEMO_ONLY"`.
- `/whatsapp/status` confirms `enabled: false` and `mode: "mocked_adapter_foundation"`.
- `/admin/dashboard` rejects unauthenticated requests (`401`) and non-admin tokens (`403`).
