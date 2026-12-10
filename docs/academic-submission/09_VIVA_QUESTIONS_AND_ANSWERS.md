# 09 — Viva Questions & Answers (56 Project-Specific Q&As)

Prepared for B.Tech CSE Minor Project external evaluation and technical viva.

---

## A. Project Concept & Architecture (`Q1`–`Q8`)

1. **What is ShopSathi AI in one sentence?**
   ShopSathi AI is a full-stack Indian e-commerce platform combining a 100-product marketplace, JWT-secured checkout and admin control center, and a database-grounded multilingual (English/Hindi/Hinglish) AI shopping and voice support assistant.

2. **Why did you build ShopSathi AI instead of a standard CRUD shopping website?**
   Standard shopping sites force users to jump across separate forms for searching, tracking, returning, and support. ShopSathi integrates end-to-end e-commerce workflows with natural-language discovery, side-by-side comparison, and post-purchase customer support inside one unified system.

3. **Describe the 3-tier architecture of your project.**
   Tier 1 is the Vanilla ES6 + Vite Single Page Application (`frontend/`), Tier 2 is the Python FastAPI + SQLAlchemy backend (`app/`), and Tier 3 is the relational SQLite database (`shopsathi.db`) with `19` tables.

4. **Why did you choose Vanilla JavaScript ES6 + Vite instead of React or Angular?**
   To keep the frontend lightweight with zero framework runtime overhead, fast production builds (`~840ms`), modular ES6 component files, custom hash routing (`router.js`), and full architectural control without external state library dependencies.

5. **Why are API routes mounted both directly (`/...`) and under `/api/...`?**
   In `app/main.py`, registering routers directly supports clean REST/Swagger paths and backward-compatible tests, while `/api/*` provides a dedicated namespace prefix without duplicating endpoint logic.

6. **How is the frontend production build served cleanly in deployment?**
   Running `npm run build` outputs static assets to `frontend/dist/`. FastAPI automatically mounts `/assets` and `/app/` via `StaticFiles(directory=frontend_dist, html=True)`.

7. **How does `X-Process-Time` work in `app/main.py`?**
   An HTTP middleware records `time.perf_counter()` before and after awaiting `call_next(request)` and attaches `X-Process-Time` in milliseconds to every response header for latency observability.

8. **How do you prevent raw Python stack traces from leaking to clients?**
   A global `@app.exception_handler(Exception)` catches unhandled server exceptions and returns a clean JSON error (`500 Internal Server Error`) without tracebacks or internal SQL details.

---

## B. Python, FastAPI & Pydantic (`Q9`–`Q17`)

9. **Why use FastAPI over Flask or Django?**
   FastAPI offers native Pydantic v2 validation, automatic OpenAPI Swagger (`/docs`) and ReDoc (`/redoc`) generation, clean dependency injection (`Depends`), and high performance via ASGI + Uvicorn.

10. **What is Pydantic v2's role in your API?**
    Pydantic schemas (`app/schemas.py`, `app/schemas_whatsapp.py`) strictly validate request bodies, query inputs, types, string lengths, Indian PIN/phone formats, and output serialization—preventing internal fields like `password_hash` from ever leaking.

11. **What does `Depends(get_db)` do?**
    It uses a generator dependency in `app/core/database.py` that opens a scoped `SessionLocal()` per HTTP request, yields it to the route handler, and guarantees `db.close()` runs in the `finally` block.

12. **How did you block sensitive card/CVV fields on the Demo Payment endpoint?**
    By using `ConfigDict(extra="forbid")` on `DemoPaymentSimulateRequest`, so if anyone sends extra unexpected fields like `card_number`, `cvv`, or `upi_pin`, FastAPI automatically rejects the request with `HTTP 422`.

13. **Explain the difference between Query parameters, Path parameters, and Request Bodies in your API.**
    Path parameters identify resources (e.g., `/orders/{order_id}`), Query parameters filter/paginate (`GET /products/catalog?category=Electronics&max_price=3000&page=1`), and JSON Request Bodies submit mutations (`POST /orders/checkout`).

14. **How do you avoid N+1 database queries in FastAPI routers?**
    Using SQLAlchemy `joinedload(Order.items)`, `joinedload(Order.product)`, and `joinedload(Customer.orders)` in `app/routers/admin.py` and `app/routers/orders.py`.

15. **How does your rate limiter prevent abuse of `/ai/chat` and `/whatsapp/webhook`?**
    `app/core/rate_limit.py` uses a thread-safe (`threading.Lock`) sliding 60-second `deque` window keyed per customer ID or IP (`AI_RATE_LIMIT_PER_MINUTE=30`), raising `HTTP 429 Too Many Requests` when exceeded.

16. **How is code duplication avoided between `get_admin_dashboard` and `admin_payments_overview`?**
    Both endpoints share a single extracted helper `_compute_cod_and_demo_metrics(db)` in `app/routers/admin.py` using SQL aggregates (`func.count`, `func.coalesce`, `func.sum`).

17. **What does `idempotency_key` prevent during checkout?**
    If a shopper double-clicks or retries checkout after a network hiccup using the same `idempotency_key`, `POST /orders/checkout` detects the existing order and returns it immediately without placing a duplicate order or deducting stock twice.

---

## C. Database, SQLAlchemy & SQLite (`Q18`–`Q26`)

18. **How many tables exist in `shopsathi.db`, and can you name the core groups?**
    There are `19` relational tables covering catalog (`products`, `product_views`), auth/users (`customers`, `addresses`, `revoked_tokens`), orders/cart (`cart_items`, `orders`, `order_items`), payments (`payments`, `demo_payment_attempts`), support (`returns`, `refunds`, `support_tickets`, `audit_logs`), AI memory (`ai_conversations`, `ai_messages`), and WhatsApp foundation (`whatsapp_preferences`, `whatsapp_messages`, `whatsapp_notification_logs`).

19. **Why did you set SQLite PRAGMAs on connection?**
    `PRAGMA journal_mode=WAL;` improves concurrent read/write stability, `PRAGMA synchronous=NORMAL;` balances durability/speed, and `PRAGMA foreign_keys=ON;` enforces `ON DELETE CASCADE` and referential integrity in SQLite.

20. **How do you prevent overselling / negative inventory when ordering?**
    Inside checkout, stock is decremented conditionally (`stock >= quantity`) inside a single database transaction. If any item lacks stock, the transaction rolls back and returns `HTTP 400`. Product stock is never allowed below `0`.

21. **How is an order's shipping address stored if the user later deletes that address from their profile?**
    `POST /orders/checkout` snapshots the delivery address as JSON directly into `orders.shipping_address`, preserving historical order receipts even if the user edits or deletes their saved `Address` row later.

22. **Why store both `orders` legacy columns (`product_id`, `quantity`) and `order_items`?**
    Preserving `product_id`/`quantity` keeps full backward compatibility with seeded legacy orders and existing API consumers, while `order_items` supports multi-item shopping carts cleanly.

23. **How do database schema upgrades avoid erasing existing customer orders?**
    `_ensure_column_migrations()` in `app/services/seed_data.py` checks `PRAGMA table_info(...)` and runs safe `ALTER TABLE ... ADD COLUMN` plus `CREATE INDEX IF NOT EXISTS` statements instead of dropping/recreating tables.

24. **How is product seeding made idempotent?**
    `_sync_100_catalog_products()` loads existing `product_id`s first and updates missing metadata or inserts only absent SKUs (`PRD101`–`PRD200`), guaranteeing repeated startups never create duplicate rows.

25. **Which performance indexes did you add to the database?**
    Composite indexes on `orders` (`ix_orders_customer_date`, `ix_orders_status`, `ix_orders_payment`, `ix_orders_date`), `support_tickets` (`ix_tickets_cust_status`, `ix_tickets_category`), and `whatsapp_messages` (`ix_wa_msg_dir_created`).

26. **What happens to inventory when a customer or admin cancels an eligible order?**
    `restore_inventory_for_order()` loops over all items in the order and adds the ordered quantities back to `Product.stock` atomically while updating payment status via `update_payment_on_cancel()`.

---

## D. Authentication, JWT & Security (`Q27`–`Q34`)

27. **How are user passwords stored?**
    Never in plaintext—every password is salted and hashed using `bcrypt.gensalt(rounds=10)` in `hash_password()` and verified in constant time via `bcrypt.checkpw()`.

28. **Explain the JWT payload structure in ShopSathi AI.**
    Tokens use `HS256` signed by `JWT_SECRET_KEY` and contain `sub` (`customer_id`), `role`, unique `jti`, `type="access"`, `iat`, and `exp`.

29. **How does logout actually invalidate a stateless JWT token?**
    On `POST /auth/logout`, the backend extracts the token's unique `jti` and inserts it into the `revoked_tokens` table. Every authenticated request checks `RevokedToken` so logged-out tokens are rejected even before `exp`.

30. **Why is `Customer.role` never accepted from registration or request headers?**
    Trusting client-supplied roles allows privilege escalation. `/auth/register` hardcodes `role="customer"`, and `require_admin` verifies `customer.role == "admin"` directly from the database record.

31. **What happens if `JWT_SECRET_KEY` is omitted in development vs. production?**
    In development/testing, `_get_jwt_secret()` creates an ephemeral random secret in memory (`secrets.token_urlsafe(48)`) so no secret is ever hardcoded in Git; in `ENVIRONMENT=production`, an unset `JWT_SECRET_KEY` raises `RuntimeError`.

32. **How do you prevent Horizontal Privilege Escalation (IDOR)?**
    Every order, address, return, refund, ticket, and AI conversation endpoint verifies that `record.customer_id == current_customer.customer_id` (or matching `owner_key`) and raises `HTTP 403 Forbidden` otherwise.

33. **How do you prevent XSS attacks in the Vanilla JS frontend?**
    All dynamic strings rendered into HTML templates (product titles, user names, order IDs, addresses, AI chat replies) pass through centralized `escapeHtml()` and `escapeAttr()` in `frontend/src/utils/html.js`.

34. **Are secrets or local database files ever pushed to GitHub?**
    No. `.gitignore` strictly excludes `.env`, `.env.*` (except `.env.example`), `*.db`, `*.db-wal`, `*.db-shm`, `venv/`, and `node_modules/`. Verified `0` staged secrets and `0` tracked DB/env files.

---

## E. Frontend & E-Commerce UX (`Q35`–`Q40`)

35. **How does client-side navigation work without reloading the page?**
    `frontend/src/router.js` listens to URL `hashchange` events, extracts route patterns like `/products/:id` or `/orders/:id`, cleans up prior page listeners if any, and renders only `#main-content`.

36. **How is the 100-product catalog organized?**
    Into `6` categories (`Electronics`: 18, `Fashion`: 18, `Footwear`: 16, `Home & Kitchen`: 16, `Beauty & Personal Care`: 16, `Sports & Fitness`: 16), each with dedicated local SVG artwork, subcategory, brand, MRP/price, stock, tags, and specs.

37. **Does ShopSathi trust prices sent from the browser cart at checkout?**
    Never. Even if someone alters browser memory/API requests, `POST /orders/checkout` fetches live `Product.price` from SQLite and computes `subtotal`, `delivery_fee`, and `amount` via `calculate_totals()`.

38. **How is delivery fee calculated?**
    Orders with subtotal `>= ₹499` qualify for free delivery (`₹0`); orders below `₹499` carry a flat `₹49` delivery fee (`STANDARD_DELIVERY_FEE`).

39. **How does the 7-day return eligibility policy work?**
    Only `Delivered` orders whose product has `returnable == True` (excluding non-returnable hygiene items) and whose `delivered_date` is within 7 days are eligible for filing a return request.

40. **How did you ensure mobile responsiveness?**
    Responsive CSS breakpoints test cleanly across `1440px`, `1280px`, `768px`, `375px`, and `320px` (verified by Playwright `E2E-07` and `P3-10`) using 2-column mobile product grids, mobile bottom navigation, and non-overlapping AI drawer controls.

---

## F. Gemini AI, Multilingual Support & Voice (`Q41`–`Q48`)

41. **Which LLM SDK and model does ShopSathi AI use?**
    It uses the official Python `google-genai` SDK (`from google import genai`) configured with `GEMINI_MODEL=gemini-3.5-flash-lite` on the backend.

42. **Why is the Gemini API called only from the backend instead of frontend JavaScript?**
    Calling Gemini from the browser would expose `GEMINI_API_KEY` in client bundles/network logs and allow users to bypass rate limits or inject ungrounded prompts. Keeping it backend-only ensures zero secret exposure.

43. **How do you prevent Gemini from hallucinating fake products or wrong prices?**
    Using Retrieval-Grounding: Gemini first classifies intent/budget JSON, Python queries real SQLite `Product` rows (`stock > 0`), and only verified DB attributes (`product_id`, `name`, `price`, `mrp`, `stock`, `specs`) are returned to build UI product cards.

44. **What happens if `GEMINI_API_KEY` is missing or quota/timeout occurs?**
    `gemini_service._invoke_model()` catches missing keys, `FuturesTimeoutError` (`12s`), and `429`/rate-limit exceptions cleanly and triggers deterministic multilingual fallback responses (`fallback_used=True`) so the chat never crashes.

45. **How does Product Comparison prevent inventing missing specs?**
    `comparison_service.py` parses actual stored `Product.specifications` JSON and populates missing keys across compared products explicitly with `"Not specified"`.

46. **How does ShopSathi support Hindi and Hinglish queries?**
    Both the Gemini system prompt and deterministic fallback regex classifiers understand Devanagari Hindi, transliterated Hinglish (e.g., *"Mera order kaha hai"*, *"2000 ke andar shoes"*), and catalog Hindi `tags`.

47. **How is conversation memory isolated across users?**
    Each session row in `ai_conversations` stores `owner_key` (`CUST101` or guest `ANON:<session>`). Reading or deleting a conversation checks `owner_key`, returning `HTTP 403` across users.

48. **How does the Voice Assistant avoid hearing its own spoken audio output?**
    `AiLauncher.js` pauses `SpeechRecognition` automatically whenever `window.speechSynthesis` is speaking (an acoustic mutex lock) and spaces out IDs (`ORD1001` ➔ `O R D 1 0 0 1`) for clear pronunciation.

---

## G. Payments, Admin & Postponed WhatsApp (`Q49`–`Q52`)

49. **Which payment methods are real vs. simulated in ShopSathi AI?**
    **Cash on Delivery (`cod`)** is the only functional payment method connected to real database orders and revenue. **Online Payment** is strictly `DEMO MODE ONLY` (educational simulation logging to `demo_payment_attempts`, zero real money charged).

50. **How do you prevent Demo Payment attempts from inflating Admin revenue?**
    Demo simulations never touch `orders` or `payments` and never mark an order `Paid`. `AdminDashboard.js` and `/admin/payments/overview` display **Real COD Collections** separately from **Demo Online Attempts**.

51. **What status transitions are allowed in Admin Order Management?**
    Defined strictly in `ALLOWED_STATUS_TRANSITIONS` (`order_service.py`), e.g., `Confirmed -> Processing/Packed/Shipped/Cancelled`, `Shipped -> Out for Delivery/Delivered`, while terminal states (`Cancelled`, `Returned`) allow no further changes.

52. **Why is WhatsApp / Kipps.AI marked as postponed / disabled?**
    Because live external Kipps.AI API URLs and merchant credentials are unavailable. The full adapter foundation (`/whatsapp/*`, HMAC-SHA256 signature verification, opt-out preferences, deduplicated templates, Admin UI) is preserved disabled (`KIPPS_WHATSAPP_ENABLED=false`) in `mocked_adapter_foundation` mode without claiming live dispatch.

---

## H. Testing & Quality Assurance (`Q53`–`Q56`)

53. **How many automated tests verify ShopSathi AI, and did they all pass?**
    All **`205 / 205`** automated checks pass cleanly: `106` Pytest tests, `55` Frontend AI/Voice QA tests, `10` API smoke tests, and `34` headless Playwright E2E checks (`8 + 10 + 10 + 6`).

54. **How do you run AI and WhatsApp unit tests without spending Gemini credits or sending real WhatsApp messages?**
    Pytest uses `monkeypatch` in `tests/test_phase3_ai.py` and `tests/test_phase4b_whatsapp.py` to simulate deterministic mocked responses, timeouts, and `429` quota failures cleanly.

55. **What do the Playwright E2E suites verify that Pytest alone does not?**
    Playwright drives a real headless Chromium browser against a live FastAPI server to test actual DOM rendering, CSS responsive layouts (`1280px` down to `320px`), `localStorage`/JWT session transitions, checkout flows, Admin portals, and `0` uncaught JS page errors.

56. **What is the most important production migration needed if scaling ShopSathi AI to 10,000 concurrent users?**
    Switching `DATABASE_URL` from single-node SQLite to PostgreSQL, replacing the in-memory rate limiter with Redis, and connecting live merchant payment gateway + Kipps.AI credentials in production environment secrets.
