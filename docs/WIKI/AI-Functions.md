# AI Functions & Backend Endpoints

All intelligent shopping, recommendation, comparison, and analytics endpoints exposed by `app/routers/ai.py` and `app/routers/admin.py`.

---

## Endpoint Summary (`/ai` & `/admin/ai`)

| Method & Path | Protection | Behavior |
|---|---|---|
| `GET /ai/status` | Public | Safe config flags (`ai_enabled`, `gemini_configured`, `model`, `sdk`); never exposes secrets |
| `POST /ai/chat` | Sliding-window RL (`30/min`); auth for orders | Multilingual grounded chat (`en`, `hi`, `hinglish`), clickable product cards, comparison & isolated order support |
| `POST /ai/recommendations` | Rate-limited | Modes: `query`, `similar`, `personalized`, `budget`, and `trending` grounded in active `Product` rows |
| `POST /ai/compare` | Rate-limited | Side-by-side comparison across `2`–`4` `product_id`s with `"Not specified"` safe missing fields |
| `GET /ai/trending` | Public | Ranks trending products using real `orders` and `product_views` rows |
| `GET /ai/frequently-bought-together/{id}` | Public | Uses genuine multi-item `order_items` history; honestly reports sparse data when unavailable |
| `GET /ai/conversations` | Owner (`owner_key`) | Lists recent conversations belonging only to the caller |
| `GET / DELETE /ai/conversations/{id}` | Strict owner (`403` across users) | Inspects or clears a conversation session |
| `GET /admin/ai/insights` | Strictly `require_admin` (`403` for non-admin) | Real DB metrics (`most_purchased`, `most_viewed`, `category_demand`, sales trends) + optional Gemini executive summary |
