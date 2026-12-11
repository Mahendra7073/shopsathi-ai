# Known Limitations & Future Scope

## Current Known Limitations
1. **No Live Online Payment Gateway**: Only **Cash on Delivery (`cod`)** creates real orders and revenue. Online Payment is strictly an educational `DEMO MODE` simulation (`demo_payment_attempts`) with zero real charges or card/CVV/PIN inputs.
2. **WhatsApp / Kipps.AI Postponed (`KIPPS_WHATSAPP_ENABLED=false`)**: The webhook/preference/notification foundation runs in `mocked_adapter_foundation` mode without sending live WhatsApp messages until official provider credentials are supplied.
3. **Local vs. Cloud Persistence**: Local dev uses single-node SQLite WAL, while production deploys cleanly on Neon Free PostgreSQL (`sslmode=require`); multi-worker high concurrency can add managed Redis caching/rate limiting.
4. **Browser Voice API Support**: Live speech input (`SpeechRecognition`) works best in Chromium browsers with microphone permission granted.
5. **Rate Limiting Storage**: Current sliding-window rate limits (`app/core/rate_limit.py`) reside in process memory; multi-worker deployments should share rate state via Redis.

---

## Future Scope
1. **Live Payment Gateway Integration**: Integrate verified Razorpay/PayU order & webhook signature flows once merchant KYC credentials are ready.
2. **Live Kipps.AI WhatsApp Activation**: Configure `KIPPS_OUTBOUND_URL`, `KIPPS_API_KEY`, `KIPPS_AGENT_ID`, `KIPPS_WEBHOOK_SECRET`, and `WHATSAPP_VERIFY_TOKEN` and toggle `KIPPS_WHATSAPP_ENABLED=true`.
3. **PostgreSQL & Redis Scaling**: Migrate `DATABASE_URL` to PostgreSQL and back rate limiting + response caching with Redis.
4. **Multimodal Return Defect Inspection**: Leverage multimodal Gemini vision models to verify damaged item photos during return requests.
