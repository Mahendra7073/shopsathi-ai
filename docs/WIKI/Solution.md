# Solution Architecture

**ShopSathi AI** resolves common retail platform gaps through strict separation of responsibilities:

1. **Unified 15-View Marketplace SPA**: Customers browse `100` categorized products, save wishlists, sync carts across devices, manage delivery addresses, place real COD orders, file returns, and launch AI assistance from any page.
2. **Database-Grounded Hybrid AI**: `gemini_service.py` calls Google `gemini-3.5-flash-lite` (`google-genai`) solely from the backend to extract structured intent and generate contextual explanations, while `recommendation_service.py` and `comparison_service.py` retrieve **real SQLite rows** as the single source of truth—falling back seamlessly to deterministic multilingual regex logic whenever Gemini is offline, unconfigured, timed out, or rate-limited.
3. **Server-Authoritative Checkout & RBAC**: Prices (`calculate_totals()`), conditional inventory locks (`stock >= quantity`), `idempotency_key` checks, `bcrypt` hashes, JWT token revocation, and `require_admin` role validation live strictly in FastAPI.
4. **Honest Boundaries**: **Cash on Delivery (`cod`)** handles real orders, **Online Payment** operates strictly inside an isolated `DEMO MODE` table (`demo_payment_attempts`), and **WhatsApp / Kipps.AI** remains safely disabled (`KIPPS_WHATSAPP_ENABLED=false`) pending live provider credentials.

Continue to [System Architecture](System-Architecture.md).
