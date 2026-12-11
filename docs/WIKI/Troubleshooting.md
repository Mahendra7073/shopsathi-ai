# Troubleshooting Guide (Wiki Reference)

Quick fixes for common environment, build, auth, AI, payment, and test issues—see full table in [`docs/TROUBLESHOOTING.md`](../TROUBLESHOOTING.md).

- **SPA Not Loading at `/app/`**: Build the frontend bundle via `cd frontend && npm install && npm run build && cd ..`, then restart Uvicorn.
- **SQLite `database is locked`**: Stop duplicate `uvicorn` processes so only one backend worker writes to `shopsathi.db`.
- **`JWT_SECRET_KEY` Error in Production**: Set `JWT_SECRET_KEY` in `.env` (generate via `python -c "import secrets; print(secrets.token_urlsafe(48))"`).
- **AI Shows Fallback (`gemini_configured: false`)**: Verify `.env` is named `.env` (not `.env.txt`), contains your key cleanly after `GEMINI_API_KEY=`, and restart Uvicorn.
- **Admin Portal Returns `403 Forbidden`**: Sign out and authenticate using admin credentials (`admin@shopsathi.ai`). Customer JWTs and spoofed headers are intentionally blocked.
- **Online Payment Doesn't Mark Order Paid**: Expected behavior—Online Payment is `DEMO MODE ONLY`; select **Cash on Delivery (COD)** to place a real database order.
- **WhatsApp Shows Mocked/Disabled**: Expected behavior—Kipps.AI is postponed behind `KIPPS_WHATSAPP_ENABLED=false`.
