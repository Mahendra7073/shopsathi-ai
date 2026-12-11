# ShopSathi AI — WhatsApp Integration Security Controls

1. **Webhook Cryptographic Authentication (`X-Kipps-Signature`)**
   - Every `POST /whatsapp/webhook` request validates the raw HTTP body using HMAC-SHA256 (`KIPPS_WEBHOOK_SECRET`) with constant-time comparison (`hmac.compare_digest`). Unsigned or tampered requests are rejected with `HTTP 401 Unauthorized`.

2. **Customer Identity Verification & Strict Order Ownership**
   - Unverified or unknown WhatsApp numbers can browse products, compare catalog items, and ask general store FAQs, **but cannot view, cancel, return, or check refunds for any order**.
   - Before accessing order data via WhatsApp, the customer must verify identity (`POST /whatsapp/verify-identity` from their authenticated session or `VERIFY <registered email / customer_id>` from their registered phone).
   - Every order, cancellation, return, refund, and support ticket query enforces `order.customer_id == matched_customer.customer_id`. Cross-customer queries return `"Access denied"`.

3. **Two-Step Confirmation Guard for Sensitive Mutations**
   - Requesting order cancellation on WhatsApp first checks `CANCELLABLE_STATUSES` and saves an explicit pending confirmation challenge without changing the database.
   - Database cancellation and inventory restoration execute **only** after the verified customer explicitly replies `CONFIRM CANCEL <ORDER_ID>`.

4. **Idempotency & Replay Defense**
   - Duplicate incoming webhooks (`external_message_id` unique constraint) return `{duplicate: true}` without duplicate Gemini calls or outbound replies.
   - Outbound automated notifications enforce `WhatsAppNotificationLog.idempotency_key` (`{event_type}:{order_id}`), preventing duplicate customer alerts.

5. **Opt-In / Opt-Out Compliance**
   - Replying `STOP` / `UNSUBSCRIBE` (or unchecking opt-in in `#/profile`) sets `WhatsAppPreference.opted_in = False`. Subsequent state-transition notifications are recorded as `skipped_no_opt_in` and suppressed.
   - `DEMO MODE` payment simulations never trigger WhatsApp notifications.

6. **Abuse & Secret Protection**
   - Sliding-window rate limiting (`WHATSAPP_RATE_LIMIT_PER_MINUTE`) protects `/whatsapp/webhook` with `HTTP 429`.
   - `KIPPS_API_KEY`, `KIPPS_WEBHOOK_SECRET`, `WHATSAPP_VERIFY_TOKEN`, and `GEMINI_API_KEY` remain strictly backend environment variables and are never exposed to frontend JS, logs, or `/whatsapp/status`.
