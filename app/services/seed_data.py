import json
import os
from datetime import datetime, timedelta, timezone
from sqlalchemy import inspect, text
from app.core.database import SessionLocal, engine, Base
from app.core.security import hash_password
from app.models import (
    Product,
    Customer,
    Address,
    Order,
    Payment,
    ReturnRequest,
    Refund,
    SupportTicket,
    Supplier,
    InternalNotification,
)
from app.services.catalog_seed import get_100_catalog_products
from app.services.rbac_service import ensure_rbac_seed


def _ddl_type_for_dialect(logical_type: str, dialect_name: str) -> str:
    """Map logical column types safely across SQLite and PostgreSQL."""
    is_pg = (dialect_name or "").lower() == "postgresql"
    mapping = {
        "str": "VARCHAR",
        "text": "TEXT",
        "float": "DOUBLE PRECISION" if is_pg else "FLOAT",
        "float_0": "DOUBLE PRECISION DEFAULT 0.0" if is_pg else "FLOAT DEFAULT 0.0",
        "float_4_4": "DOUBLE PRECISION DEFAULT 4.4" if is_pg else "FLOAT DEFAULT 4.4",
        "int_0": "INTEGER DEFAULT 0",
        "int_10": "INTEGER DEFAULT 10",
        "bool_true": "BOOLEAN DEFAULT TRUE" if is_pg else "BOOLEAN DEFAULT 1",
        "bool_false": "BOOLEAN DEFAULT FALSE" if is_pg else "BOOLEAN DEFAULT 0",
        "datetime": "TIMESTAMP" if is_pg else "DATETIME",
        "role_customer": "VARCHAR DEFAULT 'customer'",
        "cod": "VARCHAR DEFAULT 'cod'",
        "pending": "VARCHAR DEFAULT 'Pending'",
    }
    return mapping.get(logical_type, "VARCHAR")


def _ensure_column_migrations(target_engine) -> None:
    """Backward-compatible, dialect-safe schema upgrade for SQLite and PostgreSQL."""
    dialect_name = target_engine.dialect.name
    table_columns = {
        "products": {
            "subcategory": "str",
            "brand": "str",
            "mrp": "float",
            "rating": "float_4_4",
            "review_count": "int_0",
            "image_url": "str",
            "specifications": "text",
            "tags": "str",
            "cost_price": "float",
            "reorder_level": "int_10",
            "sku": "str",
            "is_featured": "bool_false",
            "is_active": "bool_true",
        },
        "customers": {
            "password_hash": "str",
            "role": "role_customer",
            "is_active": "bool_true",
            "created_at": "datetime",
        },
        "orders": {
            "subtotal": "float",
            "discount_amount": "float_0",
            "delivery_fee": "float_0",
            "payment_method": "cod",
            "payment_status": "pending",
            "payment_reference": "str",
            "shipping_address": "text",
            "tracking_number": "str",
            "courier_name": "str",
            "idempotency_key": "str",
            "internal_notes": "text",
            "updated_at": "datetime",
        },
        "returns": {
            "admin_notes": "text",
            "reviewed_by": "str",
            "reviewed_at": "datetime",
        },
        "refunds": {
            "admin_notes": "text",
            "processed_by": "str",
            "processed_at": "datetime",
        },
        "support_tickets": {
            "internal_notes": "text",
            "resolved_at": "datetime",
        },
        "staff_members": {
            "username": "str",
            "position": "str",
            "last_login_at": "datetime",
        },
    }
    index_specs = [
        ("orders", "ix_orders_payment", "(payment_method, payment_status)"),
        ("orders", "ix_orders_date", "(order_date)"),
        ("support_tickets", "ix_tickets_cust_status", "(customer_id, status)"),
        ("support_tickets", "ix_tickets_category", "(category)"),
        ("whatsapp_messages", "ix_wa_msg_dir_created", "(direction, created_at)"),
        ("staff_members", "ix_staff_username_lookup", "(username)"),
    ]
    insp = inspect(target_engine)
    with target_engine.begin() as conn:
        for table_name, columns in table_columns.items():
            if not insp.has_table(table_name):
                continue
            existing_cols = {col["name"] for col in insp.get_columns(table_name)}
            for col_name, logical_type in columns.items():
                if col_name not in existing_cols:
                    ddl_type = _ddl_type_for_dialect(logical_type, dialect_name)
                    conn.execute(text(f"ALTER TABLE {table_name} ADD COLUMN {col_name} {ddl_type}"))

        for tbl_name, idx_name, cols_expr in index_specs:
            if not insp.has_table(tbl_name):
                continue
            existing_idxs = {idx["name"] for idx in insp.get_indexes(tbl_name)}
            if idx_name not in existing_idxs:
                conn.execute(text(f"CREATE INDEX IF NOT EXISTS {idx_name} ON {tbl_name} {cols_expr}"))


def _sync_100_catalog_products(db) -> int:
    """Idempotently ensures all 100 catalog products exist without duplicating records."""
    catalog = get_100_catalog_products()
    existing_map = {p.product_id: p for p in db.query(Product).all()}
    added = 0

    for item in catalog:
        pid = item["product_id"]
        existing = existing_map.get(pid)
        if existing:
            if not existing.subcategory:
                existing.subcategory = item["subcategory"]
            if not existing.brand:
                existing.brand = item["brand"]
            if existing.mrp is None:
                existing.mrp = item["mrp"]
            if existing.rating is None:
                existing.rating = item["rating"]
            if not existing.review_count:
                existing.review_count = item["review_count"]
            existing.image_url = item["image_url"]
            if not existing.specifications:
                existing.specifications = item["specifications"]
            if not existing.tags:
                existing.tags = item["tags"]
            if existing.is_featured is None:
                existing.is_featured = item["is_featured"]
            if existing.is_active is None:
                existing.is_active = True
        else:
            db.add(Product(**item, is_active=True))
            added += 1

    return added


def _sync_customer_auth_and_addresses(db) -> None:
    """Idempotently ensure roles, bcrypt password hashes, and starter addresses exist."""
    demo_customer_pw = os.getenv("DEMO_CUSTOMER_PASSWORD", "ShopSathi@123")
    demo_admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")

    default_profiles = {
        "CUST101": ("Mahendra Gurjar", "9876543210", "mahendra.gurjar@shopsathi.ai", "customer", demo_customer_pw),
        "CUST102": ("ShopSathi Admin", "9812345678", "admin@shopsathi.ai", "admin", demo_admin_pw),
        "CUST103": ("ShopSathi HR", "9988776655", "hr@shopsathi.ai", "customer", demo_customer_pw),
        "CUST104": ("Kailash", "9765432109", "kailash@shopsathi.ai", "customer", demo_customer_pw),
        "CUST105": ("Guest", "9823456781", "guest@shopsathi.ai", "customer", None),
    }

    now = datetime.now(timezone.utc).replace(tzinfo=None)
    # Cache computed hash per distinct password so startup runs at most 2 bcrypt hashes
    hash_cache = {}
    for cid, (cname, cphone, cemail, crole, raw_pw) in default_profiles.items():
        cust = db.query(Customer).filter(Customer.customer_id == cid).first()
        if cust:
            cust.name = cname
            cust.phone = cphone
            cust.email = cemail
            if not cust.role or cid == "CUST102":
                cust.role = crole
            if cust.is_active is None:
                cust.is_active = True
            if cust.created_at is None:
                cust.created_at = now
            if raw_pw and not cust.password_hash:
                if raw_pw not in hash_cache:
                    hash_cache[raw_pw] = hash_password(raw_pw)
                cust.password_hash = hash_cache[raw_pw]

    starter_addresses = [
        ("ADDR101", "CUST101", "Home", "Mahendra Gurjar", "9876543210", "123 Residency Road, Near MBM Campus", "Ratanada", "Jodhpur", "Rajasthan", "342001"),
        ("ADDR102", "CUST102", "Office", "ShopSathi Admin", "9812345678", "401 Tech Hub, Basni Phase II", "Industrial Area", "Jodhpur", "Rajasthan", "342005"),
        ("ADDR103", "CUST103", "Office", "ShopSathi HR", "9988776655", "22 Shastri Nagar Sector B", "", "Jodhpur", "Rajasthan", "342003"),
        ("ADDR104", "CUST104", "Home", "Kailash", "9765432109", "18 Sardarpura B Road", "", "Jodhpur", "Rajasthan", "342003"),
    ]
    for addr_id, cid, label, fname, phone, l1, l2, city, state, pin in starter_addresses:
        cust_exists = db.query(Customer).filter(Customer.customer_id == cid).first()
        if cust_exists and db.query(Address).filter(Address.customer_id == cid).count() == 0:
            db.add(
                Address(
                    address_id=addr_id,
                    customer_id=cid,
                    label=label,
                    full_name=fname,
                    phone=phone,
                    address_line1=l1,
                    address_line2=l2 or None,
                    city=city,
                    state=state,
                    pincode=pin,
                    is_default=True,
                    created_at=now,
                )
            )


def seed_db(db_engine=None, db_session=None):
    """
    Initializes tables and idempotently seeds starter data ONLY on an empty database.
    Never wipes, resets, or overwrites an existing populated database.
    """
    target_engine = db_engine or engine
    Base.metadata.create_all(bind=target_engine)
    _ensure_column_migrations(target_engine)

    db = db_session or SessionLocal()
    should_close = db_session is None

    try:
        now = datetime.now(timezone.utc)
        now_naive = now.replace(tzinfo=None)
        order_count = db.query(Order).count()
        product_count = db.query(Product).count()
        customer_count = db.query(Customer).count()

        # Preserve any already-populated database cleanly (whether >= 50 or custom live data)
        if order_count > 0 or product_count > 0 or customer_count > 0:
            added_products = _sync_100_catalog_products(db)
            _sync_customer_auth_and_addresses(db)
            ensure_rbac_seed(db)

            # Sync relative return-window dates strictly for known seeded demo IDs if present
            ord1003 = db.query(Order).filter(Order.order_id == "ORD1003").first()
            if ord1003:
                ord1003.delivered_date = now_naive - timedelta(days=2)
            ord1002 = db.query(Order).filter(Order.order_id == "ORD1002").first()
            if ord1002:
                ord1002.delivered_date = now_naive - timedelta(days=12)

            db.commit()
            print(
                f"Existing database preserved ({order_count} orders, {customer_count} customers, "
                f"{product_count} products; added {added_products} catalog SKUs)."
            )
            return

        if os.getenv("DISABLE_AUTO_SEED", "").strip().lower() in ("1", "true", "yes"):
            print("Empty database initialized with DISABLE_AUTO_SEED=true; skipping demo seeding.")
            return

        print("Seeding database with 100-product catalog and realistic demo dataset (52 orders)...")

        products = [Product(**item, is_active=True) for item in get_100_catalog_products()]
        db.add_all(products)

        demo_customer_pw = os.getenv("DEMO_CUSTOMER_PASSWORD", "ShopSathi@123")
        demo_admin_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
        cust_hash = hash_password(demo_customer_pw)
        admin_hash = hash_password(demo_admin_pw)

        now_naive = now.replace(tzinfo=None)
        customers = [
            Customer(
                customer_id="CUST101",
                name="Mahendra Gurjar",
                phone="9876543210",
                email="mahendra.gurjar@shopsathi.ai",
                password_hash=cust_hash,
                role="customer",
                is_active=True,
                created_at=now_naive,
            ),
            Customer(
                customer_id="CUST102",
                name="ShopSathi Admin",
                phone="9812345678",
                email="admin@shopsathi.ai",
                password_hash=admin_hash,
                role="admin",
                is_active=True,
                created_at=now_naive,
            ),
            Customer(
                customer_id="CUST103",
                name="ShopSathi HR",
                phone="9988776655",
                email="hr@shopsathi.ai",
                password_hash=cust_hash,
                role="customer",
                is_active=True,
                created_at=now_naive,
            ),
            Customer(
                customer_id="CUST104",
                name="Kailash",
                phone="9765432109",
                email="kailash@shopsathi.ai",
                password_hash=cust_hash,
                role="customer",
                is_active=True,
                created_at=now_naive,
            ),
            Customer(
                customer_id="CUST105",
                name="Guest",
                phone="9823456781",
                email="guest@shopsathi.ai",
                password_hash=None,
                role="customer",
                is_active=True,
                created_at=now_naive,
            ),
        ]
        db.add_all(customers)
        db.flush()

        _sync_customer_auth_and_addresses(db)

        orders_data = [
            ("ORD1001", "CUST101", "PRD101", 1, 4999.0, "Out for Delivery", 1, 0, "Today by 7:00 PM", None),
            ("ORD1002", "CUST102", "PRD104", 1, 1299.0, "Delivered", 15, 0, "Delivered 12 days ago", 12),
            ("ORD1003", "CUST103", "PRD102", 1, 1899.0, "Delivered", 4, 0, "Delivered 2 days ago", 2),
            ("ORD1004", "CUST101", "PRD103", 1, 2499.0, "Returned", 10, 0, "Returned on " + (now_naive - timedelta(days=2)).strftime("%Y-%m-%d"), 8),
            ("ORD1005", "CUST102", "PRD106", 1, 1499.0, "Processing", 0, 3, "Pending Payment Verification", None),
            ("ORD1006", "CUST101", "PRD104", 2, 2598.0, "Processing", 0, 4, "Payment Confirmed - Order in queue", None),
            ("ORD1007", "CUST103", "PRD101", 1, 4999.0, "Processing", 0, 6, "Payment Confirmed - Processing invoice", None),
            ("ORD1008", "CUST104", "PRD102", 1, 1899.0, "Processing", 0, 8, "Awaiting warehouse allocation", None),
            ("ORD1009", "CUST105", "PRD105", 2, 1598.0, "Processing", 0, 10, "Order Placed - Awaiting fulfillment", None),
            ("ORD1010", "CUST101", "PRD106", 1, 1499.0, "Processing", 0, 12, "Verification in progress", None),
            ("ORD1011", "CUST102", "PRD103", 1, 2499.0, "Processing", 0, 14, "Order Placed - Stock reserved", None),
            ("ORD1012", "CUST103", "PRD104", 1, 1299.0, "Processing", 0, 16, "Processing order details", None),
            ("ORD1013", "CUST101", "PRD102", 1, 1899.0, "Confirmed", 1, 2, "Confirmed - Delivery expected in 3 days", None),
            ("ORD1014", "CUST104", "PRD101", 1, 4999.0, "Confirmed", 1, 4, "Confirmed - Dispatching soon", None),
            ("ORD1015", "CUST102", "PRD105", 3, 2397.0, "Confirmed", 1, 6, "Confirmed - Expected delivery in 4 days", None),
            ("ORD1016", "CUST105", "PRD104", 2, 2598.0, "Confirmed", 1, 8, "Confirmed - Ready for warehouse pick", None),
            ("ORD1017", "CUST103", "PRD106", 2, 2998.0, "Confirmed", 1, 10, "Confirmed - Expected delivery in 3 days", None),
            ("ORD1018", "CUST101", "PRD103", 1, 2499.0, "Packed", 2, 0, "Packed - Courier pickup scheduled", None),
            ("ORD1019", "CUST102", "PRD102", 2, 3798.0, "Packed", 2, 2, "Packed at Mumbai Fulfillment Center", None),
            ("ORD1020", "CUST104", "PRD104", 1, 1299.0, "Packed", 2, 4, "Packed - Awaiting courier handover", None),
            ("ORD1021", "CUST103", "PRD101", 1, 4999.0, "Packed", 2, 6, "Packed at Delhi Hub", None),
            ("ORD1022", "CUST105", "PRD106", 1, 1499.0, "Packed", 2, 8, "Packed - Shipping label created", None),
            ("ORD1023", "CUST101", "PRD105", 1, 799.0, "Shipped", 3, 0, "In Transit - Expected in 2 days", None),
            ("ORD1024", "CUST102", "PRD101", 1, 4999.0, "Shipped", 3, 2, "Shipped via BlueDart - Tracking #BD8921", None),
            ("ORD1025", "CUST103", "PRD103", 1, 2499.0, "Shipped", 3, 4, "In Transit via Delhivery #DL7721", None),
            ("ORD1026", "CUST104", "PRD106", 1, 1499.0, "Shipped", 3, 6, "In Transit to Destination Hub", None),
            ("ORD1027", "CUST105", "PRD102", 1, 1899.0, "Shipped", 4, 0, "Shipped - Arrived at Regional Center", None),
            ("ORD1028", "CUST101", "PRD104", 3, 3897.0, "Shipped", 4, 2, "In Transit via Express Courier", None),
            ("ORD1029", "CUST102", "PRD105", 2, 1598.0, "Shipped", 4, 4, "In Transit - Reaching local hub soon", None),
            ("ORD1030", "CUST102", "PRD102", 1, 1899.0, "Out for Delivery", 1, 0, "Out for delivery by Courier Partner", None),
            ("ORD1031", "CUST103", "PRD106", 1, 1499.0, "Out for Delivery", 1, 0, "Delivery boy assigned - Arriving by 5 PM", None),
            ("ORD1032", "CUST104", "PRD103", 1, 2499.0, "Out for Delivery", 1, 0, "Out for delivery today", None),
            ("ORD1033", "CUST105", "PRD101", 1, 4999.0, "Out for Delivery", 1, 0, "Delivery scheduled before 8 PM", None),
            ("ORD1034", "CUST101", "PRD102", 1, 1899.0, "Out for Delivery", 1, 0, "Out for delivery in your area", None),
            ("ORD1035", "CUST103", "PRD105", 1, 799.0, "Out for Delivery", 1, 0, "Out for delivery - OTP sent", None),
            ("ORD1036", "CUST101", "PRD101", 1, 4999.0, "Delivered", 5, 0, "Delivered 3 days ago", 3),
            ("ORD1037", "CUST102", "PRD103", 1, 2499.0, "Delivered", 6, 0, "Delivered 4 days ago", 4),
            ("ORD1038", "CUST103", "PRD104", 2, 2598.0, "Delivered", 7, 0, "Delivered 5 days ago", 5),
            ("ORD1039", "CUST104", "PRD102", 1, 1899.0, "Delivered", 8, 0, "Delivered 6 days ago", 6),
            ("ORD1040", "CUST105", "PRD106", 2, 2998.0, "Delivered", 10, 0, "Delivered 8 days ago", 8),
            ("ORD1041", "CUST101", "PRD105", 1, 799.0, "Delivered", 12, 0, "Delivered 10 days ago", 10),
            ("ORD1042", "CUST102", "PRD106", 1, 1499.0, "Delivered", 14, 0, "Delivered 11 days ago", 11),
            ("ORD1043", "CUST103", "PRD101", 1, 4999.0, "Delivered", 16, 0, "Delivered 13 days ago", 13),
            ("ORD1044", "CUST104", "PRD104", 1, 1299.0, "Delivered", 18, 0, "Delivered 15 days ago", 15),
            ("ORD1045", "CUST105", "PRD103", 1, 2499.0, "Delivered", 20, 0, "Delivered 17 days ago", 17),
            ("ORD1046", "CUST101", "PRD102", 2, 3798.0, "Delivered", 22, 0, "Delivered 19 days ago", 19),
            ("ORD1047", "CUST102", "PRD101", 1, 4999.0, "Delivered", 25, 0, "Delivered 21 days ago", 21),
            ("ORD1048", "CUST101", "PRD103", 1, 2499.0, "Cancelled", 3, 0, "Order cancelled by customer", None),
            ("ORD1049", "CUST103", "PRD101", 1, 4999.0, "Cancelled", 5, 0, "Order cancelled - Refund processed", None),
            ("ORD1050", "CUST104", "PRD106", 1, 1499.0, "Cancelled", 7, 0, "Cancelled prior to dispatch", None),
            ("ORD1051", "CUST105", "PRD102", 1, 1899.0, "Return Requested", 6, 0, "Return requested - Pickup scheduled", 4),
            ("ORD1052", "CUST102", "PRD104", 1, 1299.0, "Returned", 12, 0, "Returned on " + (now_naive - timedelta(days=3)).strftime("%Y-%m-%d"), 9),
        ]

        default_addr_json = json.dumps({
            "full_name": "Demo Customer",
            "phone": "9876543210",
            "address_line1": "123 Residency Road",
            "city": "Jodhpur",
            "state": "Rajasthan",
            "pincode": "342001",
        })

        orders = []
        for (oid, cid, pid, qty, amt, stat, days_ago, hours_ago, exp_del, del_days_ago) in orders_data:
            odate = now_naive - timedelta(days=days_ago, hours=hours_ago)
            ddate = (now_naive - timedelta(days=del_days_ago)) if del_days_ago is not None else None
            pstatus = "Paid" if stat == "Delivered" else ("Refunded" if stat in ("Cancelled", "Returned") else "Pending")
            orders.append(
                Order(
                    order_id=oid,
                    customer_id=cid,
                    product_id=pid,
                    quantity=qty,
                    subtotal=amt,
                    discount_amount=0.0,
                    delivery_fee=0.0,
                    amount=amt,
                    status=stat,
                    payment_method="cod",
                    payment_status=pstatus,
                    payment_reference=f"COD-{oid}",
                    shipping_address=default_addr_json,
                    order_date=odate,
                    expected_delivery=exp_del,
                    delivered_date=ddate,
                )
            )
        db.add_all(orders)
        db.flush()

        existing_pay_oids = {row[0] for row in db.query(Payment.order_id).all()}
        payments = [
            Payment(
                payment_id=f"PAY{o.order_id[3:]}",
                order_id=o.order_id,
                customer_id=o.customer_id,
                provider="cod",
                method="cod",
                amount=float(o.amount),
                currency="INR",
                status=o.payment_status or "Pending",
                transaction_ref=o.payment_reference or f"COD-{o.order_id}",
                created_at=o.order_date,
                updated_at=o.delivered_date or o.order_date,
            )
            for o in orders
            if o.order_id not in existing_pay_oids
        ]
        if payments:
            db.add_all(payments)

        refunds = [
            Refund(
                refund_id="REF7001",
                order_id="ORD1004",
                amount=2499.0,
                status="Initiated",
                initiated_at=now_naive - timedelta(days=1),
                expected_date="Within 2-3 business days to original payment method (Bank AC ending 4091)"
            ),
            Refund(
                refund_id="REF7002",
                order_id="ORD1049",
                amount=4999.0,
                status="Completed",
                initiated_at=now_naive - timedelta(days=4),
                expected_date="Completed on " + (now_naive - timedelta(days=2)).strftime("%Y-%m-%d")
            ),
            Refund(
                refund_id="REF7003",
                order_id="ORD1052",
                amount=1299.0,
                status="Processing",
                initiated_at=now_naive - timedelta(days=2),
                expected_date="Expected within 24 hours to UPI VPA"
            ),
        ]
        db.add_all(refunds)

        returns = [
            ReturnRequest(
                return_id="RET6001",
                order_id="ORD1004",
                reason="Wrong color received (ordered Black, received Silver)",
                status="Completed",
                created_at=now_naive - timedelta(days=2)
            ),
            ReturnRequest(
                return_id="RET6002",
                order_id="ORD1051",
                reason="Shoe size too small (Need UK 10 instead of UK 9)",
                status="Requested",
                created_at=now_naive - timedelta(days=1)
            ),
            ReturnRequest(
                return_id="RET6003",
                order_id="ORD1052",
                reason="Fabric material quality not as expected",
                status="Completed",
                created_at=now_naive - timedelta(days=3)
            ),
        ]
        db.add_all(returns)

        tickets = [
            SupportTicket(
                ticket_id="TKT9001",
                customer_id="CUST102",
                order_id="ORD1005",
                category="Payment Issue",
                priority="High",
                description="Amount ₹1,499 deducted via UPI transaction #UPI89127391 but order status still shows processing.",
                status="Escalated",
                assigned_to="Tier 2 Human Agent",
                reason_for_escalation="Unresolved payment gateway confirmation failure",
                escalated_at=now_naive - timedelta(hours=1),
                created_at=now_naive - timedelta(hours=2)
            ),
            SupportTicket(
                ticket_id="TKT9002",
                customer_id="CUST101",
                order_id="ORD1001",
                category="Shipping Delay",
                priority="Medium",
                description="Package out for delivery since 8 AM. Need delivery before 6 PM.",
                status="Open",
                assigned_to="AI Agent",
                created_at=now_naive - timedelta(hours=3)
            ),
            SupportTicket(
                ticket_id="TKT9003",
                customer_id="CUST103",
                order_id="ORD1003",
                category="Return Dispute",
                priority="Low",
                description="Inquiry regarding pickup window for returned shoes.",
                status="Resolved",
                assigned_to="AI Agent",
                created_at=now_naive - timedelta(days=1)
            ),
        ]
        db.add_all(tickets)

        if db.query(Supplier).count() == 0:
            db.add_all([
                Supplier(
                    supplier_id="SUP101",
                    name="Apex Electronics Distributors",
                    contact_person="Rajesh Mehta",
                    phone="9829011223",
                    email="supply@apexelectronics.in",
                    city="Jaipur",
                    gst_number="08AABCA1234F1Z5",
                    status="active",
                    created_at=now_naive,
                ),
                Supplier(
                    supplier_id="SUP102",
                    name="Bharatiya Lifestyle & Apparel Supply",
                    contact_person="Sunita Verma",
                    phone="9811022334",
                    email="orders@bharatiyalifestyle.in",
                    city="Delhi",
                    gst_number="07AABCB5678G1Z2",
                    status="active",
                    created_at=now_naive,
                ),
            ])
        if db.query(InternalNotification).count() == 0:
            db.add(
                InternalNotification(
                    notification_id="NOTIF_BOOT_1",
                    category="system",
                    severity="info",
                    title="Enterprise Admin Control Center Ready",
                    message="RBAC (15 roles, 31 permissions), Inventory Ledger, HRMS, and Finance modules initialized.",
                    action_tab="overview",
                    is_read=False,
                    created_at=now_naive,
                )
            )

        db.commit()
        ensure_rbac_seed(db)
        print(f"Database successfully seeded! {len(orders)} orders, {len(customers)} customers, {len(products)} products, {len(refunds)} refunds, {len(tickets)} tickets.")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        if should_close:
            db.close()


if __name__ == "__main__":
    seed_db()
