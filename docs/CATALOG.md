# ShopSathi AI — 100-Product Catalog Specification

> **Total Active Products**: 100 (`PRD101` – `PRD200`)  
> **Categories**: 6 (`Electronics`, `Fashion`, `Footwear`, `Home` / *Home & Kitchen*, `Beauty & Personal Care`, `Sports & Fitness`)  
> **Seed Module**: [`app/services/catalog_seed.py`](../app/services/catalog_seed.py) & [`app/services/seed_data.py`](../app/services/seed_data.py)  
> **Image Assets**: [`app/static/images/products/`](../app/static/images/products/) (100 unique product SVGs) & [`app/static/images/categories/`](../app/static/images/categories/) (6 category SVGs)

---

## 1. Category Distribution

| # | DB Category | Storefront Display Name | Product IDs | Count | Return Policy Mix |
|---:|---|---|---|---:|---|
| 1 | `Electronics` | Electronics | `PRD101`, `PRD103`, `PRD107`–`PRD122` | **18** | 17 Returnable, 1 Final Sale (`PRD121` screen guard) |
| 2 | `Fashion` | Fashion | `PRD104`, `PRD123`–`PRD139` | **18** | 17 Returnable, 1 Final Sale (`PRD139` socks pack) |
| 3 | `Footwear` | Footwear | `PRD102`, `PRD140`–`PRD154` | **16** | 15 Returnable, 1 Final Sale (`PRD154` shoe insoles) |
| 4 | `Home` | Home & Kitchen | `PRD105`, `PRD106`, `PRD155`–`PRD168` | **16** | 12 Returnable, 4 Non-Returnable hygiene items |
| 5 | `Beauty & Personal Care` | Beauty & Personal Care | `PRD169`–`PRD184` | **16** | 4 Appliances Returnable, 12 Consumable/Hygiene Final Sale |
| 6 | `Sports & Fitness` | Sports & Fitness | `PRD185`–`PRD200` | **16** | 15 Returnable, 1 Final Sale (`PRD193` shaker bottle) |
| **Total** | **6 Categories** | — | **`PRD101`–`PRD200`** | **100** | **100% Validated (`MRP >= Price`, `Stock >= 0`)** |

---

## 2. Backward Compatibility Guarantees (`PRD101`–`PRD106`)

All six original demonstration products retain their exact IDs, names, category strings, prices, and returnability flags:

| ID | Name | Category | Price (₹) | Returnable |
|---|---|---|---:|---|
| `PRD101` | AirPro Wireless Noise-Cancelling Headphones | `Electronics` | 4,999 | `True` |
| `PRD102` | UltraFit Pro Running Shoes | `Footwear` | 1,899 | `True` |
| `PRD103` | SmartWatch Active 4 | `Electronics` | 2,499 | `True` |
| `PRD104` | Cotton Oxford Casual Shirt | `Fashion` | 1,299 | `True` |
| `PRD105` | Stainless Steel Insulated Water Bottle 1L | `Home` | 799 | `False` |
| `PRD106` | Ergonomic Memory Foam Pillow | `Home` | 1,499 | `True` |

Category alias normalization (`normalize_category_name` in `catalog_seed.py`) ensures queries for `"Home"` and `"Home & Kitchen"`, `"Beauty"` and `"Beauty & Personal Care"`, and `"Sports"` and `"Sports & Fitness"` resolve seamlessly.

---

## 3. Product Schema Fields

Each product record stores:
- Core fields: `product_id`, `name`, `category`, `price`, `description`, `stock`, `returnable`
- Phase 1 storefront fields: `subcategory`, `brand`, `mrp`, `rating` (demo catalog rating), `review_count` (demo catalog count), `image_url`, `specifications` (JSON key-value map), `tags` (English + Hindi/Hinglish search keywords), `is_featured`

---

## 4. API Endpoints Supporting the Catalog

- `GET /products` — Full catalog array (backward-compatible)
- `GET /products/categories` — 6 categories with live counts, subcategories, and image URLs
- `GET /products/catalog` — Paginated (`page`, `limit`), faceted (`categories`, `subcategories`, `brands`), filtered (`query`, `category`, `subcategory`, `brand`, `min_price`, `max_price`, `min_rating`, `in_stock`, `returnable`, `featured`), and sorted (`relevance`, `price_asc`, `price_desc`, `rating_desc`, `discount_desc`, `newest`)
- `GET /products/search` & `POST /products/search` — Smart keyword & budget search across `name`, `brand`, `category`, `subcategory`, `description`, and `tags`
- `GET /products/{product_id}` — Product detail record
- `GET /products/{product_id}/related` — Up to 4 related items in the same category
