# ShopSathi AI — Phase 3 Gemini & Smart Shopping Setup Guide

## 1. Architecture Overview

ShopSathi AI combines **Google Gemini** (`google-genai` official Python SDK) on the FastAPI backend with deterministic SQLite catalog retrieval, server-side recommendation scoring, product comparison, conversation memory, and multilingual English/Hindi/Hinglish customer support.

- **Strict Grounding**: The LLM is never allowed to query SQL directly or fabricate products, prices, ratings, discounts, stock counts, or order states. All product cards and order facts come strictly from validated backend queries (`products`, `orders`, `order_items`, `product_views`, `refunds`, `returns`).
- **Key Privacy**: `GEMINI_API_KEY` is read exclusively from backend environment variables (`os.getenv`) and is **never** exposed in frontend JavaScript or API responses (`/ai/status` exposes only `gemini_configured: bool`).

---

## 2. Environment Configuration

Copy `.env.example` to `.env` and set your credentials locally (never commit `.env`):

```dotenv
GEMINI_API_KEY=your_real_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
AI_ENABLED=true
AI_TIMEOUT_SECONDS=12
AI_RATE_LIMIT_PER_MINUTE=30
```

- **Official SDK**: Uses `google-genai` (`from google import genai`), **not** the deprecated `google-generativeai` library.
- **Supported Model**: Defaults to `gemini-3.5-flash-lite` and can be changed via `GEMINI_MODEL`.

---

## 3. Graceful Fallback Behavior

ShopSathi AI remains 100% functional even when:
- `GEMINI_API_KEY` is unset, empty, or placeholder.
- `AI_ENABLED=false` is configured.
- Gemini returns a timeout (`AI_TIMEOUT_SECONDS`), quota error (`429 / RESOURCE_EXHAUSTED`), or network error.

In all cases, the assistant logs structured fallback status without logging API keys or sensitive customer data and serves deterministic grounded responses in English, Hindi, or Hinglish alongside live database product cards and comparison tables.

---

## 4. AI REST Endpoints (`/ai` & `/admin/ai`)

| Method | Path | Description | Auth / Protection |
|---|---|---|---|
| `GET` | `/ai/status` | Runtime AI config summary (no secrets) | Public |
| `POST` | `/ai/chat` | Conversational shopping, comparison & order support | Rate-limited (`AI_RATE_LIMIT_PER_MINUTE`); private order queries require auth |
| `POST` | `/ai/recommendations` | Query / similar / personalized / budget / trending recommendations | Rate-limited |
| `POST` | `/ai/compare` | Compare 2–4 real catalog products & specs | Rate-limited |
| `GET` | `/ai/trending` | Trending products from real orders & views | Public |
| `GET` | `/ai/frequently-bought-together/{id}` | Co-purchased items from multi-item orders | Public (reports unavailable when sparse) |
| `GET` | `/ai/conversations` | List caller's isolated conversations | Owner `customer_id` or `X-AI-Session` |
| `GET` / `DELETE` | `/ai/conversations/{id}` | Fetch or clear conversation (`403` across users) | Strict owner isolation |
| `POST` | `/products/{id}/view` | Records real view event for trending & insights | Public / Optional Customer |
| `GET` | `/admin/ai/insights` | Most purchased, most viewed, category demand, trends & summary | Strictly `require_admin` (`403` for non-admin) |

---

## 5. Testing Without Paid API Calls

Automated tests (`tests/test_phase3_ai.py`) use `monkeypatch.setattr(gemini_service.genai, "Client", ...)` to simulate both live mocked Gemini responses and failure modes (missing key, timeout, `429` quota errors), allowing full CI execution with zero live Gemini spend.

---

## 6. Known AI Limitations

1. **Live Generative Responses Require a Key**: Without a valid `GEMINI_API_KEY`, replies rely on the deterministic catalog/multilingual fallback templates rather than live generative phrasing.
2. **Catalog Scope Boundaries**: Our seeded catalog stocks Electronics accessories/audio/peripherals, Fashion, Footwear, Home & Kitchen, Beauty & Personal Care, and Sports & Fitness — requests for laptops or mobile phones honestly explain that main units are not stocked while suggesting compatible accessories.
3. **Co-Purchase Cold Start**: Products with no multi-item co-occurrence orders report *Frequently Bought Together* as unavailable rather than inventing bundles.
4. **Browser Voice Engine**: Voice HUD (`#ai-voice-panel`) uses browser W3C Web Speech API (`SpeechRecognition` / `SpeechSynthesis`), which works best in Chromium browsers.
