# ShopSathi AI — DEMO EMPLOYEE ACCOUNTS (DEMO ONLY)

> **IMPORTANT SECURITY NOTICE — DEMO ONLY**
>
> These **15 predefined enterprise employee identities** are seeded strictly for **academic evaluation, viva defense, hackathon demonstrations, and local/staging RBAC testing**.
> - **Never retain fixed demo passwords** in live commercial/customer-facing production deployments without rotating credentials.
> - Passwords are **always salted and hashed with `bcrypt` (`rounds=10`)** at seed time; **plaintext passwords are never stored in the database** and **never returned by any public or admin API endpoint**.
> - Existing accounts (`CUST102` Super Admin and any previously rotated passwords) are **never overwritten** on application restart.

---

## 1. Unified Login & Storefront Dual Use

- **Login Route**: `#/login` (`POST /auth/login`)
- **Accepted Identifiers**:
  - Normalized **Username** (case-insensitive, e.g. `superadmin101`, `businessanalyst115`)
  - **Employee ID** (case-insensitive, e.g. `SA101`, `BA115`)
  - **Email Address** or **Customer ID** (`CUST101`–`CUST104`, `CUST_SA101`–`CUST_BA115`)
- **Automatic Landing Routing**:
  - Enterprise employees automatically land on `#/admin` with only the sidebar sections and actions permitted by their assigned RBAC role.
  - The same employee identity can also browse `#/products`, manage `#/cart`, and place Cash on Delivery storefront orders using their linked `customer_id`, while **customer APIs (`/customers/*`, `/orders/*`, `/cart/*`) remain strictly customer-isolated and grant zero administrative privileges**.

---

## 2. Predefined 15 Demo Employee Positions

| # | Position | Username | Employee ID | Fixed Demo Password | Assigned RBAC Role | Department | Account Scope |
|---:|---|---|---|---|---|---|---|
| 1 | **Super Admin** | `superadmin101` | `SA101` | `SuperAdmin@SA101` | `Super Admin` | Platform & Security | Full access (`31` perms, RBAC & security posture) |
| 2 | **Admin** | `admin102` | `ADM102` | `Admin@ADM102` | `Admin` | Operations & Fulfillment | Senior admin (`29` perms; **no** Super Admin governance/settings) |
| 3 | **General Manager** | `generalmanager103` | `GM103` | `GeneralManager@GM103` | `General Manager` | Operations & Fulfillment | Operations & catalog oversight (`23` perms) |
| 4 | **Sales Manager** | `salesmanager104` | `SM104` | `SalesManager@SM104` | `Sales Manager` | Operations & Fulfillment | Orders, cancellations, COD/refunds, returns (`11` perms) |
| 5 | **Sales Executive** | `salesexecutive105` | `SE105` | `SalesExecutive@SE105` | `Sales Executive` | Operations & Fulfillment | Order status updates & customer order lookup (`5` perms) |
| 6 | **Inventory Manager** | `inventorymanager106` | `IM106` | `InventoryManager@IM106` | `Inventory Manager` | Inventory & Procurement | Catalog SKUs, suppliers, purchase orders (`9` perms) |
| 7 | **Inventory Executive** | `inventoryexecutive107` | `IE107` | `InventoryExecutive@IE107` | `Inventory Executive` | Inventory & Procurement | Stock counts, PO receiving & order view (`5` perms) |
| 8 | **Customer Support Manager** | `supportmanager108` | `CSM108` | `SupportManager@CSM108` | `Customer Support Manager` | Customer Support & AI | Tickets, WhatsApp queue, returns, support staff (`9` perms) |
| 9 | **Customer Support Agent** | `supportagent109` | `CSA109` | `SupportAgent@CSA109` | `Customer Support Agent` | Customer Support & AI | Frontline support queue & order view (`6` perms) |
| 10 | **Finance Manager** | `financemanager110` | `FM110` | `FinanceManager@FM110` | `Finance Manager` | Finance & Accounts | COD settlements, refunds, expenses & ledger (`9` perms) |
| 11 | **Finance Executive** | `financeexecutive111` | `FE111` | `FinanceExecutive@FE111` | `Finance Executive` | Finance & Accounts | Read-only financial reporting & reconciliation (`4` perms) |
| 12 | **HR Manager** | `hrmanager112` | `HRM112` | `HRManager@HRM112` | `HR Manager` | People & HR | Staff directory, departments, attendance & leaves (`7` perms) |
| 13 | **HR Executive** | `hrexecutive113` | `HRE113` | `HRExecutive@HRE113` | `HR Executive` | People & HR | Daily attendance & leave workflows (`4` perms) |
| 14 | **Marketing Manager** | `marketingmanager114` | `MKT114` | `MarketingManager@MKT114` | `Marketing Manager` | Operations & Fulfillment | Analytics, customer segments & AI merchandising (`7` perms) |
| 15 | **Business Analyst / Auditor** | `businessanalyst115` | `BA115` | `BusinessAnalyst@BA115` | `Business Analyst / Auditor` | Platform & Security | Strictly read-only analytics & security audit logs (`9` perms) |

> **Preserved Legacy Bootstrap Super Admin**: `CUST102` (`admin@shopsathi.ai`) remains preserved cleanly with its existing database password hash intact (`EMP001`, `role_super_admin`).
