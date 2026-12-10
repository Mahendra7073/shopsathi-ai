from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models import Order, OrderItem, Product, ProductView
from app.services.gemini_service import generate_grounded_reply_with_gemini


def get_admin_ai_insights(db: Session, use_gemini: bool = True) -> Dict[str, Any]:
    """
    Aggregates verified real database analytics for Admin AI Insights:
    - Most purchased products (Order + OrderItem, non-cancelled)
    - Most viewed products (ProductView telemetry, clearly labeled if 0 views yet)
    - Category demand by units & revenue
    - 7-day vs 30-day sales trend
    - Low-stock warnings (<= 10)
    Optionally asks Gemini to summarize ONLY these verified statistics.
    """
    now = datetime.now(timezone.utc).replace(tzinfo=None)
    seven_days_ago = now - timedelta(days=7)
    thirty_days_ago = now - timedelta(days=30)

    # 1. Purchased counts & revenue per product/category
    product_units: Counter = Counter()
    product_revenue: defaultdict = defaultdict(float)

    orders = db.query(Order).filter(Order.status.notin_(["Cancelled", "Returned"])).all()
    order_map = {p.product_id: p for p in db.query(Product).all()}

    sales_7d = 0.0
    orders_7d = 0
    sales_30d = 0.0
    orders_30d = 0

    for o in orders:
        if o.order_date:
            if o.order_date >= thirty_days_ago:
                sales_30d += float(o.amount or 0.0)
                orders_30d += 1
            if o.order_date >= seven_days_ago:
                sales_7d += float(o.amount or 0.0)
                orders_7d += 1

        if o.items:
            for item in o.items:
                product_units[item.product_id] += int(item.quantity or 0)
                product_revenue[item.product_id] += float(item.line_total or 0.0)
        else:
            product_units[o.product_id] += int(o.quantity or 1)
            product_revenue[o.product_id] += float(o.amount or 0.0)

    most_purchased = []
    for pid, units in product_units.most_common(5):
        p = order_map.get(pid)
        most_purchased.append({
            "product_id": pid,
            "name": p.name if p else pid,
            "category": p.category if p else "Unknown",
            "units_sold": units,
            "revenue": round(product_revenue[pid], 2),
        })

    # 2. Most viewed products
    view_rows = (
        db.query(ProductView.product_id, func.count(ProductView.id).label("cnt"))
        .group_by(ProductView.product_id)
        .order_by(func.count(ProductView.id).desc())
        .limit(5)
        .all()
    )
    most_viewed = []
    for pid, cnt in view_rows:
        p = order_map.get(pid)
        most_viewed.append({
            "product_id": pid,
            "name": p.name if p else pid,
            "category": p.category if p else "Unknown",
            "views": int(cnt),
        })

    # 3. Category demand
    cat_units: Counter = Counter()
    cat_revenue: defaultdict = defaultdict(float)
    for pid, units in product_units.items():
        p = order_map.get(pid)
        cat = p.category if p else "Other"
        cat_units[cat] += units
        cat_revenue[cat] += product_revenue[pid]

    category_demand = [
        {
            "category": cat,
            "units_sold": units,
            "revenue": round(cat_revenue[cat], 2),
        }
        for cat, units in cat_units.most_common()
    ]

    # 4. Low-stock products
    low_stock_rows = (
        db.query(Product)
        .filter(Product.is_active == True, Product.stock <= 10)
        .order_by(Product.stock.asc())
        .limit(10)
        .all()
    )
    low_stock_alerts = [
        {"product_id": p.product_id, "name": p.name, "stock": int(p.stock or 0), "category": p.category}
        for p in low_stock_rows
    ]

    # 5. Deterministic summary + optional Gemini summary
    bullets: List[str] = []
    if most_purchased:
        top = most_purchased[0]
        bullets.append(
            f"Top purchased product: {top['name']} ({top['product_id']}) with {top['units_sold']} unit(s) sold (₹{top['revenue']:,.0f})."
        )
    if category_demand:
        top_cat = category_demand[0]
        bullets.append(
            f"Highest demand category: {top_cat['category']} ({top_cat['units_sold']} units • ₹{top_cat['revenue']:,.0f})."
        )
    bullets.append(
        f"Sales trend: ₹{sales_7d:,.0f} across {orders_7d} order(s) in the last 7 days; ₹{sales_30d:,.0f} across {orders_30d} order(s) in the last 30 days."
    )
    if low_stock_alerts:
        bullets.append(f"Inventory warning: {len(low_stock_alerts)} active product(s) at or below 10 units in stock.")
    else:
        bullets.append("Inventory health: All active catalog SKUs currently have > 10 units in stock.")
    if not most_viewed:
        bullets.append("View tracking: No customer product view events recorded yet (visit a product detail page to collect live views).")

    executive_summary = "\n".join(f"• {b}" for b in bullets)
    used_gemini = False

    if use_gemini:
        gem = generate_grounded_reply_with_gemini(
            message="Summarize these exact verified store analytics into 3-4 concise business insights.",
            language="en",
            intent="admin_insights",
            grounded_facts={
                "most_purchased": most_purchased,
                "most_viewed": most_viewed,
                "category_demand": category_demand,
                "sales_7d": round(sales_7d, 2),
                "orders_7d": orders_7d,
                "sales_30d": round(sales_30d, 2),
                "orders_30d": orders_30d,
                "low_stock_count": len(low_stock_alerts),
            },
            recent_turns=[],
        )
        if gem["used_gemini"] and gem["text"]:
            used_gemini = True
            executive_summary = gem["text"]

    return {
        "most_purchased": most_purchased,
        "most_viewed": most_viewed,
        "category_demand": category_demand,
        "sales_trend": {
            "orders_7d": orders_7d,
            "revenue_7d": round(sales_7d, 2),
            "orders_30d": orders_30d,
            "revenue_30d": round(sales_30d, 2),
        },
        "low_stock_alerts": low_stock_alerts,
        "executive_summary": executive_summary,
        "used_gemini": used_gemini,
    }
