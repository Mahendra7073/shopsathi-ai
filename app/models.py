from datetime import datetime, timezone
from sqlalchemy import (
    Column,
    String,
    Integer,
    Float,
    Boolean,
    DateTime,
    ForeignKey,
    Text,
    UniqueConstraint,
    Index,
)
from sqlalchemy.orm import relationship
from app.core.database import Base


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


class Product(Base):
    __tablename__ = "products"

    product_id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    category = Column(String, nullable=False, index=True)
    subcategory = Column(String, nullable=True, index=True)
    brand = Column(String, nullable=True, index=True)
    price = Column(Float, nullable=False, index=True)
    mrp = Column(Float, nullable=True)
    description = Column(Text, nullable=True)
    stock = Column(Integer, default=0)
    returnable = Column(Boolean, default=True)
    rating = Column(Float, default=4.4)
    review_count = Column(Integer, default=0)
    image_url = Column(String, nullable=True)
    specifications = Column(Text, nullable=True)  # JSON key-value specs
    tags = Column(String, nullable=True)
    cost_price = Column(Float, nullable=True)  # Optional unit cost for verified profit reporting
    reorder_level = Column(Integer, default=10)
    sku = Column(String, nullable=True)
    is_featured = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True, nullable=False, index=True)

    orders = relationship("Order", back_populates="product")
    order_items = relationship("OrderItem", back_populates="product")
    cart_items = relationship("CartItem", back_populates="product", cascade="all, delete-orphan")


class Customer(Base):
    __tablename__ = "customers"

    customer_id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, nullable=False, index=True)
    password_hash = Column(String, nullable=True)
    role = Column(String, nullable=False, default="customer")  # "customer" | "admin"
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    orders = relationship("Order", back_populates="customer")
    tickets = relationship("SupportTicket", back_populates="customer")
    addresses = relationship("Address", back_populates="customer", cascade="all, delete-orphan")
    cart_items = relationship("CartItem", back_populates="customer", cascade="all, delete-orphan")
    payments = relationship("Payment", back_populates="customer")


class Address(Base):
    __tablename__ = "addresses"

    address_id = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="CASCADE"), nullable=False, index=True)
    label = Column(String, nullable=False, default="Home")  # Home, Work, Other
    full_name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    address_line1 = Column(String, nullable=False)
    address_line2 = Column(String, nullable=True)
    city = Column(String, nullable=False)
    state = Column(String, nullable=False, default="Rajasthan")
    pincode = Column(String, nullable=False)
    is_default = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime, default=_utcnow_naive)

    customer = relationship("Customer", back_populates="addresses")


class CartItem(Base):
    __tablename__ = "cart_items"
    __table_args__ = (
        UniqueConstraint("customer_id", "product_id", name="uq_cart_customer_product"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="CASCADE"), nullable=False, index=True)
    product_id = Column(String, ForeignKey("products.product_id", ondelete="CASCADE"), nullable=False, index=True)
    quantity = Column(Integer, nullable=False, default=1)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)

    customer = relationship("Customer", back_populates="cart_items")
    product = relationship("Product", back_populates="cart_items")


class Order(Base):
    __tablename__ = "orders"
    __table_args__ = (
        Index("ix_orders_customer_date", "customer_id", "order_date"),
        Index("ix_orders_status", "status"),
        Index("ix_orders_payment", "payment_method", "payment_status"),
        Index("ix_orders_date", "order_date"),
    )

    order_id = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id"), nullable=False, index=True)
    product_id = Column(String, ForeignKey("products.product_id"), nullable=False)
    quantity = Column(Integer, default=1)
    subtotal = Column(Float, nullable=True)
    discount_amount = Column(Float, default=0.0)
    delivery_fee = Column(Float, default=0.0)
    amount = Column(Float, nullable=False)
    status = Column(String, nullable=False)  # Pending, Confirmed, Processing, Packed, Shipped, Out for Delivery, Delivered, Cancelled, Return Requested, Returned
    payment_method = Column(String, nullable=True, default="cod")
    payment_status = Column(String, nullable=True, default="Pending")  # Pending, Authorized, Paid, Failed, Refunded
    payment_reference = Column(String, nullable=True)
    shipping_address = Column(Text, nullable=True)  # JSON snapshot
    tracking_number = Column(String, nullable=True)
    courier_name = Column(String, nullable=True)
    idempotency_key = Column(String, nullable=True, index=True)
    order_date = Column(DateTime, default=_utcnow_naive)
    expected_delivery = Column(String, nullable=True)
    delivered_date = Column(DateTime, nullable=True)
    internal_notes = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)

    customer = relationship("Customer", back_populates="orders")
    product = relationship("Product", back_populates="orders")
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    payment = relationship("Payment", back_populates="order", uselist=False, cascade="all, delete-orphan")
    returns = relationship("ReturnRequest", back_populates="order", uselist=False)
    refund = relationship("Refund", back_populates="order", uselist=False)
    tickets = relationship("SupportTicket", back_populates="order")


class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, autoincrement=True)
    order_id = Column(String, ForeignKey("orders.order_id", ondelete="CASCADE"), nullable=False, index=True)
    product_id = Column(String, ForeignKey("products.product_id"), nullable=False)
    product_name = Column(String, nullable=False)
    unit_price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False)
    line_total = Column(Float, nullable=False)

    order = relationship("Order", back_populates="items")
    product = relationship("Product", back_populates="order_items")


class Payment(Base):
    __tablename__ = "payments"

    payment_id = Column(String, primary_key=True, index=True)
    order_id = Column(String, ForeignKey("orders.order_id", ondelete="CASCADE"), nullable=False, unique=True)
    customer_id = Column(String, ForeignKey("customers.customer_id"), nullable=False, index=True)
    provider = Column(String, nullable=False, default="cod")  # cod only for real orders
    method = Column(String, nullable=False, default="cod")  # cod
    amount = Column(Float, nullable=False)
    currency = Column(String, nullable=False, default="INR")
    status = Column(String, nullable=False, default="Pending")  # Pending, Paid, Refunded, Cancelled
    transaction_ref = Column(String, nullable=True)
    gateway_order_id = Column(String, nullable=True)
    gateway_payment_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)

    order = relationship("Order", back_populates="payment")
    customer = relationship("Customer", back_populates="payments")


class DemoPaymentAttempt(Base):
    """
    Isolated demonstration log for Online Payment DEMO MODE simulations.
    Never linked as a real Payment record and never marks any Order as Paid.
    Stores zero card numbers, CVVs, UPI PINs, or bank credentials.
    """
    __tablename__ = "demo_payment_attempts"

    attempt_id = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="CASCADE"), nullable=False, index=True)
    channel = Column(String, nullable=False, default="demo_upi")  # demo_upi, demo_card, demo_netbanking
    simulated_outcome = Column(String, nullable=False, index=True)  # DEMO_SUCCESS | DEMO_FAILED
    amount = Column(Float, nullable=False)
    currency = Column(String, nullable=False, default="INR")
    disclaimer = Column(String, nullable=False, default="DEMO MODE ONLY — No real money charged; no order marked Paid.")
    created_at = Column(DateTime, default=_utcnow_naive, index=True)


class RevokedToken(Base):
    __tablename__ = "revoked_tokens"

    jti = Column(String, primary_key=True, index=True)
    revoked_at = Column(DateTime, default=_utcnow_naive)
    expires_at = Column(DateTime, nullable=True)


class ReturnRequest(Base):
    __tablename__ = "returns"

    return_id = Column(String, primary_key=True, index=True)
    order_id = Column(String, ForeignKey("orders.order_id"), nullable=False, unique=True)
    reason = Column(Text, nullable=False)
    status = Column(String, nullable=False, default="Requested")  # Requested, Approved, Processing, Completed, Rejected
    admin_notes = Column(Text, nullable=True)
    reviewed_by = Column(String, nullable=True)
    reviewed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    order = relationship("Order", back_populates="returns")


class Refund(Base):
    __tablename__ = "refunds"

    refund_id = Column(String, primary_key=True, index=True)
    order_id = Column(String, ForeignKey("orders.order_id"), nullable=False, unique=True)
    amount = Column(Float, nullable=False)
    status = Column(String, nullable=False)  # Initiated, Processing, Completed, Failed
    initiated_at = Column(DateTime, default=_utcnow_naive)
    expected_date = Column(String, nullable=True)
    admin_notes = Column(Text, nullable=True)
    processed_by = Column(String, nullable=True)
    processed_at = Column(DateTime, nullable=True)

    order = relationship("Order", back_populates="refund")


class SupportTicket(Base):
    __tablename__ = "support_tickets"
    __table_args__ = (
        Index("ix_tickets_cust_status", "customer_id", "status"),
        Index("ix_tickets_category", "category"),
    )

    ticket_id = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id"), nullable=False, index=True)
    order_id = Column(String, ForeignKey("orders.order_id"), nullable=True)
    category = Column(String, nullable=False)  # Payment Issue, Return Dispute, Shipping Delay, Cancellation, General
    priority = Column(String, nullable=False, default="Medium")  # Low, Medium, High, Critical
    description = Column(Text, nullable=False)
    status = Column(String, nullable=False, default="Open", index=True)  # Open, Escalated, In Progress, Resolved
    assigned_to = Column(String, default="AI Agent")
    reason_for_escalation = Column(Text, nullable=True)
    internal_notes = Column(Text, nullable=True)
    escalated_at = Column(DateTime, nullable=True)
    resolved_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    customer = relationship("Customer", back_populates="tickets")
    order = relationship("Order", back_populates="tickets")


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    request_id = Column(String, index=True)
    customer_id = Column(String, nullable=True)
    intent = Column(String, nullable=True)
    function_called = Column(String, nullable=False)
    api_result = Column(Text, nullable=True)
    success = Column(Boolean, default=True)
    escalation = Column(Boolean, default=False)
    response_time_ms = Column(Float, default=0.0)
    timestamp = Column(DateTime, default=_utcnow_naive)


class AIConversation(Base):
    __tablename__ = "ai_conversations"

    conversation_id = Column(String, primary_key=True, index=True)
    owner_key = Column(String, nullable=False, index=True)  # "CUST101" for auth users, "ANON:<session>" for guests
    customer_id = Column(String, nullable=True, index=True)
    title = Column(String, nullable=False, default="New Shopping Chat")
    context_json = Column(Text, nullable=True)  # Stores safe active category/budget/product_ids for follow-ups
    message_count = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, default=_utcnow_naive)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)

    messages = relationship("AIMessage", back_populates="conversation", cascade="all, delete-orphan")


class AIMessage(Base):
    __tablename__ = "ai_messages"

    id = Column(Integer, primary_key=True, autoincrement=True)
    conversation_id = Column(String, ForeignKey("ai_conversations.conversation_id", ondelete="CASCADE"), nullable=False, index=True)
    role = Column(String, nullable=False)  # "user" | "assistant"
    content = Column(Text, nullable=False)
    intent = Column(String, nullable=True)
    language = Column(String, nullable=True, default="en")
    metadata_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    conversation = relationship("AIConversation", back_populates="messages")


class ProductView(Base):
    __tablename__ = "product_views"

    id = Column(Integer, primary_key=True, autoincrement=True)
    product_id = Column(String, ForeignKey("products.product_id", ondelete="CASCADE"), nullable=False, index=True)
    customer_id = Column(String, nullable=True, index=True)
    viewed_at = Column(DateTime, default=_utcnow_naive, index=True)


class WhatsAppPreference(Base):
    """Stores per-phone WhatsApp opt-in status, verified identity link, and pending confirmation challenge."""
    __tablename__ = "whatsapp_preferences"

    phone_number = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="CASCADE"), nullable=True, index=True)
    opted_in = Column(Boolean, nullable=False, default=True)
    verified_identity = Column(Boolean, nullable=False, default=False)
    pending_action_json = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)


class WhatsAppMessage(Base):
    """Stores all inbound and outbound WhatsApp messages, intents, delivery status, retries, and escalations."""
    __tablename__ = "whatsapp_messages"
    __table_args__ = (
        Index("ix_wa_msg_dir_created", "direction", "created_at"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    external_message_id = Column(String, unique=True, nullable=True, index=True)
    direction = Column(String, nullable=False, index=True)  # "inbound" | "outbound"
    phone_number = Column(String, nullable=False, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="SET NULL"), nullable=True, index=True)
    provider = Column(String, nullable=False, default="kipps_ai")
    message_type = Column(String, nullable=False, default="text")  # "text" | "template"
    template_name = Column(String, nullable=True)
    event_type = Column(String, nullable=True)
    body = Column(Text, nullable=False)
    intent = Column(String, nullable=True)
    language = Column(String, nullable=True, default="en")
    delivery_status = Column(String, nullable=False, default="received")  # received | sent | failed | mocked_not_configured | skipped_opt_out
    retry_count = Column(Integer, nullable=False, default=0)
    error_message = Column(Text, nullable=True)
    escalated_ticket_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)
    updated_at = Column(DateTime, default=_utcnow_naive, onupdate=_utcnow_naive)


class WhatsAppNotificationLog(Base):
    """Idempotent audit ledger for state-transition WhatsApp notifications."""
    __tablename__ = "whatsapp_notification_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    idempotency_key = Column(String, unique=True, nullable=False, index=True)
    order_id = Column(String, nullable=True, index=True)
    customer_id = Column(String, nullable=True, index=True)
    phone_number = Column(String, nullable=True)
    event_type = Column(String, nullable=False, index=True)
    template_name = Column(String, nullable=False)
    status = Column(String, nullable=False)  # sent | mocked_not_configured | failed | skipped_no_opt_in
    message_id = Column(Integer, ForeignKey("whatsapp_messages.id", ondelete="SET NULL"), nullable=True)
    detail = Column(Text, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)


# ==========================================================
# Enterprise Admin RBAC, ERP Inventory, Finance, HRMS & Audit
# ==========================================================
class Role(Base):
    __tablename__ = "roles"

    role_id = Column(String, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    slug = Column(String, unique=True, nullable=False, index=True)
    description = Column(Text, nullable=True)
    is_system = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    permissions = relationship("RolePermission", back_populates="role", cascade="all, delete-orphan")
    staff_members = relationship("StaffMember", back_populates="role")


class Permission(Base):
    __tablename__ = "permissions"

    permission_code = Column(String, primary_key=True, index=True)
    module = Column(String, nullable=False, index=True)
    label = Column(String, nullable=False)
    description = Column(Text, nullable=True)


class RolePermission(Base):
    __tablename__ = "role_permissions"
    __table_args__ = (
        UniqueConstraint("role_id", "permission_code", name="uq_role_perm"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    role_id = Column(String, ForeignKey("roles.role_id", ondelete="CASCADE"), nullable=False, index=True)
    permission_code = Column(String, ForeignKey("permissions.permission_code", ondelete="CASCADE"), nullable=False, index=True)

    role = relationship("Role", back_populates="permissions")
    permission = relationship("Permission")


class Department(Base):
    __tablename__ = "departments"

    department_id = Column(String, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    code = Column(String, unique=True, nullable=False)
    head_staff_id = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    staff_members = relationship("StaffMember", back_populates="department")


class StaffMember(Base):
    __tablename__ = "staff_members"

    staff_id = Column(String, primary_key=True, index=True)
    customer_id = Column(String, ForeignKey("customers.customer_id", ondelete="CASCADE"), unique=True, nullable=False, index=True)
    role_id = Column(String, ForeignKey("roles.role_id"), nullable=False, index=True)
    department_id = Column(String, ForeignKey("departments.department_id", ondelete="SET NULL"), nullable=True, index=True)
    employee_code = Column(String, unique=True, nullable=False)
    username = Column(String, unique=True, nullable=True, index=True)
    position = Column(String, nullable=True)
    job_title = Column(String, nullable=False, default="Operations Staff")
    status = Column(String, nullable=False, default="active")  # active | inactive | on_leave
    joined_at = Column(DateTime, default=_utcnow_naive)
    last_active_at = Column(DateTime, nullable=True)
    last_login_at = Column(DateTime, nullable=True)
    notes = Column(Text, nullable=True)

    customer = relationship("Customer")
    role = relationship("Role", back_populates="staff_members")
    department = relationship("Department", back_populates="staff_members")
    permission_overrides = relationship("StaffPermissionOverride", back_populates="staff", cascade="all, delete-orphan")


class StaffPermissionOverride(Base):
    __tablename__ = "staff_permission_overrides"
    __table_args__ = (
        UniqueConstraint("staff_id", "permission_code", name="uq_staff_perm_override"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    staff_id = Column(String, ForeignKey("staff_members.staff_id", ondelete="CASCADE"), nullable=False, index=True)
    permission_code = Column(String, ForeignKey("permissions.permission_code", ondelete="CASCADE"), nullable=False, index=True)
    effect = Column(String, nullable=False, default="allow")  # allow | deny

    staff = relationship("StaffMember", back_populates="permission_overrides")
    permission = relationship("Permission")


class Supplier(Base):
    __tablename__ = "suppliers"

    supplier_id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    contact_person = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    email = Column(String, nullable=True)
    city = Column(String, nullable=True)
    gst_number = Column(String, nullable=True)
    status = Column(String, nullable=False, default="active")
    created_at = Column(DateTime, default=_utcnow_naive)


class PurchaseOrder(Base):
    __tablename__ = "purchase_orders"

    po_id = Column(String, primary_key=True, index=True)
    supplier_id = Column(String, ForeignKey("suppliers.supplier_id"), nullable=False, index=True)
    product_id = Column(String, ForeignKey("products.product_id"), nullable=False, index=True)
    quantity = Column(Integer, nullable=False)
    unit_cost = Column(Float, nullable=False)
    total_cost = Column(Float, nullable=False)
    status = Column(String, nullable=False, default="Ordered")  # Draft | Ordered | Received | Cancelled
    expected_date = Column(String, nullable=True)
    received_at = Column(DateTime, nullable=True)
    created_by = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)

    supplier = relationship("Supplier")
    product = relationship("Product")


class InventoryMovement(Base):
    __tablename__ = "inventory_movements"

    movement_id = Column(String, primary_key=True, index=True)
    product_id = Column(String, ForeignKey("products.product_id", ondelete="CASCADE"), nullable=False, index=True)
    change_qty = Column(Integer, nullable=False)
    previous_stock = Column(Integer, nullable=False)
    new_stock = Column(Integer, nullable=False)
    reason = Column(String, nullable=False)
    reference_id = Column(String, nullable=True)
    note = Column(Text, nullable=True)
    actor_id = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)

    product = relationship("Product")


class ExpenseRecord(Base):
    __tablename__ = "expense_records"

    expense_id = Column(String, primary_key=True, index=True)
    category = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    expense_date = Column(DateTime, default=_utcnow_naive, index=True)
    notes = Column(Text, nullable=True)
    recorded_by = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)


class AttendanceRecord(Base):
    __tablename__ = "attendance_records"
    __table_args__ = (
        UniqueConstraint("staff_id", "work_date", name="uq_staff_work_date"),
    )

    attendance_id = Column(String, primary_key=True, index=True)
    staff_id = Column(String, ForeignKey("staff_members.staff_id", ondelete="CASCADE"), nullable=False, index=True)
    work_date = Column(String, nullable=False, index=True)
    status = Column(String, nullable=False, default="Present")  # Present | Half Day | Remote | Absent | On Leave
    check_in_note = Column(String, nullable=True)
    marked_by = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    staff = relationship("StaffMember")


class LeaveRequest(Base):
    __tablename__ = "leave_requests"

    leave_id = Column(String, primary_key=True, index=True)
    staff_id = Column(String, ForeignKey("staff_members.staff_id", ondelete="CASCADE"), nullable=False, index=True)
    leave_type = Column(String, nullable=False, default="Casual")  # Casual | Sick | Earned | Unpaid
    start_date = Column(String, nullable=False)
    end_date = Column(String, nullable=False)
    days = Column(Integer, nullable=False, default=1)
    reason = Column(Text, nullable=False)
    status = Column(String, nullable=False, default="Pending", index=True)  # Pending | Approved | Rejected
    reviewed_by = Column(String, nullable=True)
    reviewed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive)

    staff = relationship("StaffMember")


class InternalNotification(Base):
    __tablename__ = "internal_notifications"

    notification_id = Column(String, primary_key=True, index=True)
    recipient_customer_id = Column(String, nullable=True, index=True)
    category = Column(String, nullable=False, default="system")
    severity = Column(String, nullable=False, default="info")
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    action_tab = Column(String, nullable=True)
    is_read = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)


class ApprovalRequest(Base):
    __tablename__ = "approval_requests"

    approval_id = Column(String, primary_key=True, index=True)
    request_type = Column(String, nullable=False, index=True)
    target_id = Column(String, nullable=False)
    summary = Column(Text, nullable=False)
    requested_by = Column(String, nullable=False)
    status = Column(String, nullable=False, default="Pending", index=True)  # Pending | Approved | Rejected
    reviewed_by = Column(String, nullable=True)
    decision_note = Column(Text, nullable=True)
    reviewed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)


class SecurityAuditLog(Base):
    __tablename__ = "security_audit_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    actor_customer_id = Column(String, nullable=True, index=True)
    actor_email = Column(String, nullable=True)
    actor_role = Column(String, nullable=True)
    action = Column(String, nullable=False, index=True)
    module = Column(String, nullable=False, index=True)
    target_type = Column(String, nullable=True)
    target_id = Column(String, nullable=True)
    detail = Column(Text, nullable=True)
    ip_address = Column(String, nullable=True)
    created_at = Column(DateTime, default=_utcnow_naive, index=True)
