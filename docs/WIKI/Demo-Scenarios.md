# Demo Scenarios & Seeded Evaluation Data

When `seed_db()` initializes `shopsathi.db`, it creates `100` products (`PRD101`–`PRD200`), `5` demo user profiles (`CUST101`–`CUST105`), saved addresses, and `52` pre-seeded orders (`ORD1001`–`ORD1052`).

---

## Pre-Seeded Evaluation Accounts

> Notice: These defaults apply strictly to local academic setup (`DEMO_CUSTOMER_PASSWORD` / `ADMIN_DEMO_PASSWORD` in `.env.example`). Never use default passwords or sample secrets in production deployments.

| Customer ID | Login Email | Seeded Default Password | Role | Verification Scenario |
|---|---|---|---|---|
| `CUST101` | `mahendra.gurjar@shopsathi.ai` | `ShopSathi@123` | `customer` | Primary customer (`ORD1001`, saved address `ADDR101`) |
| `CUST102` | `admin@shopsathi.ai` | `Admin@123` | `admin` | Administrator for `#/admin` & `/admin/*` |
| `CUST103` | `hr@shopsathi.ai` | `ShopSathi@123` | `customer` | Eligible return (`ORD1003`) & support testing |
| `CUST104` | `kailash@shopsathi.ai` | `ShopSathi@123` | `customer` | Multi-order history verification |
| `CUST105` | Guest Session | — | `guest` | Unauthenticated catalog browsing (`401` on private endpoints) |

### 15 Predefined DEMO EMPLOYEE ACCOUNTS (`#/login` -> `#/admin`)

Employees sign in with their normalized **Username**, **Employee ID**, or email (see full credential & module matrix in [`docs/DEMO_EMPLOYEE_ACCOUNTS.md`](../DEMO_EMPLOYEE_ACCOUNTS.md)):
- `superadmin101` (`SA101`, Super Admin), `admin102` (`ADM102`, Admin — strictly non-Super-Admin), `generalmanager103` (`GM103`), `salesmanager104` (`SM104`), `salesexecutive105` (`SE105`), `inventorymanager106` (`IM106`), `inventoryexecutive107` (`IE107`), `supportmanager108` (`CSM108`), `supportagent109` (`CSA109`), `financemanager110` (`FM110`), `financeexecutive111` (`FE111`), `hrmanager112` (`HRM112`), `hrexecutive113` (`HRE113`), `marketingmanager114` (`MKT114`), `businessanalyst115` (`BA115`).

---

## Core Order Scenarios

| Order ID | Customer | Product | Amount | Live Status | Verified Behavior |
|---|---|---|---|---|---|
| **`ORD1001`** | `CUST101` | AirPro Wireless Headphones (`PRD101`) | ₹4,999.0 | `Out for Delivery` | Tracking returns Today by 7:00 PM; cancellation blocked post-dispatch |
| **`ORD1002`** | `CUST102` | Cotton Oxford Casual Shirt (`PRD102`) | ₹1,299.0 | `Delivered` | Delivered 12 days ago; `CUST101` query blocked with `403 Forbidden`; return rejected (> 7 days) |
| **`ORD1003`** | `CUST103` | UltraFit Pro Running Shoes (`PRD103`) | ₹1,899.0 | `Delivered` | Delivered 2 days ago; **eligible** for 7-day return |
| **`ORD1004`** | `CUST101` | SmartWatch Active 4 (`PRD104`) | ₹2,499.0 | `Returned` | Linked to `REF7001` (`Initiated`, ₹2,499.0) |
| **`ORD1005`** | `CUST102` | Memory Foam Pillow (`PRD106`) | ₹1,499.0 | `Processing` | Cancellable pre-dispatch; linked to support ticket `TKT9001` (`Escalated`) |
