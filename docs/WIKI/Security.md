# Authentication, Authorization & Security Architecture

ShopSathi AI enforces layered server-side security across authentication, authorization, payments, inputs, and secret hygiene.

---

## Core Security Controls (`app/core/security.py`, `app/core/rate_limit.py`)

1. **Password Hashing (`bcrypt`)**: Passwords submitted to `/auth/register` are salted and hashed with `bcrypt` (`rounds=10`) and never returned in JSON responses.
2. **Stateless JWT + DB Revocation**: `POST /auth/login` and `/auth/register` issue `HS256` JWT Bearer tokens carrying `sub`, `role`, `jti`, `iat`, and `exp`. `POST /auth/logout` writes `jti` into `revoked_tokens` to invalidate sessions server-side immediately.
3. **Role-Based Access Control (`require_admin`)**: Protected routes under `/admin/*` and `/whatsapp/admin/*` re-verify `Customer.role == "admin"` and `is_active == True` directly from SQLite—header spoofing and customer tokens receive `HTTP 403 Forbidden`.
4. **Customer Data Isolation (`401` / `403`)**: Unauthenticated users and guest sessions (`CUST105`) are blocked from private endpoints (`401`). Cross-customer access to orders, addresses, returns, refunds, tickets, and AI conversations returns `HTTP 403 Forbidden`.
5. **Rate Limiting**: `enforce_ai_rate_limit()` and WhatsApp webhook limiters use a thread-safe sliding `60`-second window (`AI_RATE_LIMIT_PER_MINUTE=30`, `WHATSAPP_RATE_LIMIT_PER_MINUTE=30`), returning `HTTP 429`.
6. **Zero Exposed Secrets & Safe Errors**: `JWT_SECRET_KEY` and `GEMINI_API_KEY` reside strictly in git-ignored `.env` (`ENVIRONMENT=production` fails fast if `JWT_SECRET_KEY` is missing). A global exception handler hides stack traces behind clean `HTTP 500` JSON, and frontend rendering sanitizes strings via `frontend/src/utils/html.js`.
7. **Webhook Signature Verification**: Incoming `/whatsapp/webhook` requests require valid HMAC-SHA256 signatures when enabled, rejecting invalid payloads (`401`) and ignoring duplicate message replays.
