# ShopSathi AI — Kipps.AI Integration & Feasibility Audit

## Stage 0 Audit Findings (Verified Repository Inspection)

Before implementing Phase 4B, the repository was inspected thoroughly across `docs/KIPPS_MIGRATION_STATUS.md`, `docs/archive/`, `.env`, `.env.example`, and `app/`:

1. **What Existed Previously**:
   - **Backend Tool Endpoints**: All REST endpoints referenced in [KIPPS_FUNCTIONS_CONFIG.md](archive/KIPPS_FUNCTIONS_CONFIG.md) (`GET /orders/{order_id}`, `POST /orders/lookup`, `GET /orders/{order_id}/return-eligibility`, `POST /returns`, `GET /orders/{order_id}/refund`, `GET /products/search`, `POST /orders/cancel`, `POST /support/tickets`, `POST /support/tickets/{id}/escalate`) remain active in FastAPI.
   - **Runtime Kipps Coupling**: Per [KIPPS_MIGRATION_STATUS.md](KIPPS_MIGRATION_STATUS.md), the codebase previously had **zero runtime Kipps.AI SDK or WhatsApp client** and zero `KIPPS_*` credentials in `.env`.
2. **Documentation & Credential Gaps**:
   - Official Kipps.AI SaaS outbound WhatsApp send URL, merchant authentication header spec, and live Kipps Agent ID / API key / webhook signing secret were **not present** in project documentation or `.env`.
   - Per engineering policy (**never invent undocumented APIs, URLs, or payloads**), ShopSathi implements a provider-independent `WhatsAppProviderAdapter` abstract interface plus a strict env-driven `KippsWhatsAppAdapter` foundation in [kipps_service.py](../app/services/kipps_service.py).

---

## Architecture Mapping

| Layer | File | Responsibility |
| :--- | :--- | :--- |
| **Provider Interface & Kipps Adapter** | `app/services/kipps_service.py` | Reads `KIPPS_*` / `WHATSAPP_*` env vars, verifies HMAC-SHA256 webhook signatures, challenges `hub.verify_token`, dispatches bounded HTTP requests when configured or degrades to `mocked_not_configured`. |
| **WhatsApp Business & AI Orchestrator** | `app/services/whatsapp_service.py` | Normalizes phone numbers, enforces customer identity verification & order ownership, handles `STOP`/`START` opt-out, gates cancellations with `CONFIRM CANCEL`, creates Tier-2 support tickets, dispatches AI/Gemini replies (`process_chat_turn`), and triggers idempotent state-transition notifications (`notify_order_event`). |
| **REST & Webhook Router** | `app/routers/whatsapp.py` | Exposes `/whatsapp/status`, `GET/POST /whatsapp/webhook`, customer `/whatsapp/preferences` & `/whatsapp/verify-identity`, and admin `/whatsapp/admin/*` endpoints. |
| **Database Tables** | `app/models.py` | `whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`. |

---

## Live vs. Mocked Status

- **Verified Live Internal Capabilities**: Signature verification, replay deduplication, sliding-window rate limiting, verified identity & ownership blocking, two-step confirmation cancel guard, Gemini + DB-grounded multilingual AI search/compare, opt-out handling, notification deduplication, and Admin retry/log views.
- **Pending Live External Provider**: Outbound WhatsApp delivery to real user phones remains mocked (`mocked_not_configured` unless mocked in tests) until official `KIPPS_OUTBOUND_URL`, `KIPPS_API_KEY`, `KIPPS_AGENT_ID`, `KIPPS_WEBHOOK_SECRET`, and `WHATSAPP_VERIFY_TOKEN` are supplied.
