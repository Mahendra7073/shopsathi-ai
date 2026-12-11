import csv
import io
import json
import os
import uuid
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from fastapi.responses import Response
from pydantic import BaseModel, Field
from sqlalchemy import or_
from sqlalchemy.orm import Session, joinedload

from app.core.database import engine, get_db
from app.core.security import require_admin, require_permission
from app.models import (
    AIConversation,
    AIMessage,
    ApprovalRequest,
    AttendanceRecord,
    AuditLog,
    Customer,
    Department,
    ExpenseRecord,
    InternalNotification,
    InventoryMovement,
    LeaveRequest,
    Order,
    Payment,
    Product,
    PurchaseOrder,
    Refund,
    ReturnRequest,
    SecurityAuditLog,
    StaffMember,
    Supplier,
    SupportTicket,
)
from app.services.enterprise_analytics_service import (
    get_all_charts_data,
    get_executive_kpis,
    sanitize_csv_cell,
)
from app.services.gemini_service import get_ai_config
from app.services.order_service import serialize_order
from app.services.rbac_service import ensure_rbac_seed, log_security_event


def _utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


router = APIRouter(prefix="/admin", tags=["Enterprise Admin Control Center"], dependencies=[Depends(require_admin)])


# --- Schemas ---
class OrderNoteRequest(BaseModel):
    note: str = Field(..., min_length=2, max_length=500)


class InventoryAdjustRequest(BaseModel):
    product_id: str
    change_qty: int
    reason: str = Field("manual_adjustment", max_length=60)
    note: Optional[str] = Field(None, max_length=300)


class SupplierCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    contact_person: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=30)
    email: Optional[str] = Field(None, max_length=150)
    city: Optional[str] = Field(None, max_length=80)
    gst_number: Optional[str] = Field(None, max_length=30)


class SupplierUpdateRequest(BaseModel):
    name: Optional[str] = None
    contact_person: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    city: Optional[str] = None
    gst_number: Optional[str] = None
    status: Optional[str] = None


class PurchaseOrderCreateRequest(BaseModel):
    supplier_id: str
    product_id: str
    quantity: int = Field(..., gt=0, le=10000)
    unit_cost: float = Field(..., gt=0)
    expected_date: Optional[str] = None


class ReturnReviewRequest(BaseModel):
    status: str  # Approved | Processing | Completed | Rejected
    admin_notes: Optional[str] = Field(None, max_length=400)
    restock_product: bool = True


class RefundCreateRequest(BaseModel):
    order_id: str
    amount: Optional[float] = Field(None, gt=0)
    expected_date: Optional[str] = "Within 2-5 business days"
    admin_notes: Optional[str] = Field(None, max_length=300)


class RefundUpdateRequest(BaseModel):
    status: str  # Initiated | Processing | Completed | Failed
    admin_notes: Optional[str] = Field(None, max_length=300)
    expected_date: Optional[str] = None


class SupportTicketUpdateRequest(BaseModel):
    status: Optional[str] = None  # Open | Escalated | In Progress | Resolved
    priority: Optional[str] = None
    assigned_to: Optional[str] = None
    internal_notes: Optional[str] = Field(None, max_length=500)


class ExpenseCreateRequest(BaseModel):
    category: str = Field(..., min_length=2, max_length=60)
    title: str = Field(..., min_length=2, max_length=160)
    amount: float = Field(..., gt=0)
    expense_date: Optional[str] = None
    notes: Optional[str] = Field(None, max_length=300)


class DepartmentCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    code: str = Field(..., min_length=2, max_length=12)
    description: Optional[str] = Field("", max_length=300)


class AttendanceMarkRequest(BaseModel):
    staff_id: str
    work_date: str  # YYYY-MM-DD
    status: str = "Present"  # Present | Half Day | Remote | Absent | On Leave
    check_in_note: Optional[str] = Field(None, max_length=200)


class LeaveCreateRequest(BaseModel):
    staff_id: str
    leave_type: str = "Casual"
    start_date: str
    end_date: str
    days: int = Field(..., ge=1, le=90)
    reason: str = Field(..., min_length=3, max_length=400)


class LeaveReviewRequest(BaseModel):
    status: str  # Approved | Rejected


class ApprovalCreateRequest(BaseModel):
    request_type: str
    target_id: str
    summary: str = Field(..., min_length=3, max_length=400)


class ApprovalDecisionRequest(BaseModel):
    status: str  # Approved | Rejected
    decision_note: Optional[str] = Field(None, max_length=300)


def _csv_response(filename: str, headers: List[str], rows: List[List[object]]) -> Response:
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(headers)
    for row in rows:
        writer.writerow([sanitize_csv_cell(cell) for cell in row])
    return Response(
        content=buf.getvalue(),
        media_type="text/csv; charset=utf-8",
        headers={
            "Content-Disposition": f'attachment; filename="{filename}"',
            "Cache-Control": "no-store",
        },
    )


# ==========================================================
# 1. Executive Overview & 16 Interactive Charts
# ==========================================================
@router.get("/enterprise/overview", summary="Executive KPIs with previous-period delta & telemetry")
def get_enterprise_overview(
    preset: Optional[str] = Query("30d"),
    date_from: Optional[str] = Query(None),
    date_to: Optional[str] = Query(None),
    _actor: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    try:
        return get_executive_kpis(db, preset=preset, date_from=date_from, date_to=date_to)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@router.get("/analytics/charts", summary="Real database-driven chart series across all 16 charts")
def get_analytics_charts(
    preset: Optional[str] = Query("30d"),
    date_from: Optional[str] = Query(None),
    date_to: Optional[str] = Query(None),
    granularity: str = Query("daily"),
    _actor: Customer = Depends(require_permission("analytics.view")),
    db: Session = Depends(get_db),
):
    try:
        return get_all_charts_data(db, preset=preset, date_from=date_from, date_to=date_to, granularity=granularity)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


# ==========================================================
# 2. Orders: Invoice, Internal Notes & CSV Export
# ==========================================================
@router.get("/orders/export.csv", summary="Export filtered orders to CSV")
def export_orders_csv(
    request: Request,
    status_filter: Optional[str] = Query(None, alias="status"),
    current_admin: Customer = Depends(require_permission("reports.export")),
    db: Session = Depends(get_db),
):
    q = db.query(Order).join(Customer, Order.customer_id == Customer.customer_id)
    if status_filter and status_filter.upper() != "ALL":
        q = q.filter(Order.status == status_filter)
    orders = q.order_by(Order.order_date.desc()).all()

    rows = [
        [
            o.order_id,
            o.customer_id,
            o.customer.name if o.customer else "",
            o.status,
            o.payment_method or "cod",
            o.payment_status or "Pending",
            round(float(o.amount or 0.0), 2),
            o.order_date.strftime("%Y-%m-%d %H:%M") if o.order_date else "",
            o.tracking_number or "",
        ]
        for o in orders
    ]
    log_security_event(db, current_admin, "orders_exported_csv", "Reports", "Order", None, {"count": len(rows)}, request.client.host if request.client else None)
    db.commit()
    return _csv_response(
        "shopsathi_orders_report.csv",
        ["Order ID", "Customer ID", "Customer Name", "Status", "Payment Method", "Payment Status", "Amount (INR)", "Order Date", "Tracking"],
        rows,
    )


@router.get("/orders/{order_id}/invoice", summary="Generate printable JSON invoice for an order")
def get_order_invoice(
    order_id: str,
    _actor: Customer = Depends(require_permission("orders.view")),
    db: Session = Depends(get_db),
):
    oid = order_id.strip().upper()
    order = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product), joinedload(Order.customer))
        .filter(Order.order_id == oid)
        .first()
    )
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")

    base = serialize_order(order)
    notes = []
    if order.internal_notes:
        try:
            notes = json.loads(order.internal_notes)
        except Exception:
            notes = [{"text": order.internal_notes}]
    return {
        "invoice_number": f"INV-{order.order_id}",
        "issued_at": order.order_date,
        "seller": {"name": "ShopSathi AI Retail", "city": "Jodhpur, Rajasthan"},
        "customer": {
            "customer_id": order.customer_id,
            "name": order.customer.name if order.customer else order.customer_id,
            "email": order.customer.email if order.customer else "",
            "phone": order.customer.phone if order.customer else "",
        },
        "order": base,
        "internal_notes": notes,
        "payment_disclaimer": (
            "Cash on Delivery (Real COD Order)"
            if (order.payment_method or "cod") == "cod"
            else "Simulated / Non-gateway payment method"
        ),
    }


@router.post("/orders/{order_id}/notes", summary="Append internal admin note to order")
def add_order_internal_note(
    order_id: str,
    payload: OrderNoteRequest,
    current_admin: Customer = Depends(require_permission("orders.edit")),
    db: Session = Depends(get_db),
):
    oid = order_id.strip().upper()
    order = db.query(Order).filter(Order.order_id == oid).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")

    notes = []
    if order.internal_notes:
        try:
            notes = json.loads(order.internal_notes)
        except Exception:
            notes = [{"text": order.internal_notes}]
    notes.append({
        "author": current_admin.name,
        "author_id": current_admin.customer_id,
        "text": payload.note.strip(),
        "created_at": _utcnow_naive().isoformat(),
    })
    order.internal_notes = json.dumps(notes)
    order.updated_at = _utcnow_naive()
    log_security_event(db, current_admin, "order_note_added", "Orders", "Order", oid)
    db.commit()
    return {"success": True, "order_id": oid, "internal_notes": notes}


# ==========================================================
# 3. Inventory, Stock Movements, Suppliers & Purchase Orders
# ==========================================================
@router.get("/inventory/overview", summary="Inventory valuation, reorder alerts & stock movement summary")
def get_inventory_overview(
    _actor: Customer = Depends(require_permission("inventory.view")),
    db: Session = Depends(get_db),
):
    products = db.query(Product).order_by(Product.stock.asc(), Product.product_id.asc()).all()
    active = [p for p in products if p.is_active]
    low_stock = [p for p in active if int(p.stock or 0) <= int(p.reorder_level or 10)]
    total_retail_value = round(sum(float(p.price or 0.0) * int(p.stock or 0) for p in active), 2)
    cost_known = [p for p in active if p.cost_price is not None]
    verified_cost_value = round(sum(float(p.cost_price) * int(p.stock or 0) for p in cost_known), 2) if cost_known else None

    movements = (
        db.query(InventoryMovement)
        .options(joinedload(InventoryMovement.product))
        .order_by(InventoryMovement.created_at.desc())
        .limit(40)
        .all()
    )

    return {
        "total_skus": len(products),
        "active_skus": len(active),
        "total_units": sum(int(p.stock or 0) for p in active),
        "low_stock_count": len(low_stock),
        "out_of_stock_count": sum(1 for p in active if int(p.stock or 0) <= 0),
        "retail_inventory_value": total_retail_value,
        "verified_cost_value": verified_cost_value,
        "cost_sku_coverage": f"{len(cost_known)}/{len(active)}",
        "low_stock_items": [
            {
                "product_id": p.product_id,
                "name": p.name,
                "category": p.category,
                "stock": int(p.stock or 0),
                "reorder_level": int(p.reorder_level or 10),
                "price": float(p.price),
                "cost_price": float(p.cost_price) if p.cost_price is not None else None,
            }
            for p in low_stock[:30]
        ],
        "recent_movements": [
            {
                "movement_id": m.movement_id,
                "product_id": m.product_id,
                "product_name": m.product.name if m.product else m.product_id,
                "change_qty": m.change_qty,
                "previous_stock": m.previous_stock,
                "new_stock": m.new_stock,
                "reason": m.reason,
                "reference_id": m.reference_id,
                "note": m.note,
                "actor_id": m.actor_id,
                "created_at": m.created_at,
            }
            for m in movements
        ],
    }


@router.post("/inventory/adjust", summary="Adjust SKU stock atomically with ledger entry")
def adjust_inventory(
    payload: InventoryAdjustRequest,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    pid = payload.product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {pid} not found.")
    if payload.change_qty == 0:
        raise HTTPException(status_code=400, detail="change_qty must be non-zero.")

    prev = int(product.stock or 0)
    nxt = prev + int(payload.change_qty)
    if nxt < 0:
        raise HTTPException(status_code=400, detail=f"Stock cannot become negative (current {prev}, change {payload.change_qty}).")

    product.stock = nxt
    mov = InventoryMovement(
        movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
        product_id=pid,
        change_qty=int(payload.change_qty),
        previous_stock=prev,
        new_stock=nxt,
        reason=payload.reason.strip(),
        note=payload.note,
        actor_id=current_admin.customer_id,
        created_at=_utcnow_naive(),
    )
    db.add(mov)

    if nxt <= int(product.reorder_level or 10):
        db.add(
            InternalNotification(
                notification_id=f"NOTIF{uuid.uuid4().hex[:8].upper()}",
                category="low_stock",
                severity="warning" if nxt > 0 else "critical",
                title=f"Low Stock Alert: {product.name}",
                message=f"{pid} stock is now {nxt} units (reorder level {int(product.reorder_level or 10)}).",
                action_tab="inventory",
                created_at=_utcnow_naive(),
            )
        )
    log_security_event(db, current_admin, "inventory_adjusted", "Inventory", "Product", pid, {"change_qty": payload.change_qty, "new_stock": nxt})
    db.commit()
    return {"success": True, "product_id": pid, "previous_stock": prev, "new_stock": nxt, "movement_id": mov.movement_id}


@router.get("/suppliers", summary="List suppliers")
def list_suppliers(
    _actor: Customer = Depends(require_permission("inventory.view")),
    db: Session = Depends(get_db),
):
    rows = db.query(Supplier).order_by(Supplier.name.asc()).all()
    return [
        {
            "supplier_id": s.supplier_id,
            "name": s.name,
            "contact_person": s.contact_person,
            "phone": s.phone,
            "email": s.email,
            "city": s.city,
            "gst_number": s.gst_number,
            "status": s.status,
            "created_at": s.created_at,
        }
        for s in rows
    ]


@router.post("/suppliers", status_code=status.HTTP_201_CREATED, summary="Create supplier")
def create_supplier(
    payload: SupplierCreateRequest,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    sid = f"SUP{uuid.uuid4().hex[:6].upper()}"
    sup = Supplier(
        supplier_id=sid,
        name=payload.name.strip(),
        contact_person=payload.contact_person,
        phone=payload.phone,
        email=payload.email,
        city=payload.city,
        gst_number=payload.gst_number,
        status="active",
        created_at=_utcnow_naive(),
    )
    db.add(sup)
    log_security_event(db, current_admin, "supplier_created", "Inventory", "Supplier", sid)
    db.commit()
    db.refresh(sup)
    return {
        "supplier_id": sup.supplier_id,
        "name": sup.name,
        "contact_person": sup.contact_person,
        "phone": sup.phone,
        "email": sup.email,
        "city": sup.city,
        "gst_number": sup.gst_number,
        "status": sup.status,
        "created_at": sup.created_at,
    }


@router.patch("/suppliers/{supplier_id}", summary="Update supplier details")
def update_supplier(
    supplier_id: str,
    payload: SupplierUpdateRequest,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    sid = supplier_id.strip().upper()
    sup = db.query(Supplier).filter(Supplier.supplier_id == sid).first()
    if not sup:
        raise HTTPException(status_code=404, detail=f"Supplier {sid} not found.")

    if payload.name is not None and payload.name.strip():
        sup.name = payload.name.strip()
    if payload.contact_person is not None:
        sup.contact_person = payload.contact_person.strip() or None
    if payload.phone is not None:
        sup.phone = payload.phone.strip() or None
    if payload.email is not None:
        sup.email = payload.email.strip() or None
    if payload.city is not None:
        sup.city = payload.city.strip() or None
    if payload.gst_number is not None:
        sup.gst_number = payload.gst_number.strip() or None
    if payload.status is not None:
        clean_st = payload.status.strip().lower()
        if clean_st not in ("active", "inactive"):
            raise HTTPException(status_code=400, detail="Supplier status must be 'active' or 'inactive'.")
        sup.status = clean_st

    log_security_event(db, current_admin, "supplier_updated", "Inventory", "Supplier", sid)
    db.commit()
    db.refresh(sup)
    return {
        "supplier_id": sup.supplier_id,
        "name": sup.name,
        "contact_person": sup.contact_person,
        "phone": sup.phone,
        "email": sup.email,
        "city": sup.city,
        "gst_number": sup.gst_number,
        "status": sup.status,
        "created_at": sup.created_at,
    }


@router.get("/purchase-orders", summary="List purchase orders")
def list_purchase_orders(
    _actor: Customer = Depends(require_permission("inventory.view")),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(PurchaseOrder)
        .options(joinedload(PurchaseOrder.supplier), joinedload(PurchaseOrder.product))
        .order_by(PurchaseOrder.created_at.desc())
        .all()
    )
    return [
        {
            "po_id": po.po_id,
            "supplier_id": po.supplier_id,
            "supplier_name": po.supplier.name if po.supplier else po.supplier_id,
            "product_id": po.product_id,
            "product_name": po.product.name if po.product else po.product_id,
            "quantity": po.quantity,
            "unit_cost": float(po.unit_cost),
            "total_cost": float(po.total_cost),
            "status": po.status,
            "expected_date": po.expected_date,
            "received_at": po.received_at,
            "created_at": po.created_at,
        }
        for po in rows
    ]


@router.post("/purchase-orders", status_code=status.HTTP_201_CREATED, summary="Create purchase order")
def create_purchase_order(
    payload: PurchaseOrderCreateRequest,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    sup = db.query(Supplier).filter(Supplier.supplier_id == payload.supplier_id.strip().upper()).first()
    if not sup:
        raise HTTPException(status_code=404, detail=f"Supplier {payload.supplier_id} not found.")
    prod = db.query(Product).filter(Product.product_id == payload.product_id.strip().upper()).first()
    if not prod:
        raise HTTPException(status_code=404, detail=f"Product {payload.product_id} not found.")

    po_id = f"PO{uuid.uuid4().hex[:6].upper()}"
    total = round(float(payload.unit_cost) * int(payload.quantity), 2)
    po = PurchaseOrder(
        po_id=po_id,
        supplier_id=sup.supplier_id,
        product_id=prod.product_id,
        quantity=int(payload.quantity),
        unit_cost=round(float(payload.unit_cost), 2),
        total_cost=total,
        status="Ordered",
        expected_date=payload.expected_date,
        created_by=current_admin.customer_id,
        created_at=_utcnow_naive(),
    )
    db.add(po)
    log_security_event(db, current_admin, "purchase_order_created", "Inventory", "PurchaseOrder", po_id, {"total_cost": total})
    db.commit()
    return {"success": True, "po_id": po_id, "status": "Ordered", "total_cost": total}


@router.patch("/purchase-orders/{po_id}/receive", summary="Receive purchase order and restock inventory")
def receive_purchase_order(
    po_id: str,
    current_admin: Customer = Depends(require_permission("inventory.adjust")),
    db: Session = Depends(get_db),
):
    po = db.query(PurchaseOrder).filter(PurchaseOrder.po_id == po_id.strip().upper()).first()
    if not po:
        raise HTTPException(status_code=404, detail=f"Purchase Order {po_id} not found.")
    if po.status == "Received":
        raise HTTPException(status_code=400, detail="Purchase order already marked as Received.")
    if po.status == "Cancelled":
        raise HTTPException(status_code=400, detail="Cancelled purchase orders cannot be received.")

    prod = db.query(Product).filter(Product.product_id == po.product_id).first()
    if not prod:
        raise HTTPException(status_code=404, detail="Linked product missing.")

    prev = int(prod.stock or 0)
    nxt = prev + int(po.quantity)
    prod.stock = nxt
    if prod.cost_price is None:
        prod.cost_price = float(po.unit_cost)

    now = _utcnow_naive()
    po.status = "Received"
    po.received_at = now
    db.add(
        InventoryMovement(
            movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
            product_id=prod.product_id,
            change_qty=int(po.quantity),
            previous_stock=prev,
            new_stock=nxt,
            reason="po_received",
            reference_id=po.po_id,
            note=f"Received PO {po.po_id}",
            actor_id=current_admin.customer_id,
            created_at=now,
        )
    )
    log_security_event(db, current_admin, "purchase_order_received", "Inventory", "PurchaseOrder", po.po_id, {"new_stock": nxt})
    db.commit()
    return {"success": True, "po_id": po.po_id, "status": "Received", "new_stock": nxt}


# ==========================================================
# 4. Customer CRM & Segmentation
# ==========================================================
@router.get("/crm/customers", summary="Customer CRM directory with LTV segments and recent activity")
def get_crm_customers(
    query: Optional[str] = Query(None),
    segment: Optional[str] = Query(None),
    _actor: Customer = Depends(require_permission("customers.view")),
    db: Session = Depends(get_db),
):
    q = db.query(Customer).filter(Customer.customer_id != "CUST105", Customer.role == "customer")
    if query and query.strip():
        kw = f"%{query.strip()}%"
        q = q.filter(
            or_(
                Customer.customer_id.ilike(kw),
                Customer.name.ilike(kw),
                Customer.email.ilike(kw),
                Customer.phone.ilike(kw),
            )
        )
    customers = q.options(joinedload(Customer.orders), joinedload(Customer.tickets)).order_by(Customer.customer_id.asc()).all()
    rows = []
    for c in customers:
        valid_orders = [o for o in (c.orders or []) if o.status not in ("Cancelled", "Returned")]
        ltv = round(sum(float(o.amount or 0.0) for o in valid_orders), 2)
        last_order = max((o.order_date for o in (c.orders or []) if o.order_date), default=None)
        if not c.is_active:
            seg = "Inactive"
        elif ltv >= 5000 or len(valid_orders) >= 4:
            seg = "VIP"
        elif len(valid_orders) >= 2:
            seg = "Repeat"
        elif len(valid_orders) == 1:
            seg = "New Buyer"
        else:
            seg = "Registered Lead"
        if segment and segment.upper() != "ALL" and seg.lower() != segment.strip().lower():
            continue
        rows.append({
            "customer_id": c.customer_id,
            "name": c.name,
            "email": c.email,
            "phone": c.phone,
            "is_active": bool(c.is_active),
            "segment": seg,
            "order_count": len(c.orders or []),
            "valid_order_count": len(valid_orders),
            "lifetime_value": ltv,
            "ticket_count": len(c.tickets or []),
            "last_order_date": last_order,
            "created_at": c.created_at,
        })
    return rows


@router.get("/crm/export.csv", summary="Export customer CRM directory (permission-enforced)")
def export_crm_csv(
    request: Request,
    current_admin: Customer = Depends(require_permission("customers.export")),
    db: Session = Depends(get_db),
):
    customers = db.query(Customer).options(joinedload(Customer.orders)).filter(Customer.customer_id != "CUST105", Customer.role == "customer").all()
    rows = [
        [
            c.customer_id,
            c.name,
            c.email,
            c.phone,
            "Active" if c.is_active else "Disabled",
            len(c.orders or []),
            round(sum(float(o.amount or 0.0) for o in (c.orders or []) if o.status not in ("Cancelled", "Returned")), 2),
        ]
        for c in customers
    ]
    log_security_event(db, current_admin, "crm_exported_csv", "Customers", "Customer", None, {"count": len(rows)}, request.client.host if request.client else None)
    db.commit()
    return _csv_response(
        "shopsathi_customers_crm.csv",
        ["Customer ID", "Name", "Email", "Phone", "Status", "Total Orders", "LTV (INR)"],
        rows,
    )


# ==========================================================
# 5. Returns & Refunds Approval Workflow
# ==========================================================
@router.get("/returns", summary="List return requests for admin review")
def list_admin_returns(
    _actor: Customer = Depends(require_permission("returns.manage")),
    db: Session = Depends(get_db),
):
    rows = db.query(ReturnRequest).options(joinedload(ReturnRequest.order)).order_by(ReturnRequest.created_at.desc()).all()
    return [
        {
            "return_id": r.return_id,
            "order_id": r.order_id,
            "customer_id": r.order.customer_id if r.order else None,
            "order_amount": float(r.order.amount) if r.order else 0.0,
            "reason": r.reason,
            "status": r.status,
            "admin_notes": r.admin_notes,
            "reviewed_by": r.reviewed_by,
            "reviewed_at": r.reviewed_at,
            "created_at": r.created_at,
        }
        for r in rows
    ]


@router.patch("/returns/{return_id}", summary="Approve, reject, or complete return request")
def review_return_request(
    return_id: str,
    payload: ReturnReviewRequest,
    current_admin: Customer = Depends(require_permission("returns.manage")),
    db: Session = Depends(get_db),
):
    ret = db.query(ReturnRequest).filter(ReturnRequest.return_id == return_id.strip().upper()).first()
    if not ret:
        raise HTTPException(status_code=404, detail=f"Return request {return_id} not found.")
    clean_status = payload.status.strip().title()
    if clean_status not in ("Requested", "Approved", "Processing", "Completed", "Rejected"):
        raise HTTPException(status_code=400, detail="Invalid return status.")

    prev_status = ret.status
    ret.status = clean_status
    ret.admin_notes = payload.admin_notes
    ret.reviewed_by = current_admin.customer_id
    ret.reviewed_at = _utcnow_naive()

    order = db.query(Order).filter(Order.order_id == ret.order_id).first()
    if order:
        if clean_status == "Completed":
            order.status = "Returned"
            if payload.restock_product and prev_status != "Completed":
                prod = db.query(Product).filter(Product.product_id == order.product_id).first()
                if prod:
                    prev_s = int(prod.stock or 0)
                    qty = int(order.quantity or 1)
                    prod.stock = prev_s + qty
                    db.add(
                        InventoryMovement(
                            movement_id=f"MOV{uuid.uuid4().hex[:8].upper()}",
                            product_id=prod.product_id,
                            change_qty=qty,
                            previous_stock=prev_s,
                            new_stock=prod.stock,
                            reason="return_restock",
                            reference_id=ret.return_id,
                            note=f"Restocked from completed return {ret.return_id}",
                            actor_id=current_admin.customer_id,
                            created_at=_utcnow_naive(),
                        )
                    )
        elif clean_status == "Approved" and order.status == "Delivered":
            order.status = "Return Requested"

    log_security_event(db, current_admin, "return_reviewed", "Returns", "ReturnRequest", ret.return_id, {"from": prev_status, "to": clean_status})
    db.commit()
    return {"success": True, "return_id": ret.return_id, "status": ret.status}


@router.get("/refunds", summary="List refunds")
def list_admin_refunds(
    _actor: Customer = Depends(require_permission("finance.view")),
    db: Session = Depends(get_db),
):
    rows = db.query(Refund).options(joinedload(Refund.order)).order_by(Refund.initiated_at.desc()).all()
    return [
        {
            "refund_id": rf.refund_id,
            "order_id": rf.order_id,
            "customer_id": rf.order.customer_id if rf.order else None,
            "payment_method": rf.order.payment_method if rf.order else "cod",
            "amount": float(rf.amount),
            "status": rf.status,
            "expected_date": rf.expected_date,
            "admin_notes": rf.admin_notes,
            "processed_by": rf.processed_by,
            "processed_at": rf.processed_at,
            "initiated_at": rf.initiated_at,
        }
        for rf in rows
    ]


@router.post("/refunds", status_code=status.HTTP_201_CREATED, summary="Initiate refund safely (duplicate-protected)")
def create_admin_refund(
    payload: RefundCreateRequest,
    current_admin: Customer = Depends(require_permission("orders.refund")),
    db: Session = Depends(get_db),
):
    oid = payload.order_id.strip().upper()
    order = db.query(Order).filter(Order.order_id == oid).first()
    if not order:
        raise HTTPException(status_code=404, detail=f"Order {oid} not found.")
    existing = db.query(Refund).filter(Refund.order_id == oid).first()
    if existing:
        raise HTTPException(status_code=409, detail=f"Refund {existing.refund_id} already exists for order {oid} (duplicate blocked).")

    amt = float(payload.amount if payload.amount is not None else order.amount)
    if amt > float(order.amount) + 0.01:
        raise HTTPException(status_code=400, detail="Refund amount cannot exceed order amount.")

    ref = Refund(
        refund_id=f"REF{uuid.uuid4().hex[:6].upper()}",
        order_id=oid,
        amount=round(amt, 2),
        status="Initiated",
        initiated_at=_utcnow_naive(),
        expected_date=payload.expected_date,
        admin_notes=payload.admin_notes,
        processed_by=current_admin.customer_id,
    )
    db.add(ref)
    log_security_event(db, current_admin, "refund_created", "Finance", "Refund", ref.refund_id, {"order_id": oid, "amount": amt})
    db.commit()
    return {"success": True, "refund_id": ref.refund_id, "order_id": oid, "amount": ref.amount, "status": ref.status}


@router.patch("/refunds/{refund_id}", summary="Update refund status")
def update_admin_refund(
    refund_id: str,
    payload: RefundUpdateRequest,
    current_admin: Customer = Depends(require_permission("orders.refund")),
    db: Session = Depends(get_db),
):
    ref = db.query(Refund).filter(Refund.refund_id == refund_id.strip().upper()).first()
    if not ref:
        raise HTTPException(status_code=404, detail=f"Refund {refund_id} not found.")
    st = payload.status.strip().title()
    if st not in ("Initiated", "Processing", "Completed", "Failed"):
        raise HTTPException(status_code=400, detail="Invalid refund status.")
    ref.status = st
    if payload.admin_notes is not None:
        ref.admin_notes = payload.admin_notes
    if payload.expected_date is not None:
        ref.expected_date = payload.expected_date
    ref.processed_by = current_admin.customer_id
    if st == "Completed":
        ref.processed_at = _utcnow_naive()
        order = db.query(Order).filter(Order.order_id == ref.order_id).first()
        if order:
            order.payment_status = "Refunded"
        pay = db.query(Payment).filter(Payment.order_id == ref.order_id).first()
        if pay:
            pay.status = "Refunded"
    log_security_event(db, current_admin, "refund_updated", "Finance", "Refund", ref.refund_id, {"status": st})
    db.commit()
    return {"success": True, "refund_id": ref.refund_id, "status": ref.status}


# ==========================================================
# 6. Support Operations & AI Operations
# ==========================================================
@router.get("/support/tickets", summary="List customer support tickets for queue management")
def list_admin_tickets(
    status_filter: Optional[str] = Query(None, alias="status"),
    priority: Optional[str] = Query(None),
    _actor: Customer = Depends(require_permission("support.view")),
    db: Session = Depends(get_db),
):
    q = db.query(SupportTicket).options(joinedload(SupportTicket.customer))
    if status_filter and status_filter.upper() != "ALL":
        q = q.filter(SupportTicket.status == status_filter)
    if priority and priority.upper() != "ALL":
        q = q.filter(SupportTicket.priority == priority)
    tickets = q.order_by(SupportTicket.created_at.desc()).all()
    return [
        {
            "ticket_id": t.ticket_id,
            "customer_id": t.customer_id,
            "customer_name": t.customer.name if t.customer else t.customer_id,
            "order_id": t.order_id,
            "category": t.category,
            "priority": t.priority,
            "description": t.description,
            "status": t.status,
            "assigned_to": t.assigned_to,
            "reason_for_escalation": t.reason_for_escalation,
            "internal_notes": t.internal_notes,
            "escalated_at": t.escalated_at,
            "resolved_at": t.resolved_at,
            "created_at": t.created_at,
        }
        for t in tickets
    ]


@router.patch("/support/tickets/{ticket_id}", summary="Assign or update support ticket")
def update_admin_ticket(
    ticket_id: str,
    payload: SupportTicketUpdateRequest,
    current_admin: Customer = Depends(require_permission("support.manage")),
    db: Session = Depends(get_db),
):
    tkt = db.query(SupportTicket).filter(SupportTicket.ticket_id == ticket_id.strip().upper()).first()
    if not tkt:
        raise HTTPException(status_code=404, detail=f"Ticket {ticket_id} not found.")
    if payload.status is not None:
        st = payload.status.strip()
        if st not in ("Open", "Escalated", "In Progress", "Resolved"):
            raise HTTPException(status_code=400, detail="Invalid ticket status.")
        tkt.status = st
        if st == "Resolved":
            tkt.resolved_at = _utcnow_naive()
    if payload.priority is not None:
        tkt.priority = payload.priority.strip().title()
    if payload.assigned_to is not None:
        tkt.assigned_to = payload.assigned_to.strip() or "Unassigned"
    if payload.internal_notes is not None:
        tkt.internal_notes = payload.internal_notes
    log_security_event(db, current_admin, "ticket_updated", "Support", "SupportTicket", tkt.ticket_id, {"status": tkt.status, "assigned_to": tkt.assigned_to})
    db.commit()
    return {"success": True, "ticket_id": tkt.ticket_id, "status": tkt.status, "assigned_to": tkt.assigned_to}


@router.get("/ai-ops/overview", summary="AI Operations & Conversation Telemetry (Safe/Non-secret)")
def get_ai_ops_overview(
    _actor: Customer = Depends(require_permission("ai_ops.view")),
    db: Session = Depends(get_db),
):
    cfg = get_ai_config()
    conv_count = db.query(AIConversation).count()
    msg_count = db.query(AIMessage).count()
    total_logs = db.query(AuditLog).count()
    escalations = db.query(AuditLog).filter(AuditLog.escalation == True).count()
    recent_convs = db.query(AIConversation).order_by(AIConversation.updated_at.desc()).limit(12).all()
    recent_logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(15).all()
    return {
        "ai_config": {
            "ai_enabled": cfg["ai_enabled"],
            "gemini_configured": cfg["gemini_configured"],
            "model": cfg["model"],
            "sdk": cfg["sdk"],
        },
        "conversations_total": conv_count,
        "messages_total": msg_count,
        "audit_calls_total": total_logs,
        "ai_resolved_calls": max(0, total_logs - escalations),
        "escalated_calls": escalations,
        "recent_conversations": [
            {
                "conversation_id": c.conversation_id,
                "owner_type": "Customer" if c.customer_id else "Guest",
                "title": c.title,
                "message_count": c.message_count,
                "updated_at": c.updated_at,
            }
            for c in recent_convs
        ],
        "recent_executions": [
            {
                "id": l.id,
                "function_called": l.function_called,
                "intent": l.intent,
                "success": l.success,
                "escalation": l.escalation,
                "response_time_ms": l.response_time_ms,
                "timestamp": l.timestamp,
            }
            for l in recent_logs
        ],
    }


# ==========================================================
# 7. Finance & Expenses
# ==========================================================
@router.get("/finance/summary", summary="Finance summary: COD collections, refunds, expenses & verified profit")
def get_finance_summary(
    _actor: Customer = Depends(require_permission("finance.view")),
    db: Session = Depends(get_db),
):
    kpis = get_executive_kpis(db, preset="all")
    expenses = db.query(ExpenseRecord).order_by(ExpenseRecord.expense_date.desc()).limit(50).all()
    total_expenses = kpis["kpis"]["verified_profit"]["expense_total"]
    return {
        "gross_revenue": kpis["kpis"]["gross_revenue"]["value"],
        "net_revenue": kpis["kpis"]["net_revenue"]["value"],
        "cod_collected": kpis["payment_isolation"]["cod_collected_amount"],
        "cod_pending": kpis["payment_isolation"]["cod_pending_amount"],
        "refunds_total": kpis["kpis"]["returns"]["refund_amount"],
        "expenses_total": total_expenses,
        "verified_profit": kpis["kpis"]["verified_profit"],
        "demo_online": {
            "mode": "DEMO_ONLY",
            "excluded_from_revenue": True,
            "attempts_total": kpis["payment_isolation"]["demo_attempts_total"],
            "success_count": kpis["payment_isolation"]["demo_success_count"],
        },
        "recent_expenses": [
            {
                "expense_id": e.expense_id,
                "category": e.category,
                "title": e.title,
                "amount": float(e.amount),
                "expense_date": e.expense_date,
                "notes": e.notes,
                "recorded_by": e.recorded_by,
            }
            for e in expenses
        ],
    }


@router.post("/finance/expenses", status_code=status.HTTP_201_CREATED, summary="Record operational expense")
def create_expense(
    payload: ExpenseCreateRequest,
    current_admin: Customer = Depends(require_permission("finance.manage")),
    db: Session = Depends(get_db),
):
    exp_dt = _utcnow_naive()
    if payload.expense_date:
        try:
            exp_dt = datetime.strptime(payload.expense_date.strip(), "%Y-%m-%d")
        except ValueError:
            raise HTTPException(status_code=400, detail="expense_date must use YYYY-MM-DD.")
    eid = f"EXP{uuid.uuid4().hex[:6].upper()}"
    exp = ExpenseRecord(
        expense_id=eid,
        category=payload.category.strip(),
        title=payload.title.strip(),
        amount=round(float(payload.amount), 2),
        expense_date=exp_dt,
        notes=payload.notes,
        recorded_by=current_admin.customer_id,
        created_at=_utcnow_naive(),
    )
    db.add(exp)
    log_security_event(db, current_admin, "expense_recorded", "Finance", "ExpenseRecord", eid, {"amount": exp.amount})
    db.commit()
    return {"success": True, "expense_id": eid, "amount": exp.amount}


@router.get("/finance/export.csv", summary="Export finance ledger to CSV")
def export_finance_csv(
    request: Request,
    current_admin: Customer = Depends(require_permission("reports.export")),
    db: Session = Depends(get_db),
):
    payments = db.query(Payment).order_by(Payment.created_at.desc()).all()
    rows = [
        [p.payment_id, p.order_id, p.method, p.status, round(float(p.amount or 0.0), 2), p.transaction_ref or "", p.created_at.strftime("%Y-%m-%d") if p.created_at else ""]
        for p in payments
    ]
    log_security_event(db, current_admin, "finance_exported_csv", "Reports", "Payment", None, {"count": len(rows)}, request.client.host if request.client else None)
    db.commit()
    return _csv_response(
        "shopsathi_finance_ledger.csv",
        ["Payment ID", "Order ID", "Method", "Status", "Amount (INR)", "Reference", "Date"],
        rows,
    )


# ==========================================================
# 8. Lightweight HRMS (Departments, Attendance, Leaves)
# ==========================================================
@router.get("/hr/departments", summary="List departments & staff counts")
def list_departments(
    _actor: Customer = Depends(require_permission("hr.view")),
    db: Session = Depends(get_db),
):
    ensure_rbac_seed(db)
    depts = db.query(Department).options(joinedload(Department.staff_members)).order_by(Department.name.asc()).all()
    return [
        {
            "department_id": d.department_id,
            "name": d.name,
            "code": d.code,
            "description": d.description,
            "staff_count": len(d.staff_members or []),
            "created_at": d.created_at,
        }
        for d in depts
    ]


@router.post("/hr/departments", status_code=status.HTTP_201_CREATED, summary="Create department")
def create_department(
    payload: DepartmentCreateRequest,
    current_admin: Customer = Depends(require_permission("hr.manage")),
    db: Session = Depends(get_db),
):
    code = payload.code.strip().upper()
    name = payload.name.strip()
    if db.query(Department).filter((Department.code == code) | (Department.name.ilike(name))).first():
        raise HTTPException(status_code=409, detail="Department name or code already exists.")
    did = f"DEPT_{code}"
    dept = Department(department_id=did, name=name, code=code, description=payload.description, created_at=_utcnow_naive())
    db.add(dept)
    log_security_event(db, current_admin, "department_created", "HRMS", "Department", did)
    db.commit()
    db.refresh(dept)
    return {
        "department_id": dept.department_id,
        "name": dept.name,
        "code": dept.code,
        "description": dept.description,
        "created_at": dept.created_at,
    }


@router.get("/hr/attendance", summary="List staff attendance logs")
def list_attendance(
    work_date: Optional[str] = Query(None),
    _actor: Customer = Depends(require_permission("hr.view")),
    db: Session = Depends(get_db),
):
    q = db.query(AttendanceRecord).options(joinedload(AttendanceRecord.staff).joinedload(StaffMember.customer))
    if work_date:
        q = q.filter(AttendanceRecord.work_date == work_date.strip())
    rows = q.order_by(AttendanceRecord.work_date.desc(), AttendanceRecord.created_at.desc()).limit(100).all()
    return [
        {
            "attendance_id": a.attendance_id,
            "staff_id": a.staff_id,
            "staff_name": a.staff.customer.name if a.staff and a.staff.customer else a.staff_id,
            "employee_code": a.staff.employee_code if a.staff else "",
            "work_date": a.work_date,
            "status": a.status,
            "check_in_note": a.check_in_note,
            "marked_by": a.marked_by,
        }
        for a in rows
    ]


@router.post("/hr/attendance", summary="Mark or update staff attendance for a work date")
def mark_attendance(
    payload: AttendanceMarkRequest,
    current_admin: Customer = Depends(require_permission("hr.manage")),
    db: Session = Depends(get_db),
):
    try:
        datetime.strptime(payload.work_date.strip(), "%Y-%m-%d")
    except ValueError:
        raise HTTPException(status_code=400, detail="work_date must use YYYY-MM-DD.")
    if payload.status not in ("Present", "Half Day", "Remote", "Absent", "On Leave"):
        raise HTTPException(status_code=400, detail="Invalid attendance status.")
    staff = db.query(StaffMember).filter(StaffMember.staff_id == payload.staff_id.strip()).first()
    if not staff:
        raise HTTPException(status_code=404, detail=f"Staff member {payload.staff_id} not found.")

    existing = (
        db.query(AttendanceRecord)
        .filter(AttendanceRecord.staff_id == staff.staff_id, AttendanceRecord.work_date == payload.work_date.strip())
        .first()
    )
    if existing:
        existing.status = payload.status
        existing.check_in_note = payload.check_in_note
        existing.marked_by = current_admin.customer_id
        aid = existing.attendance_id
    else:
        aid = f"ATT{uuid.uuid4().hex[:8].upper()}"
        db.add(
            AttendanceRecord(
                attendance_id=aid,
                staff_id=staff.staff_id,
                work_date=payload.work_date.strip(),
                status=payload.status,
                check_in_note=payload.check_in_note,
                marked_by=current_admin.customer_id,
                created_at=_utcnow_naive(),
            )
        )
    log_security_event(db, current_admin, "attendance_marked", "HRMS", "AttendanceRecord", aid, {"work_date": payload.work_date, "status": payload.status})
    db.commit()
    return {"success": True, "attendance_id": aid, "staff_id": staff.staff_id, "work_date": payload.work_date.strip(), "status": payload.status}


@router.get("/hr/leaves", summary="List staff leave requests")
def list_leaves(
    _actor: Customer = Depends(require_permission("hr.view")),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(LeaveRequest)
        .options(joinedload(LeaveRequest.staff).joinedload(StaffMember.customer))
        .order_by(LeaveRequest.created_at.desc())
        .all()
    )
    return [
        {
            "leave_id": l.leave_id,
            "staff_id": l.staff_id,
            "staff_name": l.staff.customer.name if l.staff and l.staff.customer else l.staff_id,
            "leave_type": l.leave_type,
            "start_date": l.start_date,
            "end_date": l.end_date,
            "days": l.days,
            "reason": l.reason,
            "status": l.status,
            "reviewed_by": l.reviewed_by,
            "reviewed_at": l.reviewed_at,
            "created_at": l.created_at,
        }
        for l in rows
    ]


@router.post("/hr/leaves", status_code=status.HTTP_201_CREATED, summary="Create staff leave request")
def create_leave_request(
    payload: LeaveCreateRequest,
    current_admin: Customer = Depends(require_permission("hr.view")),
    db: Session = Depends(get_db),
):
    staff = db.query(StaffMember).filter(StaffMember.staff_id == payload.staff_id.strip()).first()
    if not staff:
        raise HTTPException(status_code=404, detail=f"Staff member {payload.staff_id} not found.")
    lid = f"LVE{uuid.uuid4().hex[:6].upper()}"
    lr = LeaveRequest(
        leave_id=lid,
        staff_id=staff.staff_id,
        leave_type=payload.leave_type.strip(),
        start_date=payload.start_date.strip(),
        end_date=payload.end_date.strip(),
        days=payload.days,
        reason=payload.reason.strip(),
        status="Pending",
        created_at=_utcnow_naive(),
    )
    db.add(lr)
    db.add(
        ApprovalRequest(
            approval_id=f"APR{uuid.uuid4().hex[:6].upper()}",
            request_type="leave_request",
            target_id=lid,
            summary=f"{payload.leave_type} leave ({payload.days}d) for {staff.staff_id}",
            requested_by=current_admin.customer_id,
            status="Pending",
            created_at=_utcnow_naive(),
        )
    )
    db.commit()
    return {"success": True, "leave_id": lid, "status": "Pending"}


@router.patch("/hr/leaves/{leave_id}", summary="Approve or reject leave request")
def review_leave(
    leave_id: str,
    payload: LeaveReviewRequest,
    current_admin: Customer = Depends(require_permission("hr.manage")),
    db: Session = Depends(get_db),
):
    lr = db.query(LeaveRequest).filter(LeaveRequest.leave_id == leave_id.strip().upper()).first()
    if not lr:
        raise HTTPException(status_code=404, detail=f"Leave request {leave_id} not found.")
    st = payload.status.strip().title()
    if st not in ("Approved", "Rejected"):
        raise HTTPException(status_code=400, detail="Status must be 'Approved' or 'Rejected'.")
    lr.status = st
    lr.reviewed_by = current_admin.customer_id
    lr.reviewed_at = _utcnow_naive()
    log_security_event(db, current_admin, "leave_reviewed", "HRMS", "LeaveRequest", lr.leave_id, {"status": st})
    db.commit()
    return {"success": True, "leave_id": lr.leave_id, "status": lr.status}


# ==========================================================
# 9. Notifications & Approvals
# ==========================================================
@router.get("/notifications", summary="List internal admin alerts & unread count")
def list_notifications(
    _actor: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    rows = db.query(InternalNotification).order_by(InternalNotification.created_at.desc()).limit(30).all()
    unread_count = db.query(InternalNotification).filter(InternalNotification.is_read == False).count()
    return {
        "unread_count": unread_count,
        "items": [
            {
                "notification_id": n.notification_id,
                "category": n.category,
                "severity": n.severity,
                "title": n.title,
                "message": n.message,
                "action_tab": n.action_tab,
                "is_read": bool(n.is_read),
                "created_at": n.created_at,
            }
            for n in rows
        ],
    }


@router.patch("/notifications/{notification_id}/read", summary="Mark notification read")
def mark_notification_read(
    notification_id: str,
    _actor: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    notif = db.query(InternalNotification).filter(InternalNotification.notification_id == notification_id).first()
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found.")
    notif.is_read = True
    db.commit()
    return {"success": True}


@router.post("/notifications/read-all", summary="Mark all notifications read")
def mark_all_notifications_read(
    _actor: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    db.query(InternalNotification).filter(InternalNotification.is_read == False).update({"is_read": True})
    db.commit()
    return {"success": True}


@router.get("/approvals", summary="List operational approval requests")
def list_approvals(
    _actor: Customer = Depends(require_permission("notifications.manage")),
    db: Session = Depends(get_db),
):
    rows = db.query(ApprovalRequest).order_by(ApprovalRequest.created_at.desc()).limit(50).all()
    return rows


@router.post("/approvals", status_code=status.HTTP_201_CREATED, summary="Submit approval request")
def create_approval(
    payload: ApprovalCreateRequest,
    current_admin: Customer = Depends(require_permission("dashboard.view")),
    db: Session = Depends(get_db),
):
    aid = f"APR{uuid.uuid4().hex[:6].upper()}"
    row = ApprovalRequest(
        approval_id=aid,
        request_type=payload.request_type.strip(),
        target_id=payload.target_id.strip(),
        summary=payload.summary.strip(),
        requested_by=current_admin.customer_id,
        status="Pending",
        created_at=_utcnow_naive(),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {
        "approval_id": row.approval_id,
        "request_type": row.request_type,
        "target_id": row.target_id,
        "summary": row.summary,
        "requested_by": row.requested_by,
        "status": row.status,
        "created_at": row.created_at,
    }


@router.patch("/approvals/{approval_id}", summary="Approve or reject request")
def decide_approval(
    approval_id: str,
    payload: ApprovalDecisionRequest,
    current_admin: Customer = Depends(require_permission("notifications.manage")),
    db: Session = Depends(get_db),
):
    row = db.query(ApprovalRequest).filter(ApprovalRequest.approval_id == approval_id.strip().upper()).first()
    if not row:
        raise HTTPException(status_code=404, detail="Approval request not found.")
    st = payload.status.strip().title()
    if st not in ("Approved", "Rejected"):
        raise HTTPException(status_code=400, detail="Status must be Approved or Rejected.")
    row.status = st
    row.decision_note = payload.decision_note
    row.reviewed_by = current_admin.customer_id
    row.reviewed_at = _utcnow_naive()
    log_security_event(db, current_admin, "approval_decided", "Approvals", "ApprovalRequest", row.approval_id, {"status": st})
    db.commit()
    db.refresh(row)
    return {
        "approval_id": row.approval_id,
        "status": row.status,
        "reviewed_by": row.reviewed_by,
        "decision_note": row.decision_note,
        "reviewed_at": row.reviewed_at,
    }


# ==========================================================
# 10. Centralized Security Audit Logs & Platform Settings
# ==========================================================
@router.get("/security/audit-logs", summary="View centralized security audit logs & AI execution trail")
def get_security_audit_logs(
    module: Optional[str] = Query(None),
    limit: int = Query(60, ge=1, le=200),
    _actor: Customer = Depends(require_permission("audit_logs.view")),
    db: Session = Depends(get_db),
):
    q = db.query(SecurityAuditLog)
    if module and module.upper() != "ALL":
        q = q.filter(SecurityAuditLog.module == module.strip())
    sec_rows = q.order_by(SecurityAuditLog.created_at.desc()).limit(limit).all()
    api_rows = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).limit(25).all()
    return {
        "security_events": [
            {
                "id": r.id,
                "actor_customer_id": r.actor_customer_id,
                "actor_email": r.actor_email,
                "actor_role": r.actor_role,
                "action": r.action,
                "module": r.module,
                "target_type": r.target_type,
                "target_id": r.target_id,
                "detail": r.detail,
                "created_at": r.created_at,
            }
            for r in sec_rows
        ],
        "api_audit_events": [
            {
                "id": a.id,
                "request_id": a.request_id,
                "function_called": a.function_called,
                "intent": a.intent,
                "success": a.success,
                "escalation": a.escalation,
                "response_time_ms": a.response_time_ms,
                "timestamp": a.timestamp,
            }
            for a in api_rows
        ],
    }


@router.get("/settings/overview", summary="Safe non-secret runtime security & integration posture")
def get_settings_overview(
    _actor: Customer = Depends(require_permission("settings.manage")),
):
    cfg = get_ai_config()
    env_mode = (os.getenv("ENVIRONMENT", "development") or "development").strip().lower()
    return {
        "environment": env_mode,
        "database_dialect": engine.dialect.name,
        "legacy_header_auth_allowed": env_mode != "production",
        "legacy_console_enabled": env_mode != "production",
        "ai_enabled": cfg["ai_enabled"],
        "gemini_configured": cfg["gemini_configured"],
        "gemini_model": cfg["model"],
        "kipps_whatsapp_enabled": os.getenv("KIPPS_WHATSAPP_ENABLED", "false").strip().lower() == "true",
        "payment_policy": "COD real only + Online Payment DEMO_ONLY",
    }
