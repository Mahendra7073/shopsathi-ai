"""
Isolated Live PostgreSQL / Neon End-to-End Verification Script.
Usage (against an isolated test PostgreSQL / Neon branch DB — NEVER production):
  set TEST_POSTGRES_URL=postgresql://USER:PASS@HOST/neondb?sslmode=require
  python scripts/verify_postgres_db.py
"""

from dataclasses import dataclass
import os
import sys
from typing import Any, Callable, Dict, Optional
import uuid

from sqlalchemy import inspect, or_, text, update

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

PROTECTED_DEMO_CUSTOMER_IDS = frozenset({"CUST101", "CUST102", "CUST103", "CUST104", "CUST105"})


@dataclass
class VerificationRunState:
    """Tracks only the unique synthetic identifiers created during the current verification run."""

    run_id: str
    customer_email: str
    idempotency_key: str
    product_id: str = "PRD101"
    checkout_quantity: int = 1
    customer_id: Optional[str] = None
    order_id: Optional[str] = None
    stock_decremented: bool = False
    stock_restored: bool = False

    @classmethod
    def new(cls, product_id: str = "PRD101", checkout_quantity: int = 1) -> "VerificationRunState":
        run_id = uuid.uuid4().hex[:10]
        return cls(
            run_id=run_id,
            customer_email=f"pgtest_{run_id}@example.com",
            idempotency_key=f"pg-idem-{run_id}",
            product_id=product_id,
            checkout_quantity=checkout_quantity,
        )


def _import_models():
    from app.models import (
        AIConversation,
        AIMessage,
        Address,
        AuditLog,
        CartItem,
        Customer,
        DemoPaymentAttempt,
        Order,
        OrderItem,
        Payment,
        Product,
        ProductView,
        Refund,
        ReturnRequest,
        SupportTicket,
        WhatsAppMessage,
        WhatsAppNotificationLog,
    )

    return {
        "AIConversation": AIConversation,
        "AIMessage": AIMessage,
        "Address": Address,
        "AuditLog": AuditLog,
        "CartItem": CartItem,
        "Customer": Customer,
        "DemoPaymentAttempt": DemoPaymentAttempt,
        "Order": Order,
        "OrderItem": OrderItem,
        "Payment": Payment,
        "Product": Product,
        "ProductView": ProductView,
        "Refund": Refund,
        "ReturnRequest": ReturnRequest,
        "SupportTicket": SupportTicket,
        "WhatsAppMessage": WhatsAppMessage,
        "WhatsAppNotificationLog": WhatsAppNotificationLog,
    }


def cleanup_verification_artifacts(session_factory, state: VerificationRunState) -> Dict[str, Any]:
    """
    Atomically delete only records belonging to `state` in strict foreign-key child-to-parent order,
    and restore product stock at most once when checkout actually committed the order.
    Never touches starter demo records or artifacts from earlier runs.
    """
    models = _import_models()
    Customer = models["Customer"]
    Order = models["Order"]
    OrderItem = models["OrderItem"]
    Payment = models["Payment"]
    CartItem = models["CartItem"]
    Address = models["Address"]
    AuditLog = models["AuditLog"]
    Product = models["Product"]
    ProductView = models["ProductView"]
    ReturnRequest = models["ReturnRequest"]
    Refund = models["Refund"]
    SupportTicket = models["SupportTicket"]
    DemoPaymentAttempt = models["DemoPaymentAttempt"]
    AIConversation = models["AIConversation"]
    AIMessage = models["AIMessage"]
    WhatsAppMessage = models["WhatsAppMessage"]
    WhatsAppNotificationLog = models["WhatsAppNotificationLog"]

    summary: Dict[str, Any] = {
        "customer_deleted": 0,
        "order_deleted": 0,
        "stock_restored_qty": 0,
        "deleted_rows": {},
    }

    db = session_factory()
    stock_restored_in_tx = False
    try:
        with db.begin():
            # Resolve customer_id defensively by exact unique run email if register committed before capture
            resolved_cid = state.customer_id
            if not resolved_cid:
                cust_row = db.query(Customer).filter(Customer.email == state.customer_email).first()
                if cust_row:
                    resolved_cid = cust_row.customer_id

            if resolved_cid and resolved_cid in PROTECTED_DEMO_CUSTOMER_IDS:
                raise RuntimeError(f"Safety abort: refusing to clean up protected customer '{resolved_cid}'.")

            # Resolve order_id defensively by exact unique idempotency key if checkout committed before capture
            resolved_oid = state.order_id
            if not resolved_oid and state.idempotency_key:
                q_ord = db.query(Order).filter(Order.idempotency_key == state.idempotency_key)
                if resolved_cid:
                    q_ord = q_ord.filter(Order.customer_id == resolved_cid)
                ord_row = q_ord.first()
                if ord_row:
                    resolved_oid = ord_row.order_id
                    if not resolved_cid:
                        resolved_cid = ord_row.customer_id

            if resolved_cid and resolved_cid in PROTECTED_DEMO_CUSTOMER_IDS:
                raise RuntimeError(f"Safety abort: refusing to clean up protected customer '{resolved_cid}'.")

            target_order = None
            if resolved_oid:
                q_target = db.query(Order).filter(Order.order_id == resolved_oid)
                if resolved_cid:
                    q_target = q_target.filter(Order.customer_id == resolved_cid)
                target_order = q_target.first()

            # Compute exact stock qty to restore ONLY if order row actually exists in DB and not yet restored
            qty_to_restore = 0
            if target_order is not None and not state.stock_restored:
                item_qty_sum = sum(
                    int(item.quantity or 0)
                    for item in db.query(OrderItem)
                    .filter(OrderItem.order_id == resolved_oid, OrderItem.product_id == state.product_id)
                    .all()
                )
                if item_qty_sum > 0:
                    qty_to_restore = item_qty_sum
                elif state.stock_decremented and state.checkout_quantity > 0:
                    qty_to_restore = int(state.checkout_quantity)

            # Strict FK child-to-parent deletion order
            # 1. WhatsAppNotificationLog (references whatsapp_messages.id and logically references order_id/customer_id)
            wa_notif_filters = []
            if resolved_oid:
                wa_notif_filters.append(WhatsAppNotificationLog.order_id == resolved_oid)
            if resolved_cid:
                wa_notif_filters.append(WhatsAppNotificationLog.customer_id == resolved_cid)
            if wa_notif_filters:
                summary["deleted_rows"]["whatsapp_notification_logs"] = (
                    db.query(WhatsAppNotificationLog)
                    .filter(or_(*wa_notif_filters))
                    .delete(synchronize_session=False)
                )

            # 2. WhatsAppMessage (references customers.customer_id)
            if resolved_cid:
                summary["deleted_rows"]["whatsapp_messages"] = (
                    db.query(WhatsAppMessage)
                    .filter(WhatsAppMessage.customer_id == resolved_cid)
                    .delete(synchronize_session=False)
                )

            # 3. Order dependents (payments, returns, refunds, support_tickets, order_items)
            if resolved_oid or resolved_cid:
                pay_filters = []
                if resolved_oid:
                    pay_filters.append(Payment.order_id == resolved_oid)
                if resolved_cid:
                    pay_filters.append(Payment.customer_id == resolved_cid)
                summary["deleted_rows"]["payments"] = (
                    db.query(Payment).filter(or_(*pay_filters)).delete(synchronize_session=False)
                )

                ticket_filters = []
                if resolved_oid:
                    ticket_filters.append(SupportTicket.order_id == resolved_oid)
                if resolved_cid:
                    ticket_filters.append(SupportTicket.customer_id == resolved_cid)
                summary["deleted_rows"]["support_tickets"] = (
                    db.query(SupportTicket).filter(or_(*ticket_filters)).delete(synchronize_session=False)
                )

            if resolved_oid:
                summary["deleted_rows"]["returns"] = (
                    db.query(ReturnRequest).filter(ReturnRequest.order_id == resolved_oid).delete(synchronize_session=False)
                )
                summary["deleted_rows"]["refunds"] = (
                    db.query(Refund).filter(Refund.order_id == resolved_oid).delete(synchronize_session=False)
                )
                summary["deleted_rows"]["order_items"] = (
                    db.query(OrderItem).filter(OrderItem.order_id == resolved_oid).delete(synchronize_session=False)
                )

            # 4. Restore PRD101.stock atomically inside the same transaction as deleting Order
            if target_order is not None and qty_to_restore > 0:
                db.execute(
                    update(Product)
                    .where(Product.product_id == state.product_id)
                    .values(stock=Product.stock + qty_to_restore)
                )
                stock_restored_in_tx = True
                summary["stock_restored_qty"] = qty_to_restore

            # 5. Delete the exact synthetic Order
            if target_order is not None:
                ord_del_query = db.query(Order).filter(Order.order_id == resolved_oid)
                if resolved_cid:
                    ord_del_query = ord_del_query.filter(Order.customer_id == resolved_cid)
                ord_deleted = ord_del_query.delete(synchronize_session=False)
                summary["deleted_rows"]["orders"] = ord_deleted
                summary["order_deleted"] = ord_deleted

            # 6. Remaining Customer dependents (cart_items, addresses, demo_payment_attempts, audit_logs, ai_messages/conversations, product_views)
            if resolved_cid:
                summary["deleted_rows"]["cart_items"] = (
                    db.query(CartItem).filter(CartItem.customer_id == resolved_cid).delete(synchronize_session=False)
                )
                summary["deleted_rows"]["addresses"] = (
                    db.query(Address).filter(Address.customer_id == resolved_cid).delete(synchronize_session=False)
                )
                summary["deleted_rows"]["demo_payment_attempts"] = (
                    db.query(DemoPaymentAttempt)
                    .filter(DemoPaymentAttempt.customer_id == resolved_cid)
                    .delete(synchronize_session=False)
                )
                summary["deleted_rows"]["audit_logs"] = (
                    db.query(AuditLog).filter(AuditLog.customer_id == resolved_cid).delete(synchronize_session=False)
                )

                conv_ids = [
                    row[0]
                    for row in db.query(AIConversation.conversation_id)
                    .filter(
                        or_(
                            AIConversation.customer_id == resolved_cid,
                            AIConversation.owner_key == f"CUST:{resolved_cid}",
                        )
                    )
                    .all()
                ]
                if conv_ids:
                    summary["deleted_rows"]["ai_messages"] = (
                        db.query(AIMessage)
                        .filter(AIMessage.conversation_id.in_(conv_ids))
                        .delete(synchronize_session=False)
                    )
                    summary["deleted_rows"]["ai_conversations"] = (
                        db.query(AIConversation)
                        .filter(AIConversation.conversation_id.in_(conv_ids))
                        .delete(synchronize_session=False)
                    )

                summary["deleted_rows"]["product_views"] = (
                    db.query(ProductView).filter(ProductView.customer_id == resolved_cid).delete(synchronize_session=False)
                )

                # 7. Delete the exact synthetic Customer (guarded by both customer_id and unique email)
                cust_deleted = (
                    db.query(Customer)
                    .filter(Customer.customer_id == resolved_cid, Customer.email == state.customer_email)
                    .delete(synchronize_session=False)
                )
                summary["deleted_rows"]["customers"] = cust_deleted
                summary["customer_deleted"] = cust_deleted

        if stock_restored_in_tx:
            state.stock_restored = True
    finally:
        db.close()

    return summary


def run_verification_steps(
    client,
    session_factory,
    db_engine,
    base_metadata,
    state: VerificationRunState,
    *,
    require_postgres: bool = True,
    post_checkout_hook: Optional[Callable[[VerificationRunState], None]] = None,
) -> VerificationRunState:
    """Execute end-to-end PostgreSQL verification checks while recording synthetic artifacts in `state`."""
    models = _import_models()
    Product = models["Product"]

    if require_postgres:
        print("Verifying isolated PostgreSQL database connection...")
        assert db_engine.dialect.name == "postgresql", f"Expected postgresql dialect, got {db_engine.dialect.name}"
        with db_engine.connect() as conn:
            assert conn.execute(text("SELECT 1")).scalar() == 1

    insp = inspect(db_engine)
    tables = set(insp.get_table_names())
    expected = set(base_metadata.tables.keys())
    assert expected.issubset(tables), f"Missing tables: {expected - tables}"
    print(f"[PASS] Schema initialized cleanly ({len(expected)} tables verified)")

    # Verify rollback safety directly
    db = session_factory()
    try:
        before_stock = int(db.query(Product).filter(Product.product_id == state.product_id).first().stock)
        db.query(Product).filter(Product.product_id == state.product_id).update({"stock": before_stock + 99})
        db.rollback()
        after_stock = int(db.query(Product).filter(Product.product_id == state.product_id).first().stock)
        assert after_stock == before_stock
    finally:
        db.close()
    print("[PASS] Transaction rollback verified cleanly")

    assert client.get("/health").status_code == 200
    print("[PASS] /health returned HTTP 200")

    products = client.get("/products").json()
    assert len(products) >= 100
    search_hits = client.get("/products/search?query=headphones").json()
    assert len(search_hits) >= 1
    print(f"[PASS] Catalog ({len(products)} SKUs) and search ({len(search_hits)} hits) verified")

    reg = client.post(
        "/auth/register",
        json={
            "name": "PG Tester",
            "email": state.customer_email,
            "phone": "9876543210",
            "password": "StrongPassword@123",
        },
    )
    assert reg.status_code == 201, reg.text
    reg_data = reg.json()
    state.customer_id = reg_data["customer"]["customer_id"]
    token = reg_data["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    login_res = client.post(
        "/auth/login",
        json={"identifier": state.customer_email, "password": "StrongPassword@123"},
    )
    assert login_res.status_code == 200
    print(f"[PASS] Registration ({state.customer_id}) & JWT login verified")

    cart_res = client.post(
        "/cart/items",
        json={"product_id": state.product_id, "quantity": state.checkout_quantity},
        headers=headers,
    )
    assert cart_res.status_code in (200, 201)

    chk = client.post(
        "/orders/checkout",
        json={
            "payment_method": "cod",
            "idempotency_key": state.idempotency_key,
            "shipping_address": {
                "full_name": "PG Tester",
                "phone": "9876543210",
                "address_line1": "12 MG Road",
                "city": "Jodhpur",
                "state": "Rajasthan",
                "pincode": "342001",
            },
        },
        headers=headers,
    )
    assert chk.status_code == 201, chk.text
    state.order_id = chk.json()["order_id"]
    state.stock_decremented = True

    if post_checkout_hook is not None:
        post_checkout_hook(state)

    hist = client.get("/orders", headers=headers)
    assert hist.status_code == 200 and any(o["order_id"] == state.order_id for o in hist.json())
    print(f"[PASS] Cart, COD checkout ({state.order_id}), and order history verified")

    rec = client.post("/ai/recommendations", json={"query": "headphones under 5000", "limit": 3})
    assert rec.status_code == 200
    rec_items = rec.json().get("items", [])
    assert len(rec_items) >= 1
    assert all(p["price"] <= 5000 and p["stock"] > 0 for p in rec_items)
    print(f"[PASS] AI recommendations verified ({len(rec_items)} items)")

    adm_pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    adm_login = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": adm_pw})
    assert adm_login.status_code == 200
    adm_hdr = {"Authorization": f"Bearer {adm_login.json()['access_token']}"}
    assert client.get("/admin/dashboard", headers=adm_hdr).status_code == 200
    print("[PASS] Admin dashboard verified")
    print("All isolated PostgreSQL verification checks PASSED.")
    return state


def run_verification_with_cleanup(
    client,
    session_factory,
    db_engine,
    base_metadata,
    *,
    require_postgres: bool = True,
    post_checkout_hook: Optional[Callable[[VerificationRunState], None]] = None,
    cleanup_fn: Optional[Callable[[Any, VerificationRunState], Dict[str, Any]]] = None,
) -> Dict[str, Any]:
    """Run verification inside try/finally so cleanup always executes without hiding primary test failures."""
    state = VerificationRunState.new()
    active_cleanup = cleanup_fn or cleanup_verification_artifacts
    primary_exc: Optional[BaseException] = None
    cleanup_summary: Dict[str, Any] = {}

    try:
        run_verification_steps(
            client=client,
            session_factory=session_factory,
            db_engine=db_engine,
            base_metadata=base_metadata,
            state=state,
            require_postgres=require_postgres,
            post_checkout_hook=post_checkout_hook,
        )
    except BaseException as exc:
        primary_exc = exc
        raise
    finally:
        try:
            cleanup_summary = active_cleanup(session_factory, state)
            print(
                f"[CLEANUP] Synthetic run {state.run_id} cleaned "
                f"(customers_deleted={cleanup_summary.get('customer_deleted', 0)}, "
                f"orders_deleted={cleanup_summary.get('order_deleted', 0)}, "
                f"stock_restored={cleanup_summary.get('stock_restored_qty', 0)})"
            )
        except Exception as cleanup_exc:
            print(f"[CLEANUP ERROR] Cleanup failed for run {state.run_id}: {cleanup_exc}", file=sys.stderr)
            if primary_exc is None:
                raise

    return {"state": state, "cleanup": cleanup_summary}


def main() -> None:
    pg_url = (os.getenv("TEST_POSTGRES_URL") or "").strip()
    if not pg_url or pg_url.startswith("sqlite"):
        print("Set TEST_POSTGRES_URL to an isolated PostgreSQL/Neon test URL before running.")
        sys.exit(2)

    # Configure DATABASE_URL to the isolated test DB before importing app.main
    os.environ["DATABASE_URL"] = pg_url

    from fastapi.testclient import TestClient  # noqa: E402
    from app.core.database import Base, SessionLocal, engine  # noqa: E402
    from app.main import app  # noqa: E402

    client = TestClient(app)
    run_verification_with_cleanup(
        client=client,
        session_factory=SessionLocal,
        db_engine=engine,
        base_metadata=Base.metadata,
        require_postgres=True,
    )


if __name__ == "__main__":
    main()
