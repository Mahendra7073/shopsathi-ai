# Enterprise Admin Control Center & Inventory Management

The Enterprise Admin Control Center (`#/admin`, [`AdminDashboard.js`](../../frontend/src/pages/AdminDashboard.js)) empowers authorized staff (`15` business roles and `31` granular permissions enforced server-side via `require_admin` & `require_permission`) across **`17` role-filtered sidebar sections**:

## Core Modules (`app/routers/admin.py`, `admin_rbac.py`, `admin_enterprise.py`)
1. **Executive Overview KPIs (`GET /admin/dashboard`, `/admin/enterprise/overview`)**: Live revenue, net revenue, AOV, COD collected/pending, low-stock alerts, previous-period `%` deltas, and custom/preset date windows.
2. **Analytics & 16 Interactive SVG Charts (`GET /admin/analytics/charts`)**: Daily/Weekly/Monthly/Yearly database-backed charts covering sales trend, COGS/expenses, categories, top/least SKUs, payment isolation, customer segments, returns, stock health, AI vs escalation split, and department headcount.
3. **Products, Inventory, Suppliers & Purchase Orders**: Product CRUD (`cost_price`, `reorder_level`, `sku`), atomic stock adjustments logged to `inventory_movements`, supplier create/update (`PATCH /admin/suppliers/{id}`), and purchase order creation/receiving.
4. **Sales, Orders, Invoices & CSV Export**: Order fulfillment transitions, courier tracking, internal notes, printable invoices (`/admin/orders/{id}/invoice`), and formula-safe CSV exports.
5. **Payments & Demo Isolation (`GET /admin/payments/overview`, `PATCH /admin/orders/{id}/payment`)**: Real COD pending/collected workflows strictly separated from `DEMO_ONLY` online payment simulations.
6. **Returns, Refunds, CRM & Support**: Return review/restock (`PATCH /admin/returns/{id}`), duplicate-protected refunds (`/admin/refunds`), CRM segmentation (`/admin/crm/customers`), support queue assignment, AI insights/telemetry, and disabled WhatsApp ops.
7. **Finance, Staff RBAC, Lightweight HRMS, Notifications & Security Audit**: Operational expenses, unified employee identities (`15` predefined positions, `15` roles, `31` permissions, searchable Staff Directory, Super-Admin-only `DEMO EMPLOYEE ACCOUNTS` directory without exposed hashes, anti-self-escalation, and `HTTP 403` protection preventing non-Super-Admins from modifying/deactivating `Super Admin` accounts), departments/attendance/leaves, alerts/approvals, and immutable `SecurityAuditLog`.

## Enterprise Admin & RBAC Showcase

![Super Admin Dashboard](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/10-super-admin-overview.png)
*Super Admin (`SA101`) Enterprise Control Center showing synchronized identity, `31` active permissions, and full 17-section sidebar.*

![Admin Dashboard](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/11-admin-overview.png)
*Operations Admin (`ADM102`) showing `29` active permissions (`Role-Scoped Access`) with `Security Posture` hidden and blocked server-side.*

![Analytics & 16 SVG Charts](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/12-analytics-dashboard.png)
*Analytics & Business Intelligence (`16` interactive SVG charts driven by SQLAlchemy queries).*

![Staff Directory & RBAC Permissions](https://raw.githubusercontent.com/Mahendra7073/shopsathi-ai/main/docs/project-showcase/21-rbac-permissions.png)
*RBAC Permissions Matrix across `15` roles and `31` granular permissions (`roles.manage` locked for non-Super-Admins).*

**Navigation:** [Home](Home.md) · [Security](Security.md) · [Demo Scenarios](Demo-Scenarios.md)
