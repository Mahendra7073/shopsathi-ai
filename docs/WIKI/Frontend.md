# Frontend Architecture

The **ShopSathi AI** frontend is built with **Vanilla JavaScript (ES6 Modules)** and bundled by **Vite** into `frontend/dist/` (served automatically by FastAPI at `/app/`).

---

## Design System & Visual Identity
- **Palette**: Primary Blue `#2563EB`, Hover `#1D4ED8`, Deep Navy `#0F172A`, Cyan Accent `#06B6D4`, Surface Background `#F8FAFC`, White Cards `#FFFFFF`, Borders `#E2E8F0`.
- **Responsive Breakpoints**: Tested across `1440px`, `1280px`, `768px`, `375px`, and `320px` viewports using CSS grid (4-column desktop / 2-column mobile catalog) and mobile bottom navigation.

---

## All `15` Registered SPA Views (`frontend/src/router.js`)

| Route Pattern | Module | Description |
|---|---|---|
| `#/` | `Home.js` | Hero banner, 6 category cards, Deal of the Day, Trending, Best Sellers, AI promo |
| `#/products` | `Products.js` | 100-item catalog grid, sidebar facet filters, sorting, search & pagination |
| `#/products/:id` | `ProductDetail.js` | Gallery, discount savings, specs, demo pincode check, AI Similar/Compare/FBT |
| `#/cart` | `Cart.js` | Server/localStorage synced shopping cart with stock-capped quantities |
| `#/wishlist` | `Wishlist.js` | Persistent saved items with one-click Move to Cart |
| `#/checkout` | `Checkout.js` | Saved addresses, real **COD** placement, isolated **Online Payment `DEMO MODE`** |
| `#/order-confirmation/:id` | `OrderConfirmation.js` | Saved order breakdown & COD payment status badge |
| `#/orders` | `Orders.js` | Authenticated customer order history |
| `#/orders/:id` | `OrderDetail.js` | Delivery timeline, tracking metadata & eligible order cancellation |
| `#/returns` | `Returns.js` | 7-day return eligibility validator, return wizard & refund tracker |
| `#/support` | `Support.js` | Customer ticket creation & Tier-2 human escalation |
| `#/profile` | `Profile.js` | Profile details, employee role/ID badges, Indian PIN address book CRUD & WhatsApp preference toggle |
| `#/login` | `Login.js` | Unified JWT login (Username, Employee ID, Email, or Customer ID) & customer registration |
| `#/info/:slug` | `Info.js` | About, Contact, Privacy Policy, Terms & Return Policy info pages |
| `#/admin` | `AdminDashboard.js` | Enterprise Admin Control Center (`17` RBAC-filtered tabs, `/admin/rbac/me` identity sync, `16` SVG charts, ERP, HRMS & Security) |

![Unified Storefront Header & Catalog](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/02-product-listing.png)
*Storefront catalog (`#/products`) featuring multi-facet filters, sorting, and live product badges.*

---

## Key Frontend Modules
- `frontend/src/services/api.js`: Centralized fetch client injecting `Authorization: Bearer <token>`, `X-Customer-ID`, and `X-AI-Session` headers, normalizing 401 expiry and resolving static image paths (`resolveImageUrl`).
- `frontend/src/store/index.js`: Reactive state store managing JWT session state, cross-tab `storage` sync, same-account profile updates, cart sync (`POST /cart/sync`), and wishlist persistence.
- `frontend/src/utils/html.js`: Shared `escapeHtml()` and `escapeAttr()` utilities preventing XSS across rendered product cards, checkout details, and AI chat bubbles.
- `frontend/src/components/ai/AiLauncher.js`: Persistent chat drawer & W3C Web Speech Voice modal with grounded cards, spec comparison, conversation history, and retry controls.

**Navigation:** [Home](Home.md) · [System Architecture](System-Architecture.md) · [Backend Architecture & API](Backend-API.md)
