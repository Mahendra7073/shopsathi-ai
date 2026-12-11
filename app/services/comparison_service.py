import json
from typing import Any, Dict, List, Optional

from sqlalchemy.orm import Session

from app.models import Product
from app.services.gemini_service import generate_grounded_reply_with_gemini


def compare_products(
    db: Session,
    product_ids: List[str],
    preference: Optional[str] = None,
    language: str = "en",
    use_gemini: bool = True,
) -> Dict[str, Any]:
    """
    Compares 2 to 4 actual catalog products strictly from DB records.
    Missing specification keys across compared products are labeled 'Not specified' (never invented).
    """
    clean_ids: List[str] = []
    for pid in product_ids:
        norm = (pid or "").strip().upper()
        if norm and norm not in clean_ids:
            clean_ids.append(norm)

    if len(clean_ids) < 2:
        raise ValueError("Please select at least 2 distinct products to compare.")
    if len(clean_ids) > 4:
        clean_ids = clean_ids[:4]

    products = (
        db.query(Product)
        .filter(Product.product_id.in_(clean_ids), Product.is_active == True)
        .all()
    )
    prod_map = {p.product_id: p for p in products}
    missing = [pid for pid in clean_ids if pid not in prod_map]
    if missing:
        raise LookupError(f"Product(s) not found or inactive: {', '.join(missing)}")

    ordered_products = [prod_map[pid] for pid in clean_ids]

    all_spec_keys: List[str] = []
    parsed_specs_map: Dict[str, Dict[str, str]] = {}
    for p in ordered_products:
        spec_dict: Dict[str, str] = {}
        if p.specifications:
            try:
                loaded = json.loads(p.specifications)
                if isinstance(loaded, dict):
                    for k, v in loaded.items():
                        spec_dict[str(k)] = str(v) if v not in (None, "") else "Not specified"
                        if str(k) not in all_spec_keys:
                            all_spec_keys.append(str(k))
            except Exception:
                pass
        parsed_specs_map[p.product_id] = spec_dict

    items = []
    for p in ordered_products:
        mrp_val = float(p.mrp) if p.mrp else float(p.price)
        disc_pct = round(((mrp_val - float(p.price)) / mrp_val) * 100) if mrp_val > float(p.price) else 0
        normalized_specs = {k: parsed_specs_map[p.product_id].get(k, "Not specified") for k in all_spec_keys}
        items.append({
            "product_id": p.product_id,
            "name": p.name,
            "brand": p.brand or "Not specified",
            "category": p.category,
            "subcategory": p.subcategory or "Not specified",
            "price": float(p.price),
            "mrp": mrp_val,
            "discount_percent": disc_pct,
            "rating": float(p.rating) if p.rating is not None else None,
            "review_count": int(p.review_count or 0),
            "stock": int(p.stock or 0),
            "in_stock": int(p.stock or 0) > 0,
            "returnable": bool(p.returnable),
            "image_url": p.image_url,
            "specifications": normalized_specs,
        })

    best_value = min(items, key=lambda x: x["price"])
    highest_rated = max(items, key=lambda x: ((x["rating"] or 0.0), -x["price"]))
    best_discount = max(items, key=lambda x: x["discount_percent"])

    summary_lines = [
        f"**Best Value (Lowest Price)**: {best_value['name']} ({best_value['product_id']}) at ₹{best_value['price']:,.0f}.",
        f"**Highest Rated**: {highest_rated['name']} ({highest_rated['product_id']}) with ★ {highest_rated['rating'] or 'N/A'}.",
    ]
    if best_discount["discount_percent"] > 0:
        summary_lines.append(
            f"**Biggest Savings**: {best_discount['name']} ({best_discount['product_id']}) at {best_discount['discount_percent']}% off."
        )
    deterministic_summary = "\n".join(summary_lines)

    used_gemini = False
    ai_recommendation = deterministic_summary
    if use_gemini:
        gem = generate_grounded_reply_with_gemini(
            message=f"Compare {', '.join(clean_ids)} cleanly." + (f" Customer preference: {preference}" if preference else ""),
            language=language,
            intent="compare",
            grounded_facts={
                "compared_products": items,
                "best_value_id": best_value["product_id"],
                "highest_rated_id": highest_rated["product_id"],
                "customer_preference": preference,
            },
            recent_turns=[],
        )
        if gem["used_gemini"] and gem["text"]:
            used_gemini = True
            ai_recommendation = gem["text"]

    return {
        "products": items,
        "spec_keys": all_spec_keys,
        "highlights": {
            "best_value_product_id": best_value["product_id"],
            "highest_rated_product_id": highest_rated["product_id"],
            "best_discount_product_id": best_discount["product_id"],
        },
        "summary": ai_recommendation,
        "used_gemini": used_gemini,
    }
