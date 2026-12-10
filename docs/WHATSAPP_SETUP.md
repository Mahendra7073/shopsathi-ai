# ShopSathi AI — WhatsApp Integration Setup Guide

## 1. Current Operational Status

- **Backend Adapter Foundation**: Implemented and verified offline/mocked (`app/services/kipps_service.py`, `app/services/whatsapp_service.py`, `app/routers/whatsapp.py`).
- **Live External WhatsApp Delivery**: **Pending** official Kipps.AI / WhatsApp Business API credentials, outbound send endpoint URL, and webhook secret in `.env`.
- **Safe Local Behavior**: When live credentials are unset (`KIPPS_WHATSAPP_ENABLED=false`), all inbound/outbound messages and automated notifications are persisted safely to SQLite (`whatsapp_messages`, `whatsapp_notification_logs`) with status `mocked_not_configured` and can be reviewed or retried from **Admin Control Center → WhatsApp Support**.

---

## 2. Required Environment Variables (`.env`)

Configure these values locally inside `.env` (never commit `.env` or share secrets):

```dotenv
KIPPS_WHATSAPP_ENABLED=true
KIPPS_OUTBOUND_URL=<official_kipps_whatsapp_outbound_endpoint>
KIPPS_API_KEY=<your_kipps_api_key>
KIPPS_AGENT_ID=<your_kipps_agent_id>
KIPPS_WEBHOOK_SECRET=<your_hmac_sha256_webhook_secret>
WHATSAPP_VERIFY_TOKEN=<your_webhook_hub_verify_token>
WHATSAPP_RATE_LIMIT_PER_MINUTE=30
KIPPS_TIMEOUT_SECONDS=10
```

> Never put real credentials inside `.env.example`, frontend code, screenshots, or Git commits.

---

## 3. Webhook Setup & Verification Steps

1. Expose your FastAPI backend publicly over HTTPS (cloud host or `ngrok http 8000`).
2. Configure the webhook challenge verification URL:
   - **URL**: `https://<YOUR_PUBLIC_HOST>/whatsapp/webhook`
   - **Method**: `GET`
   - **Verify Token**: Must match `WHATSAPP_VERIFY_TOKEN` in `.env`.
3. Configure inbound webhook event delivery:
   - **URL**: `https://<YOUR_PUBLIC_HOST>/whatsapp/webhook`
   - **Method**: `POST`
   - **Signature Header**: `X-Kipps-Signature: sha256=<HMAC_SHA256_HEX(KIPPS_WEBHOOK_SECRET, raw_body)>` (also supports `X-Webhook-Signature` or `X-Hub-Signature-256`).
4. Verify adapter readiness safely:
   ```powershell
   Invoke-RestMethod -Uri "http://127.0.0.1:8000/whatsapp/status"
   ```
   Check `mode`, `live_configured`, and `missing_credentials` (no secrets returned).
