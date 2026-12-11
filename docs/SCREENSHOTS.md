# ShopSathi AI — Screenshot Catalog & Visual Demonstration

**Project Title:** ShopSathi AI — An AI-Powered E-Commerce and Customer Support Platform
**Academic Context:** B.Tech CSE Minor Project — MBM University, Jodhpur
**Developers:** Mahendra Gurjar (24UCSE4018) · Kailash (24UCSE4014) — Semester VII

This catalog presents genuine, high-resolution screenshots of the **ShopSathi AI** platform captured directly from the live running application (`http://localhost:8000/app/` and `https://shopsathi-ai.onrender.com/app/`).

---

## 🖥️ Core Desktop Experience (1280×800)

### 1. Home Page
![01-home.png](screenshots/latest/01-home.png)
* **Route**: `#/`
* **Features**: Modern e-commerce header with global search & 6-category strip, promotional hero banner, 6 category cards, Deal of the Day, Trending Products, Best Sellers, Department tabs, AI promo section, and Trust grid.

### 2. Category Page (Electronics)
![19-category-electronics.png](screenshots/latest/19-category-electronics.png)
* **Route**: `#/products?category=Electronics`
* **Features**: Pre-filtered 18-product Electronics view with subcategory/brand facets, price range filters, and sorting.

### 3. Product Catalog & Search (100 Products)
![02-products.png](screenshots/latest/02-products.png)
* **Route**: `#/products`
* **Features**: 4-column desktop / 2-column mobile grid across 100 products, sidebar filters (category, subcategory, brand, min/max price, rating, in-stock, returnable), sorting, and pagination.

### 4. Product Details
![03-product-detail.png](screenshots/latest/03-product-detail.png)
* **Route**: `#/products/PRD101`
* **Features**: Product image gallery, brand & rating badges, MRP & discount savings, technical specifications table, demo pincode delivery estimator, wishlist & stock-capped Add to Cart, related products, and Ask ShopSathi AI CTA.

### 4. Shopping Cart
![04-cart.png](screenshots/latest/04-cart.png)
* **Route**: `#/cart`
* **Features**: Persistent `localStorage` cart state, live item count updates, subtotal and estimated total calculation, and proceed to checkout action.

### 5. Checkout Experience (COD + Online Payment DEMO MODE)
![05-checkout.png](screenshots/latest/05-checkout.png)
* **Route**: `#/checkout`
* **Features**: Saved/new delivery shipping address, order summary breakdown, **Cash on Delivery (COD)** as the sole real functional method, and clearly badged **Online Payment (`DEMO MODE`)** interactive educational simulation panel.

### 6. Order History (Customer CUST101)
![06-orders.png](screenshots/latest/06-orders.png)
* **Route**: `#/orders`
* **Features**: Seeded customer order list displaying order IDs, status badges (Delivered, Out for Delivery, Processing, Cancelled), total amounts, and view-details triggers.

### 7. Order Details & Tracking Timeline
![07-order-detail.png](screenshots/latest/07-order-detail.png)
* **Route**: `#/orders/ORD1001`
* **Features**: Complete lifecycle tracking timeline (Order Placed → Processing → Shipped → Out for Delivery → Delivered), delivery dates, courier info, and self-service cancellation guard.

### 8. Returns & Exchanges
![08-returns.png](screenshots/latest/08-returns.png)
* **Route**: `#/returns`
* **Features**: Return request submission form, order ID selection, reason dropdown (Defective, Size Issue, Wrong Item), and return eligibility validation.

### 9. Refund Status Tracker
![09-refund-status.png](screenshots/latest/09-refund-status.png)
* **Route**: `#/returns` (Refund Status Section)
* **Features**: Real-time lookup of payout state, refund ID, amount (₹2,499), and estimated refund arrival date.

### 10. Customer Support & Escalation
![10-support.png](screenshots/latest/10-support.png)
* **Route**: `#/support`
* **Features**: Support ticket generation form, category selector (Payment Issue, Return Dispute, Shipping Delay), priority level, and escalation to human agent.

### 11. Customer Profile
![11-profile.png](screenshots/latest/11-profile.png)
* **Route**: `#/profile`
* **Features**: Authenticated customer card (Mahendra Gurjar, `CUST101`), email, phone, role badge, and active order count.

### 12. Profile Switcher (Login)
![12-login.png](screenshots/latest/12-login.png)
* **Route**: `#/login`
* **Features**: Fast multi-persona profile switcher for evaluation and demo (`CUST101` Mahendra Gurjar, `CUST102` Admin, `CUST103` HR, `CUST104` Team, `CUST105` Guest).

---

## 🤖 AI Assistant Capabilities

### 13. Smart AI Chat & Product Comparison
![13-chat-assistant.png](screenshots/latest/13-chat-assistant.png)
* **Interface**: Floating Smart AI Chat Drawer (`#ai-panel`)
* **Features**: Natural-language discovery across English/Hindi/Hinglish, DB-grounded product recommendation cards (`24-ai-recommendations.png`), side-by-side specification comparisons (`PRD101` vs `PRD113`), conversation history switcher, New/Clear controls, and retry handling.

### 13b. AI Product Recommendations in Chat
![24-ai-recommendations.png](screenshots/latest/24-ai-recommendations.png)
* **Interface**: Smart AI Chat Drawer
* **Features**: Hinglish budget query (*"5000 ke andar achhe headphones dikhao"*) returning clickable catalog cards with real prices, stock counts, ratings, `+ Cart` actions, and `Compare` selection.

### 14. Real-Time Voice Assistant
![14-voice-assistant.png](screenshots/latest/14-voice-assistant.png)
* **Interface**: Full interactive audio modal (`#ai-voice-panel`)
* **Features**: W3C Web Speech API integration, visual audio wave animation, connection status badge, live speech-to-text transcript display, and mute/stop controls.

---

## 📊 Operations & Administration

### 15. Admin Control Center (Phase 2)
![21-admin-portal.png](screenshots/latest/21-admin-portal.png)
* **Route**: `#/admin` (Protected by Admin JWT `CUST102`)
* **Features**: Live database KPIs (revenue, orders, products, customers, low-stock alerts), Product CRUD & stock controls, Order fulfillment & status transition management, and Customer account toggles.

### 16. Admin Order Management
![22-admin-orders.png](screenshots/latest/22-admin-orders.png)
* **Route**: `#/admin` (Orders Tab)
* **Features**: Order search by ID/customer/tracking, status & date filtering, courier & tracking assignment, and strict status transition enforcement.

### 16b. Admin AI Business Insights
![23-admin-ai-insights.png](screenshots/latest/23-admin-ai-insights.png)
* **Route**: `#/admin` (AI Insights Tab)
* **Features**: Real-time Most Purchased products, Most Viewed products, Category Demand revenue table, 7d/30d sales trends, and grounded Executive AI Summary.

### 16c. Admin Payments & Demo Telemetry
![25-admin-payments-demo.png](screenshots/latest/25-admin-payments-demo.png)
* **Route**: `#/admin` (Payments & Demo Tab)
* **Features**: Strictly separated **Real Cash on Delivery (COD)** collections (`COD Pending`, `COD Collected`, one-click collection controls) vs. **Online Payment (`DEMO MODE ONLY` — Excluded from Revenue)** telemetry log.

### 16d. Admin WhatsApp Support & Kipps.AI Adapter Status
![26-admin-whatsapp.png](screenshots/latest/26-admin-whatsapp.png)
* **Route**: `#/admin` (WhatsApp Support Tab)
* **Features**: Kipps.AI adapter connection readiness, inbound/outbound message delivery logs, retry triggers, escalated support tickets, and automated notification template ledger.

### 17. Legacy Operations & API Tester
![15-admin-dashboard.png](screenshots/latest/15-admin-dashboard.png)
* **URL**: `http://localhost:8000/static/index.html`
* **Features**: Aggregated real-time metrics and live structured audit log stream.

### 16. Interactive Swagger API Documentation
![16-swagger-docs.png](screenshots/latest/16-swagger-docs.png)
* **URL**: `http://localhost:8000/docs`
* **Features**: Interactive OpenAPI 3.0 specification for all 8 routers and 18 REST endpoints with schema models and live "Try it out" testing.

---

## 📱 Mobile Responsive Views (375×812)

### 17. Mobile Home Page
![17-mobile-home.png](screenshots/latest/17-mobile-home.png)
* **Viewport**: Mobile display (375×812)
* **Features**: Compact responsive header with search, 2-column category cards, sticky mobile bottom navigation, and non-overlapping AI trigger.

### 18. Mobile Products Page
![20-mobile-products.png](screenshots/latest/20-mobile-products.png)
* **Viewport**: Mobile display (375×812)
* **Features**: 2-column mobile product cards, collapsible filter drawer trigger, and responsive pagination.

### 19. Mobile Order Tracking
![18-mobile-orders.png](screenshots/latest/18-mobile-orders.png)
* **Viewport**: Mobile display (375×812)
* **Features**: Compact order status cards and mobile timeline tracking.
