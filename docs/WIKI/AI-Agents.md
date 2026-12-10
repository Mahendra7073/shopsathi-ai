# AI Agents Overview (`Google Gemini + Grounded Fallback + Voice`)

ShopSathi AI combines **server-side Google Gemini (`gemini-3.5-flash-lite`)**, **database retrieval grounding**, and a **multilingual deterministic fallback + browser Voice interface** (`AiLauncher.js`).

---

## Hybrid AI Design

| Component | Module | Role |
|---|---|---|
| **Gemini Adapter** | `app/services/gemini_service.py` | Calls official `google-genai` SDK (`gemini-3.5-flash-lite`) with `12s` bounded timeout; returns safe fallback flags on missing key, timeout, or `429` quota |
| **Recommendation Engine** | `app/services/recommendation_service.py` | Retrieves genuine active SKUs from SQLite for `query`, `similar`, `personalized`, `budget`, and `trending` modes |
| **Comparison Engine** | `app/services/comparison_service.py` | Compares 2–4 products side-by-side from stored JSON specifications (`"Not specified"` when absent) |
| **Chat Orchestrator** | `app/services/ai_assistant_service.py` | Combines Gemini intent extraction with DB grounding, ownership-checked order support, and `ai_conversations` persistence |
| **Frontend Drawer & Voice** | `frontend/src/components/ai/AiLauncher.js` | Floating `#ai-panel` with product cards (`+ Cart`), comparison view, history controls & `#ai-voice-panel` Web Speech UI |

---

## Core Guarantees
1. **Zero Hallucinated Catalog Data**: AI replies cannot invent product IDs, discounts, ratings, or stock quantities—everything rendered in cards comes strictly from SQLite.
2. **Customer Order Privacy**: Order/return/refund lookups require authentication and verify `Order.customer_id == current_customer.customer_id`.
3. **Resilient Fallback**: Even with `GEMINI_API_KEY=` empty or `AI_ENABLED=false`, users still get grounded recommendations, comparisons, and multilingual support without errors.

Read more in [AI Functions](AI-Functions.md), [Chat Agent](Chat-Agent.md), and [Voice Agent](Voice-Agent.md).
