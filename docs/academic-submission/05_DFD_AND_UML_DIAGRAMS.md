# 05 — Data Flow (DFD) & UML Diagrams

All diagrams below reflect the exact verified routes, actors, tables, and logic inside ShopSathi AI.

---

## 1. DFD Level 0 — Context Diagram

```mermaid
flowchart LR
    Customer(["Customer\n(Web Browser / Mobile)"])
    Admin(["Administrator\n(Admin JWT Portal)"])
    Gemini(["Google Gemini API\n(gemini-3.5-flash-lite)\nOptional Server LLM"])
    Kipps(["Kipps.AI WhatsApp\n(Disabled / Mocked Foundation)"])

    System(("ShopSathi AI\nE-Commerce & AI\nSupport Platform\n(FastAPI + SQLite)"))

    Customer -->|"Browse, Search, Cart,\nCOD Checkout, AI Chat, Voice"| System
    System -->|"Catalog, Order Status,\nCOD Confirmation, AI Replies"| Customer

    Admin -->|"Product CRUD, Order Status,\nCOD Collection, Insights"| System
    System -->|"Live KPIs, COD vs Demo\nMetrics, Audit Logs"| Admin

    System -->|"Bounded Intent Prompt"| Gemini
    Gemini -->|"Structured JSON / Text"| System

    System -.->|"Mocked When Disabled"| Kipps
```

---

## 2. DFD Level 1 — Core Functional Processes

```mermaid
flowchart TB
    C(["Customer"])
    A(["Admin"])

    P1(("1.0\nAuth &\nAddress Mgmt"))
    P2(("2.0\nCatalog &\nDiscovery"))
    P3(("3.0\nCart & Atomic\nCOD Checkout"))
    P4(("4.0\nReturns, Refunds\n& Support"))
    P5(("5.0\nGrounded Gemini\n& Voice AI"))
    P6(("6.0\nAdmin & Payment\nControl"))

    D1[("customers / addresses\nrevoked_tokens")]
    D2[("products\nproduct_views")]
    D3[("cart_items / orders\norder_items / payments")]
    D4[("demo_payment_attempts")]
    D5[("returns / refunds\nsupport_tickets")]
    D6[("ai_conversations\nai_messages")]

    C -->|Login / Register| P1 <--> D1
    C -->|Search / Filter| P2 <--> D2
    C -->|Add / Checkout COD| P3 <--> D2
    P3 <--> D3
    C -->|Simulate Demo Pay| P3 --> D4
    C -->|Cancel / Return / Ticket| P4 <--> D3
    P4 <--> D5
    C -->|Chat / Compare / Order Query| P5 <--> D2
    P5 <--> D3
    P5 <--> D6
    A -->|Manage Catalog / Orders / COD| P6 <--> D2
    P6 <--> D3
    P6 <--> D4
    P6 <--> D5
```

---

## 3. UML Use Case Diagram

```mermaid
flowchart LR
    Guest(["Guest User\n(Unauthenticated)"])
    Cust(["Authenticated\nCustomer"])
    Adm(["Admin\n(role = admin)"])

    subgraph ShopSathi["ShopSathi AI System Boundary"]
        UC1(["Browse 100 Products &\nFilter / Search"])
        UC2(["Use AI Shopping\nAssistant & Compare"])
        UC3(["Register / Login JWT\n& Manage Addresses"])
        UC4(["Manage Persistent Cart\n& Wishlist"])
        UC5(["Place COD Order"])
        UC6(["Try Online Payment\nDEMO MODE"])
        UC7(["Track / Cancel Order,\nReturns & Support"])
        UC8(["Ask AI About Own\nOrder Status"])
        UC9(["Manage Products &\nInventory Stock"])
        UC10(["Update Order Status &\nMark COD Collected"])
        UC11(["View Real COD vs Demo\nAnalytics & AI Insights"])
    end

    Guest --- UC1
    Guest --- UC2

    Cust --- UC1
    Cust --- UC2
    Cust --- UC3
    Cust --- UC4
    Cust --- UC5
    Cust --- UC6
    Cust --- UC7
    Cust --- UC8

    Adm --- UC9
    Adm --- UC10
    Adm --- UC11
```

---

## 4. Activity Diagram — Checkout Workflow (COD vs. Demo Online Payment)

```mermaid
flowchart TD
    Start(["Customer opens Checkout #/checkout"]) --> AuthCheck{"Authenticated\nJWT?"}
    AuthCheck -- No --> RedirectLogin["Redirect to #/login"]
    AuthCheck -- Yes --> MethodChoice{"Selected Payment\nMethod?"}

    MethodChoice -- "Online Payment (DEMO MODE)" --> DemoClick["Select Demo Channel\n(UPI / Card / NetBanking)\nNo Card/CVV/PIN Inputs"]
    DemoClick --> SimOutcome["Simulate Success or Failure\nPOST /payments/demo/simulate"]
    SimOutcome --> SaveDemo["Insert into demo_payment_attempts\nReturn DEMO_DISCLAIMER"]
    SaveDemo --> NoticeDemo["Show Demo Result Badge\n(Order NOT placed or marked Paid)\nPrompt: Switch to COD"]
    NoticeDemo --> MethodChoice

    MethodChoice -- "Cash on Delivery (COD - Functional)" --> ValidateAddr["Validate Customer Address &\nCart Items"]
    ValidateAddr --> SubmitCheckout["POST /orders/checkout\n(payment_method = 'cod', idempotency_key)"]
    SubmitCheckout --> IdemCheck{"Duplicate\nidempotency_key?"}
    IdemCheck -- Yes --> ReturnExisting["Return Existing Saved Order\n(No duplicate stock deduction)"]
    IdemCheck -- No --> StockCheck{"Stock >=\nQuantity?"}
    StockCheck -- No --> Error400["Abort & Rollback Transaction\nReturn HTTP 400 Insufficient Stock"]
    StockCheck -- Yes --> CommitTx["Atomic DB Transaction:\n1. Deduct Product Stock\n2. Compute Subtotal & Delivery Fee\n3. Create Order (Confirmed / Pending)\n4. Create OrderItems & Payment (cod)\n5. Clear DB Cart"]
    CommitTx --> ConfPage["Navigate to #/order-confirmation/:id"]
```

---

## 5. Sequence Diagram — Grounded AI Chat Interaction

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant UI as AiLauncher.js (#ai-panel)
    participant Router as FastAPI /ai/chat
    participant RL as Rate Limiter
    participant Gemini as gemini_service (gemini-3.5-flash-lite)
    participant DB as SQLite (products / orders / ai_conversations)

    Customer->>UI: Sends query ("5000 ke andar headphones dikhao")
    UI->>Router: POST /ai/chat (+ Bearer JWT & conversation_id)
    Router->>RL: enforce_ai_rate_limit() (30 req/min)
    Router->>DB: Verify conversation ownership (owner_key / 403 check)
    Router->>Gemini: Extract structured intent & budget JSON
    alt Gemini Available
        Gemini-->>Router: {intent: "product_search", max_price: 5000, lang: "hinglish"}
    else Key Missing / Timeout / Quota 429
        Router->>Router: Deterministic multilingual regex fallback
    end
    Router->>DB: Query real active Products <= ₹5000 & stock > 0
    DB-->>Router: Real DB product rows
    Router->>DB: Persist turn in ai_conversations & ai_messages
    Router-->>UI: Reply text + DB-grounded ProductCards + conversation_id
    UI-->>Customer: Renders Hinglish answer + clickable cards (+ Cart / Compare)
```

---

## 6. Sequence Diagram — Real COD Checkout & Admin Collection

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    actor Admin
    participant UI as Checkout.js / AdminDashboard.js
    participant OrderAPI as POST /orders/checkout
    participant AdminAPI as PATCH /admin/orders/{id}/payment
    participant DB as SQLite (orders, payments, products)

    Customer->>UI: Enters address & clicks Place COD Order
    UI->>OrderAPI: {address_id, payment_method: "cod", idempotency_key}
    OrderAPI->>DB: BEGIN TX -> Check idempotency & UPDATE products SET stock = stock - qty WHERE stock >= qty
    alt Sufficient Stock
        OrderAPI->>DB: INSERT orders (Confirmed, Pending) + order_items + payments (cod, Pending) & DELETE cart_items
        OrderAPI-->>UI: HTTP 201 OrderResponse (COD • Pending)
    else Insufficient Stock
        OrderAPI-->>UI: HTTP 400 Out of stock (Zero partial state)
    end

    Admin->>UI: Opens #/admin -> Payments & Demo tab
    UI->>AdminAPI: PATCH /admin/orders/{id}/payment {payment_status: "Paid"}
    Note over AdminAPI: require_admin checks DB role == "admin"
    AdminAPI->>DB: UPDATE orders & payments -> Paid + INSERT audit_logs
    AdminAPI-->>UI: HTTP 200 COD Payment Collected
```
