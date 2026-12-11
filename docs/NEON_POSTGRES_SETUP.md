# ShopSathi AI — Neon Free PostgreSQL Setup Guide

Zero-cost cloud PostgreSQL database setup using **Neon Free Tier** paired with **Render Free Web Service** for college demos, hackathons, and evaluation.

---

## 1. Create a Free Neon Account
1. Open [https://neon.tech](https://neon.tech) and click **Sign Up** (GitHub or Google sign-in is supported, no credit card required).
2. Confirm your email if prompted to reach the Neon Console.

---

## 2. Create a PostgreSQL Project & Choose a Region
1. Click **New Project**.
2. Enter a project name such as `shopsathi-ai`.
3. Select PostgreSQL version `16` (or `17`).
4. **Select a Region**: Choose a cloud region close to your Render web service and users:
   - Example: **AWS Asia Pacific (Singapore)** (`aws-ap-southeast-1`) for Indian users / Singapore Render services, or **AWS US East / EU Central** matching your Render service region to minimize latency.
5. Click **Create Project**.

---

## 3. Obtain the Pooled Connection String
1. Inside your Neon project dashboard, open **Connection Details**.
2. Select your database (`neondb` by default) and role.
3. Turn **Connection pooling ON** (uses the `-pooler` hostname, ideal for free-tier serverless web apps).
4. Copy the URI string cleanly—it looks like this placeholder:
   ```text
   postgresql://<USER>:<PASSWORD>@<ENDPOINT>-pooler.<REGION>.aws.neon.tech/neondb?sslmode=require
   ```
   *(ShopSathi AI's `app/core/database.py` automatically normalizes both `postgres://` and `postgresql://` to `postgresql+psycopg://` and enforces `sslmode=require`.)*

---

## 4. Configure the Database Password Safely
- **Never** paste your real Neon connection string or password into `.env.example`, `render.yaml`, `README.md`, screenshots, or Git commits.
- Keep it only inside your private **Render Dashboard -> Environment** (for cloud hosting) and optionally in your git-ignored `.env` when testing locally.
- Rotate your Neon role password immediately in **Neon Console -> Roles** if it is ever accidentally exposed.

---

## 5. Configure `DATABASE_URL` & Production Vars in Render
In **Render Dashboard -> `shopsathi-ai-backend` -> Environment**, add these environment variables cleanly:

| Variable Name | Value / Guidance |
|---|---|
| `DATABASE_URL` | Paste your private Neon pooled PostgreSQL connection string (`?sslmode=require`) |
| `ENVIRONMENT` | `production` |
| `JWT_SECRET_KEY` | Generate a strong secret (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) |
| `ALLOWED_ORIGINS` | `https://shopsathi-ai.onrender.com` *(or your exact Render HTTPS URL)* |
| `KIPPS_WHATSAPP_ENABLED` | `false` |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` |
| `GEMINI_API_KEY` | *(Optional)* Google AI Studio key for live Gemini replies |
| `AI_ENABLED` | `true` |

---

## 6. Clean Schema Initialization & Seed Safety
When FastAPI boots against a fresh empty Neon database:
1. `Base.metadata.create_all(bind=engine)` creates all **`19`** PostgreSQL tables & indexes cleanly.
2. `_ensure_column_migrations()` runs dialect-safe PostgreSQL schema checks cleanly without touching existing rows.
3. If `products`, `customers`, and `orders` are empty (and `DISABLE_AUTO_SEED` is not `true`), `seed_db()` inserts the `100` products (`PRD101`–`PRD200`), `5` starter demo profiles, addresses, and `52` orders once.
4. On every subsequent restart, `seed_db()` detects existing records and preserves all live customers, orders, payments, refunds, and products without resetting anything.

*(Optional isolated test verification against a dedicated Neon test branch before production deploy:)*
```bash
# Use an isolated TEST branch URI only — NEVER point to live production
set TEST_POSTGRES_URL=postgresql://<USER>:<PASS>@<TEST-BRANCH-HOST>/neondb?sslmode=require
python scripts/verify_postgres_db.py
```

---

## 7. Verify the Live Database Connection
Once deployed on Render Free:
- `GET https://<YOUR-RENDER-URL>/health` ➔ returns `HTTP 200` (`"status": "healthy"`).
- `GET https://<YOUR-RENDER-URL>/products` ➔ returns the seeded catalog (`100` items).
- `GET https://<YOUR-RENDER-URL>/payments/mode` ➔ confirms `functional_methods: ["cod"]` and `online_payment_mode: "DEMO_ONLY"`.
- `GET https://<YOUR-RENDER-URL>/whatsapp/status` ➔ confirms `enabled: false`.

---

## 8. Inspect Neon Usage & Free-Tier Limits
In **Neon Console -> Dashboard / Monitoring**:
- Track **Storage** (free tier includes limited storage—keep demo/uploaded images outside the DB in `app/static/images/`), **Compute Hours**, and **Active Branches**.
- Keep database connections lightweight (ShopSathi configures `pool_size=5`, `max_overflow=5`, `pool_recycle=300`, `pool_pre_ping=True`).
- Note that Neon Free scales compute to zero after ~5 minutes of inactivity, so the first request after idle may take a few seconds to wake up.

---

## 9. Export a Backup Before Important Demonstrations
Before any minor-project demo or schema update, export a portable logical SQL dump from a machine with `pg_dump` (using your Neon **Direct / unpooled** connection string):

```bash
# Safe logical backup using Neon direct (non-pooler) connection URI
pg_dump "<NEON_DIRECT_POSTGRES_URL>" --no-owner --no-acl -F c -f shopsathi-neon-backup-$(date +%Y%m%d).dump

# Restore to a clean test/target Neon branch if ever needed
pg_restore --no-owner --no-acl -d "<TARGET_NEON_DIRECT_URL>" shopsathi-neon-backup-YYYYMMDD.dump
```
You can also create an instant zero-copy **Neon Branch** snapshot in **Neon Console -> Branches** right before live evaluations so you can revert cleanly if needed.
