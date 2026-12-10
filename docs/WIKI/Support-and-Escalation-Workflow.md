# Support, Escalation & Postponed WhatsApp Foundation

## 1. Customer Support Tickets & Tier-2 Escalation (`app/routers/support.py`)
- Customers submit issues (`Payment Issue`, `Return Dispute`, `Shipping Delay`, `Cancellation`, `General`) at `#/support` or via `POST /support/tickets`.
- Unresolved disputes or high-priority tickets can be escalated (`POST /support/tickets/{ticket_id}/escalate`) to human Tier-2 support agents, recording `reason_for_escalation`, `escalated_at`, and audit trail entries in `audit_logs`.
- Ticket lookup and escalation strictly enforce customer ownership (`401`/`403`).

---

## 2. WhatsApp / Kipps.AI Integration Foundation *(Postponed / Disabled by Default)*

> **Status Notice:** External WhatsApp messaging via Kipps.AI is **postponed** because official provider credentials and outbound API endpoint URLs are not configured. **No live WhatsApp messages are dispatched.**

All Phase 4B modules (`app/routers/whatsapp.py`, `app/services/kipps_service.py`, `app/services/whatsapp_service.py`, `app/schemas_whatsapp.py`) are preserved cleanly behind `KIPPS_WHATSAPP_ENABLED=false`:
- `GET /whatsapp/status` reports `enabled: false`, `live_configured: false`, `mode: "mocked_adapter_foundation"`, and missing env vars (`KIPPS_OUTBOUND_URL`, `KIPPS_API_KEY`, `KIPPS_AGENT_ID`, `KIPPS_WEBHOOK_SECRET`, `WHATSAPP_VERIFY_TOKEN`).
- `POST /whatsapp/webhook` implements HMAC-SHA256 signature verification, sliding-window rate limiting, replay deduplication (`external_message_id`), customer phone ownership verification, `CONFIRM CANCEL` safety gate, and `STOP`/`START` opt-out preferences (`whatsapp_preferences`).
- Automated event alerts (`whatsapp_notification_logs`) use `idempotency_key` deduplication and explicitly never emit fake payment confirmations for `DEMO MODE` attempts.

See full adapter documentation in [`docs/KIPPS_AI_INTEGRATION.md`](../KIPPS_AI_INTEGRATION.md) and [`docs/WHATSAPP_API_REFERENCE.md`](../WHATSAPP_API_REFERENCE.md).
