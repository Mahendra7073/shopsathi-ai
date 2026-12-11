# ShopSathi AI — WhatsApp & Kipps.AI API Reference

## 1. Public & Webhook Endpoints (`/whatsapp`)

### `GET /whatsapp/status`
Returns adapter connection metadata safely without exposing any secret tokens:
- `provider`, `enabled`, `live_configured`, `mode`, `missing_credentials`, `note`.

### `GET /whatsapp/webhook`
Webhook verification challenge endpoint (`hub.mode=subscribe&hub.verify_token=...&hub.challenge=...`).
- Returns `200 text/plain` (`hub.challenge`) if `hub.verify_token` matches `WHATSAPP_VERIFY_TOKEN`; otherwise `403`.

### `POST /whatsapp/webhook`
Receives incoming customer WhatsApp messages.
- **Headers**: `X-Kipps-Signature` (or `X-Webhook-Signature` / `X-Hub-Signature-256`) containing HMAC-SHA256 hex signature of the raw request body.
- **Request Body (`WhatsAppWebhookInboundRequest`)**:
  ```json
  {
    "message_id": "wamid.HBgM...",
    "from_phone": "9876543210",
    "message": "2000 ke andar achhe headphones dikhao",
    "customer_name": "Mahendra",
    "provider": "kipps_ai"
  }
  ```
- **Security & Processing**:
  - `401 Unauthorized` on invalid/missing signature.
  - `429 Too Many Requests` when exceeding `WHATSAPP_RATE_LIMIT_PER_MINUTE`.
  - Deduplicates repeated `message_id` / `event_id` replays (`duplicate: true`).

---

## 2. Customer Preference & Verification Endpoints (Requires Customer JWT)

- `GET /whatsapp/preferences` — Retrieves current opt-in & verification state for the logged-in customer's registered phone.
- `PATCH /whatsapp/preferences` — Updates `opted_in` (`true`/`false`) or verifies ownership (`verify_ownership: true`) strictly for the authenticated customer's own registered mobile number (`403` on phone mismatch).
- `POST /whatsapp/verify-identity` — Marks the authenticated customer's phone verified (`verified_identity=true`) so WhatsApp AI can read their own orders safely.

---

## 3. Admin WhatsApp Operations Endpoints (Requires Admin JWT)

- `GET /whatsapp/admin/overview` — Connection status, inbound/outbound/failed metrics, delivery status breakdown, approved notification templates, WhatsApp conversations, escalated `SupportTicket`s, and message/notification logs.
- `POST /whatsapp/admin/messages/{message_id}/retry` — Retries a `failed` or `mocked_not_configured` outbound message, incrementing `retry_count`.
- `POST /whatsapp/admin/notifications/dispatch` — Triggers a verified, idempotent template notification (`order_placed`, `order_confirmed`, `order_shipped`, `order_delivered`, `cod_collected`, `return_approved`, `return_rejected`, `refund_processed`) for an `order_id`.

---

## 4. Approved WhatsApp Notification Templates

| Event Type | Template ID | Trigger Source |
| :--- | :--- | :--- |
| `order_placed` | `shopsathi_order_placed` | Verified order placement |
| `order_confirmed` | `shopsathi_order_confirmed` | `POST /orders/checkout` (COD) / Admin `Confirmed` |
| `order_shipped` | `shopsathi_order_shipped` | Admin `PATCH /admin/orders/{id}/status` -> `Shipped` |
| `order_delivered` | `shopsathi_order_delivered` | Admin `PATCH /admin/orders/{id}/status` -> `Delivered` |
| `cod_collected` | `shopsathi_cod_collected` | Admin `Delivered` COD / `PATCH /admin/orders/{id}/payment` -> `Paid` |
| `return_approved` | `shopsathi_return_approved` | Verified return approval |
| `return_rejected` | `shopsathi_return_rejected` | Verified return rejection |
| `refund_processed` | `shopsathi_refund_processed` | Verified refund completion |

> Automated notifications are **never** emitted for `DEMO MODE` online payment attempts.
