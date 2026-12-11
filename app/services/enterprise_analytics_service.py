from collections import defaultdict
from datetime import datetime, timedelta, timezone
from typing import Dict, Optional, Tuple
from sqlalchemy.orm import Session, joinedload

from app.models import (
    AuditLog,
    CartItem,
    Customer,
    DemoPaymentAttempt,
    Department,
    ExpenseRecord,
    Order,
    Product,
    ProductView,
    Refund,
    ReturnRequest,
    StaffMember,
    SupportTicket,
)


def utcnow_naive() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def sanitize_csv_cell(value: object) -> str:
    """Prevent CSV formula injection in spreadsheet tools."""
    text = "" if value is None else str(value)
    if text and text[0] in ("=", "+", "-", "@", "\t", "\r"):
        return f"'{text}"
    return text


def parse_date_window(
    preset: Optional[str] = "30d",
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
) -> Tuple[Optional[datetime], Optional[datetime], Optional[datetime], Optional[datetime], str]:
    """
    Returns (start_dt, end_dt, prev_start_dt, prev_end_dt, label) for current & previous periods.
    """
    now = utcnow_naive()
    if date_from and date_to:
        start_dt = datetime.strptime(date_from.strip(), "%Y-%m-%d")
        end_dt = datetime.strptime(date_to.strip(), "%Y-%m-%d").replace(hour=23, minute=59, second=59)
        if end_dt < start_dt:
            raise ValueError("date_to must be greater than or equal to date_from.")
        span = end_dt - start_dt + timedelta(seconds=1)
        prev_end = start_dt - timedelta(seconds=1)
        prev_start = prev_end - span + timedelta(seconds=1)
        return start_dt, end_dt, prev_start, prev_end, f"{date_from} to {date_to}"

    clean_preset = (preset or "30d").strip().lower()
    if clean_preset == "all":
        return None, None, None, None, "All Time"

    days_map = {
        "today": 1,
        "1d": 1,
        "7d": 7,
        "30d": 30,
        "90d": 90,
        "365d": 365,
    }
    days = days_map.get(clean_preset, 30)
    if clean_preset == "today":
        start_dt = now.replace(hour=0, minute=0, second=0, microsecond=0)
        end_dt = now
        prev_start = start_dt - timedelta(days=1)
        prev_end = start_dt - timedelta(seconds=1)
        return start_dt, end_dt, prev_start, prev_end, "Today"

    start_dt = (now - timedelta(days=days - 1)).replace(hour=0, minute=0, second=0, microsecond=0)
    end_dt = now
    prev_end = start_dt - timedelta(seconds=1)
    prev_start = (prev_end - timedelta(days=days - 1)).replace(hour=0, minute=0, second=0, microsecond=0)
    return start_dt, end_dt, prev_start, prev_end, f"Last {days} Days"


def _pct_delta(current: float, previous: Optional[float]) -> Optional[float]:
    if previous is None:
        return None
    if previous == 0:
        return 100.0 if current > 0 else 0.0
    return round(((current - previous) / previous) * 100.0, 1)


def _in_window(dt: Optional[datetime], start_dt: Optional[datetime], end_dt: Optional[datetime]) -> bool:
    if start_dt is None and end_dt is None:
        return True
    if dt is None:
        return False
    if start_dt and dt < start_dt:
        return False
    if end_dt and dt > end_dt:
        return False
    return True


def _order_items_cost_and_qty(order: Order, product_map: Dict[str, Product]) -> Tuple[float, int, int, int]:
    """
    Returns (known_cogs, total_units, covered_units, uncovered_units) for a single order.
    Never invents product unit costs when Product.cost_price is None.
    """
    items = order.items or []
    known_cogs = 0.0
    total_units = 0
    covered_units = 0
    uncovered_units = 0

    if items:
        for item in items:
            qty = int(item.quantity or 0)
            total_units += qty
            prod = product_map.get(item.product_id)
            if prod and prod.cost_price is not None:
                known_cogs += float(prod.cost_price) * qty
                covered_units += qty
            else:
                uncovered_units += qty
    else:
        qty = int(order.quantity or 0)
        total_units += qty
        prod = product_map.get(order.product_id)
        if prod and prod.cost_price is not None:
            known_cogs += float(prod.cost_price) * qty
            covered_units += qty
        else:
            uncovered_units += qty

    return known_cogs, total_units, covered_units, uncovered_units


def get_executive_kpis(
    db: Session,
    preset: Optional[str] = "30d",
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
) -> Dict[str, object]:
    start_dt, end_dt, prev_start, prev_end, window_label = parse_date_window(preset, date_from, date_to)

    all_orders = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product))
        .all()
    )
    all_products = db.query(Product).all()
    product_map = {p.product_id: p for p in all_products}
    all_customers = db.query(Customer).filter(Customer.customer_id != "CUST105").all()
    all_refunds = db.query(Refund).all()
    all_returns = db.query(ReturnRequest).all()
    all_tickets = db.query(SupportTicket).all()
    all_expenses = db.query(ExpenseRecord).all()
    all_views = db.query(ProductView).all()
    active_cart_customers = {row.customer_id for row in db.query(CartItem).all()}

    def _summarize_period(p_start: Optional[datetime], p_end: Optional[datetime]) -> Dict[str, object]:
        p_orders = [o for o in all_orders if _in_window(o.order_date, p_start, p_end)]
        active_orders = [o for o in p_orders if o.status not in ("Cancelled", "Returned")]
        gross_rev = round(sum(float(o.amount or 0.0) for o in active_orders), 2)
        cod_collected = round(
            sum(
                float(o.amount or 0.0)
                for o in active_orders
                if (o.payment_method or "cod") == "cod" and o.payment_status == "Paid"
            ),
            2,
        )
        cod_pending = round(
            sum(
                float(o.amount or 0.0)
                for o in active_orders
                if (o.payment_method or "cod") == "cod" and o.payment_status != "Paid"
            ),
            2,
        )
        p_refunds = [r for r in all_refunds if _in_window(r.initiated_at, p_start, p_end)]
        refund_amt = round(sum(float(r.amount or 0.0) for r in p_refunds if r.status != "Failed"), 2)
        net_rev = round(max(0.0, gross_rev - refund_amt), 2)
        aov = round(gross_rev / len(active_orders), 2) if active_orders else 0.0

        p_returns = [r for r in all_returns if _in_window(r.created_at, p_start, p_end)]
        p_tickets = [t for t in all_tickets if _in_window(t.created_at, p_start, p_end)]
        p_custs = [c for c in all_customers if _in_window(c.created_at, p_start, p_end)]
        p_expenses = [e for e in all_expenses if _in_window(e.expense_date, p_start, p_end)]
        expense_total = round(sum(float(e.amount or 0.0) for e in p_expenses), 2)

        total_cogs = 0.0
        total_units = 0
        covered_units = 0
        for o in active_orders:
            c_val, u_cnt, cov_cnt, _ = _order_items_cost_and_qty(o, product_map)
            total_cogs += c_val
            total_units += u_cnt
            covered_units += cov_cnt

        cost_coverage = round((covered_units / total_units) * 100.0, 1) if total_units else 0.0
        verified_profit = (
            round(net_rev - total_cogs - expense_total, 2)
            if total_units > 0 and covered_units == total_units
            else None
        )

        return {
            "gross_revenue": gross_rev,
            "net_revenue": net_rev,
            "orders_count": len(p_orders),
            "active_orders_count": len(active_orders),
            "aov": aov,
            "cod_collected": cod_collected,
            "cod_pending": cod_pending,
            "refund_amount": refund_amt,
            "returns_count": len(p_returns),
            "tickets_count": len(p_tickets),
            "new_customers": len(p_custs),
            "expense_total": expense_total,
            "verified_cogs": round(total_cogs, 2) if covered_units > 0 else None,
            "cost_coverage_pct": cost_coverage,
            "verified_profit": verified_profit,
        }

    curr = _summarize_period(start_dt, end_dt)
    prev = _summarize_period(prev_start, prev_end) if prev_start and prev_end else None

    views_in_window = len([v for v in all_views if _in_window(v.viewed_at, start_dt, end_dt)])
    active_orders_in_window = curr["active_orders_count"]
    conversion_rate = (
        round((active_orders_in_window / views_in_window) * 100.0, 2)
        if views_in_window > 0
        else None
    )

    low_stock_items = [p for p in all_products if p.is_active and int(p.stock or 0) <= int(p.reorder_level or 10)]
    out_of_stock_items = [p for p in all_products if p.is_active and int(p.stock or 0) <= 0]
    total_audit = db.query(AuditLog).count()
    escalated_audit = db.query(AuditLog).filter(AuditLog.escalation == True).count()
    ai_resolution_rate = round(((total_audit - escalated_audit) / total_audit) * 100.0, 1) if total_audit > 0 else None

    demo_attempts = db.query(DemoPaymentAttempt).count()
    demo_success = db.query(DemoPaymentAttempt).filter(DemoPaymentAttempt.simulated_outcome == "DEMO_SUCCESS").count()
    open_tickets = sum(1 for t in all_tickets if t.status in ("Open", "Escalated", "In Progress"))

    return {
        "window_label": window_label,
        "date_from": start_dt.strftime("%Y-%m-%d") if start_dt else None,
        "date_to": end_dt.strftime("%Y-%m-%d") if end_dt else None,
        "kpis": {
            "gross_revenue": {
                "value": curr["gross_revenue"],
                "previous": prev["gross_revenue"] if prev else None,
                "delta_pct": _pct_delta(curr["gross_revenue"], prev["gross_revenue"] if prev else None),
                "unit": "INR",
            },
            "net_revenue": {
                "value": curr["net_revenue"],
                "previous": prev["net_revenue"] if prev else None,
                "delta_pct": _pct_delta(curr["net_revenue"], prev["net_revenue"] if prev else None),
                "unit": "INR",
            },
            "orders": {
                "value": curr["orders_count"],
                "previous": prev["orders_count"] if prev else None,
                "delta_pct": _pct_delta(curr["orders_count"], prev["orders_count"] if prev else None),
            },
            "aov": {
                "value": curr["aov"],
                "previous": prev["aov"] if prev else None,
                "delta_pct": _pct_delta(curr["aov"], prev["aov"] if prev else None),
                "unit": "INR",
            },
            "new_customers": {
                "value": curr["new_customers"],
                "previous": prev["new_customers"] if prev else None,
                "delta_pct": _pct_delta(curr["new_customers"], prev["new_customers"] if prev else None),
                "total_customers": len(all_customers),
            },
            "returns": {
                "value": curr["returns_count"],
                "previous": prev["returns_count"] if prev else None,
                "delta_pct": _pct_delta(curr["returns_count"], prev["returns_count"] if prev else None),
                "refund_amount": curr["refund_amount"],
            },
            "cod_collected": {
                "value": curr["cod_collected"],
                "pending_amount": curr["cod_pending"],
                "unit": "INR",
            },
            "verified_profit": {
                "value": curr["verified_profit"],
                "available": curr["verified_profit"] is not None,
                "cost_coverage_pct": curr["cost_coverage_pct"],
                "expense_total": curr["expense_total"],
                "note": (
                    "Full cost coverage verified"
                    if curr["verified_profit"] is not None
                    else f"Cost price configured on {curr['cost_coverage_pct']}% of sold units (assign product cost_price for verified profit)"
                ),
            },
            "conversion_rate": {
                "value": conversion_rate,
                "available": conversion_rate is not None,
                "product_views": views_in_window,
                "active_cart_customers": len(active_cart_customers),
                "orders_converted": active_orders_in_window,
                "note": "Orders / recorded product views" if conversion_rate is not None else "No product view telemetry recorded in window (N/A)",
            },
            "ai_resolution_rate": {
                "value": ai_resolution_rate,
                "available": ai_resolution_rate is not None,
                "total_requests": total_audit,
                "open_tickets": open_tickets,
            },
        },
        "inventory_health": {
            "total_skus": len(all_products),
            "active_skus": sum(1 for p in all_products if p.is_active),
            "low_stock_count": len(low_stock_items),
            "out_of_stock_count": len(out_of_stock_items),
            "total_stock_units": sum(int(p.stock or 0) for p in all_products if p.is_active),
        },
        "payment_isolation": {
            "cod_collected_amount": curr["cod_collected"],
            "cod_pending_amount": curr["cod_pending"],
            "demo_attempts_total": demo_attempts,
            "demo_success_count": demo_success,
            "demo_mode_label": "DEMO_ONLY (Excluded from Revenue)",
        },
    }


def _bucket_key(dt: datetime, granularity: str) -> str:
    g = (granularity or "daily").strip().lower()
    if g == "yearly":
        return dt.strftime("%Y")
    if g == "monthly":
        return dt.strftime("%Y-%m")
    if g == "weekly":
        iso = dt.isocalendar()
        return f"{iso.year}-W{iso.week:02d}"
    return dt.strftime("%Y-%m-%d")


def get_all_charts_data(
    db: Session,
    preset: Optional[str] = "30d",
    date_from: Optional[str] = None,
    date_to: Optional[str] = None,
    granularity: str = "daily",
) -> Dict[str, object]:
    start_dt, end_dt, _, _, window_label = parse_date_window(preset, date_from, date_to)
    all_orders = (
        db.query(Order)
        .options(joinedload(Order.items), joinedload(Order.product))
        .all()
    )
    orders = [o for o in all_orders if _in_window(o.order_date, start_dt, end_dt)]
    all_products = db.query(Product).all()
    product_map = {p.product_id: p for p in all_products}
    all_expenses = [e for e in db.query(ExpenseRecord).all() if _in_window(e.expense_date, start_dt, end_dt)]
    all_returns = [r for r in db.query(ReturnRequest).all() if _in_window(r.created_at, start_dt, end_dt)]
    all_tickets = [t for t in db.query(SupportTicket).all() if _in_window(t.created_at, start_dt, end_dt)]
    all_audit = [a for a in db.query(AuditLog).all() if _in_window(a.timestamp, start_dt, end_dt)]
    demo_rows = [d for d in db.query(DemoPaymentAttempt).all() if _in_window(d.created_at, start_dt, end_dt)]

    # 1. Sales Trend & 2. Revenue vs Expense/Cost
    bucket_rev: Dict[str, float] = defaultdict(float)
    bucket_orders: Dict[str, int] = defaultdict(int)
    bucket_cost: Dict[str, float] = defaultdict(float)
    for o in orders:
        if not o.order_date:
            continue
        k = _bucket_key(o.order_date, granularity)
        bucket_orders[k] += 1
        if o.status not in ("Cancelled", "Returned"):
            bucket_rev[k] += float(o.amount or 0.0)
            cogs, _, _, _ = _order_items_cost_and_qty(o, product_map)
            bucket_cost[k] += cogs
    for e in all_expenses:
        if e.expense_date:
            k = _bucket_key(e.expense_date, granularity)
            bucket_cost[k] += float(e.amount or 0.0)

    timeline_keys = sorted(set(bucket_orders.keys()) | set(bucket_cost.keys()))
    sales_trend = [
        {
            "period": k,
            "revenue": round(bucket_rev[k], 2),
            "orders": bucket_orders[k],
            "cost_and_expense": round(bucket_cost[k], 2),
        }
        for k in timeline_keys
    ]

    # 3. Category Sales
    cat_rev: Dict[str, float] = defaultdict(float)
    cat_units: Dict[str, int] = defaultdict(int)
    prod_rev: Dict[str, float] = defaultdict(float)
    prod_units: Dict[str, int] = defaultdict(int)

    for o in orders:
        if o.status in ("Cancelled", "Returned"):
            continue
        items = o.items or []
        if items:
            for item in items:
                prod = product_map.get(item.product_id)
                cat = prod.category if prod else "Other"
                cat_rev[cat] += float(item.line_total or 0.0)
                cat_units[cat] += int(item.quantity or 0)
                prod_rev[item.product_id] += float(item.line_total or 0.0)
                prod_units[item.product_id] += int(item.quantity or 0)
        else:
            prod = product_map.get(o.product_id)
            cat = prod.category if prod else "Other"
            cat_rev[cat] += float(o.amount or 0.0)
            cat_units[cat] += int(o.quantity or 1)
            prod_rev[o.product_id] += float(o.amount or 0.0)
            prod_units[o.product_id] += int(o.quantity or 1)

    category_sales = sorted(
        [{"category": c, "revenue": round(r, 2), "units": cat_units[c]} for c, r in cat_rev.items()],
        key=lambda x: x["revenue"],
        reverse=True,
    )

    # 4 & 5. Top Selling & Least Performing Active Products
    product_perf = []
    for p in all_products:
        if not p.is_active:
            continue
        product_perf.append({
            "product_id": p.product_id,
            "name": p.name,
            "category": p.category,
            "units_sold": prod_units.get(p.product_id, 0),
            "revenue": round(prod_rev.get(p.product_id, 0.0), 2),
            "stock": int(p.stock or 0),
        })
    top_products = sorted(product_perf, key=lambda x: (x["revenue"], x["units_sold"]), reverse=True)[:8]
    least_products = sorted(product_perf, key=lambda x: (x["units_sold"], x["revenue"], x["product_id"]))[:8]

    # 6. COD vs Online Demo Attempts
    cod_paid = sum(float(o.amount or 0.0) for o in orders if o.status not in ("Cancelled", "Returned") and o.payment_status == "Paid")
    cod_pending = sum(float(o.amount or 0.0) for o in orders if o.status not in ("Cancelled", "Returned") and o.payment_status != "Paid")
    demo_ok = sum(1 for d in demo_rows if d.simulated_outcome == "DEMO_SUCCESS")
    demo_fail = sum(1 for d in demo_rows if d.simulated_outcome == "DEMO_FAILED")
    payment_mix = [
        {"label": "COD Collected (Real)", "count": sum(1 for o in orders if o.payment_status == "Paid"), "amount": round(cod_paid, 2), "is_real": True},
        {"label": "COD Pending (Real)", "count": sum(1 for o in orders if o.status not in ("Cancelled", "Returned") and o.payment_status != "Paid"), "amount": round(cod_pending, 2), "is_real": True},
        {"label": "Online Demo Success (DEMO)", "count": demo_ok, "amount": 0.0, "is_real": False},
        {"label": "Online Demo Failed (DEMO)", "count": demo_fail, "amount": 0.0, "is_real": False},
    ]

    # 7. Order Status Distribution
    status_counts: Dict[str, int] = defaultdict(int)
    for o in orders:
        status_counts[o.status or "Unknown"] += 1
    order_status_dist = [{"status": k, "count": v} for k, v in sorted(status_counts.items(), key=lambda x: x[1], reverse=True)]

    # 8 & 9. Customer New vs Returning + Top LTV Segments
    customer_first_order: Dict[str, datetime] = {}
    for o in all_orders:
        if o.order_date and (o.customer_id not in customer_first_order or o.order_date < customer_first_order[o.customer_id]):
            customer_first_order[o.customer_id] = o.order_date

    new_vs_returning: Dict[str, Dict[str, int]] = defaultdict(lambda: {"new": 0, "returning": 0})
    for o in orders:
        if not o.order_date:
            continue
        k = _bucket_key(o.order_date, granularity)
        first_dt = customer_first_order.get(o.customer_id)
        if first_dt and abs((o.order_date - first_dt).total_seconds()) <= 60:
            new_vs_returning[k]["new"] += 1
        else:
            new_vs_returning[k]["returning"] += 1
    customer_retention_trend = [
        {"period": k, "new": new_vs_returning[k]["new"], "returning": new_vs_returning[k]["returning"]}
        for k in sorted(new_vs_returning.keys())
    ]

    cust_spend: Dict[str, float] = defaultdict(float)
    for o in all_orders:
        if o.status not in ("Cancelled", "Returned") and o.customer_id != "CUST105":
            cust_spend[o.customer_id] += float(o.amount or 0.0)
    vip_count = sum(1 for amt in cust_spend.values() if amt >= 5000)
    repeat_count = sum(1 for amt in cust_spend.values() if 1500 <= amt < 5000)
    regular_count = sum(1 for amt in cust_spend.values() if 0 < amt < 1500)
    customer_segments = [
        {"segment": "VIP (>= Rs.5,000)", "count": vip_count},
        {"segment": "Repeat (Rs.1,500 - 4,999)", "count": repeat_count},
        {"segment": "Starter (< Rs.1,500)", "count": regular_count},
    ]

    # 10. Refunds & Returns Breakdown
    ret_status: Dict[str, int] = defaultdict(int)
    for r in all_returns:
        ret_status[r.status] += 1
    returns_breakdown = [{"status": k, "count": v} for k, v in ret_status.items()]

    # 11. Stock Health Buckets
    out_cnt = sum(1 for p in all_products if p.is_active and int(p.stock or 0) == 0)
    low_cnt = sum(1 for p in all_products if p.is_active and 0 < int(p.stock or 0) <= int(p.reorder_level or 10))
    healthy_cnt = sum(1 for p in all_products if p.is_active and 10 < int(p.stock or 0) <= 50)
    over_cnt = sum(1 for p in all_products if p.is_active and int(p.stock or 0) > 50)
    stock_health = [
        {"bucket": "Out of Stock (0)", "count": out_cnt},
        {"bucket": "Low Stock (<= Reorder)", "count": low_cnt},
        {"bucket": "Healthy (11-50)", "count": healthy_cnt},
        {"bucket": "High Stock (>50)", "count": over_cnt},
    ]

    # 12. AI Resolution vs Human Escalation + Support Status
    ai_res = sum(1 for a in all_audit if not a.escalation)
    ai_esc = sum(1 for a in all_audit if a.escalation)
    tkt_cats: Dict[str, int] = defaultdict(int)
    for t in all_tickets:
        tkt_cats[t.category] += 1
    support_ai_split = [
        {"label": "AI Automated Logs", "count": ai_res},
        {"label": "Human Escalated Logs", "count": ai_esc},
    ]
    ticket_categories = [{"category": k, "count": v} for k, v in tkt_cats.items()]

    # 13. Weekday Order Activity
    weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    wd_counts = [0] * 7
    for o in orders:
        if o.order_date:
            wd_counts[o.order_date.weekday()] += 1
    weekday_activity = [{"day": weekdays[i], "orders": wd_counts[i]} for i in range(7)]

    # 14. Department Headcount & Today Attendance
    depts = db.query(Department).all()
    staff_rows = db.query(StaffMember).all()
    dept_counts: Dict[str, int] = defaultdict(int)
    for st in staff_rows:
        dept_counts[st.department_id or "UNASSIGNED"] += 1
    department_headcount = [
        {"department": d.name, "code": d.code, "staff_count": dept_counts.get(d.department_id, 0)}
        for d in depts
    ]

    # 15. Operational Expenses by Category
    exp_cat: Dict[str, float] = defaultdict(float)
    for e in all_expenses:
        exp_cat[e.category] += float(e.amount or 0.0)
    expense_breakdown = [{"category": k, "amount": round(v, 2)} for k, v in exp_cat.items()]

    # 16. Revenue Milestone Comparison (Gross vs Collected vs Refunds)
    actual_gross = round(sum(float(o.amount or 0.0) for o in orders if o.status not in ("Cancelled", "Returned")), 2)
    actual_collected = round(cod_paid, 2)
    refund_total = round(sum(float(r.amount or 0.0) for r in db.query(Refund).all() if _in_window(r.initiated_at, start_dt, end_dt)), 2)
    revenue_funnel = [
        {"stage": "Gross Active Orders", "amount": actual_gross},
        {"stage": "COD Collected (Paid)", "amount": actual_collected},
        {"stage": "COD Pending Collection", "amount": round(cod_pending, 2)},
        {"stage": "Refunds Initiated/Completed", "amount": refund_total},
    ]

    return {
        "window_label": window_label,
        "granularity": granularity,
        "charts": {
            "sales_trend": sales_trend,
            "category_sales": category_sales,
            "top_products": top_products,
            "least_products": least_products,
            "payment_mix": payment_mix,
            "order_status_dist": order_status_dist,
            "customer_retention_trend": customer_retention_trend,
            "customer_segments": customer_segments,
            "returns_breakdown": returns_breakdown,
            "stock_health": stock_health,
            "support_ai_split": support_ai_split,
            "ticket_categories": ticket_categories,
            "weekday_activity": weekday_activity,
            "department_headcount": department_headcount,
            "expense_breakdown": expense_breakdown,
            "revenue_funnel": revenue_funnel,
        },
    }
