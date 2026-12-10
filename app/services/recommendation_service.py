import json
import re
from collections import Counter
from typing import Any, Dict, List, Optional, Tuple

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models import CartItem, Customer, Order, OrderItem, Product, ProductView
from app.services.catalog_seed import CATEGORY_METADATA, normalize_category_name


# Maps common natural-language shopping intents (English/Hindi/Hinglish) to real ShopSathi catalog categories/keywords
CATEGORY_HINT_KEYWORDS: Dict[str, List[str]] = {
    "Electronics": [
        "headphone", "headphones", "earphone", "earbuds", "speaker", "soundbar",
        "watch", "smartwatch", "band", "keyboard", "mouse", "power bank", "charger",
        "webcam", "usb", "hub", "ssd", "electronics", "audio", "gadget", "ghadi",
        "coding", "programming", "desk", "setup", "monitor", "gaming", "wfh",
    ],
    "Footwear": [
        "shoe", "shoes", "running", "sneaker", "sneakers", "loafer", "loafers",
        "hiking", "boots", "sandal", "slides", "jutti", "footwear", "joote", "joota",
    ],
    "Fashion": [
        "shirt", "shirts", "jeans", "denim", "hoodie", "kurta", "polo", "tshirt",
        "t-shirt", "chino", "chinos", "backpack", "bag", "sunglasses", "socks",
        "fashion", "cloth", "clothes", "apparel", "kapde", "kapda", "wear",
    ],
    "Home": [
        "bottle", "pillow", "kettle", "air fryer", "fryer", "coffee", "french press",
        "lamp", "bedsheet", "lunch box", "flask", "diffuser", "blanket", "comforter",
        "frother", "tray", "home", "kitchen", "botal", "takiya", "room",
    ],
    "Beauty & Personal Care": [
        "face wash", "moisturizer", "sunscreen", "hair dryer", "dryer", "trimmer",
        "beard", "serum", "toothbrush", "straightener", "perfume", "skincare",
        "grooming", "beauty", "skin", "hair",
    ],
    "Sports & Fitness": [
        "yoga", "mat", "dumbbell", "dumbbells", "resistance", "cricket", "bat",
        "ball", "badminton", "racket", "skipping", "rope", "foam roller", "shaker",
        "football", "kettlebell", "gym", "fitness", "sports", "workout", "exercise",
    ],
}

UNSUPPORTED_MAIN_CATEGORIES = {
    "laptop": "Laptops (we currently stock programming/desk accessories like mechanical keyboards, wireless mice, webcams, USB-C hubs, and 28L laptop backpacks)",
    "laptops": "Laptops (we currently stock mechanical keyboards, wireless mice, webcams, USB-C hubs, and laptop backpacks)",
    "smartphone": "Smartphones / Mobile Phones (we currently stock mobile accessories like MagSafe power banks, 65W GaN chargers, earbuds, smartwatches, and tempered glass)",
    "smartphones": "Smartphones / Mobile Phones (we currently stock earbuds, smartwatches, fast power banks, GaN chargers, and screen guards)",
    "mobile phone": "Mobile Phones (we currently stock mobile accessories like earbuds, power banks, fast chargers, and smartwatches)",
    "phone": "Mobile Phones (we currently stock phone accessories like earbuds, smartwatches, chargers, and power banks)",
    "television": "Televisions (we currently stock soundbars and audio gear)",
    "fridge": "Refrigerators / Large Appliances",
}


def parse_nl_shopping_filters(query: str) -> Dict[str, Any]:
    """Deterministically extracts budget, category, rating, and cleaned keywords from English/Hindi/Hinglish text."""
    text = (query or "").strip()
    lower = text.lower()

    max_price: Optional[float] = None
    min_price: Optional[float] = None

    # Handle numbers with commas e.g. "20,000" or "3,000"
    norm_num_text = re.sub(r"(\d),(\d{3})", r"\1\2", lower)

    under_match = re.search(
        r"(?:under|below|less\s*than|upto|up\s*to|within|max|rs\.?|₹)\s*(\d+(?:\.\d+)?)"
        r"|(\d+(?:\.\d+)?)\s*(?:ke\s*andar|se\s*kam|tak|rupees|rs\b)",
        norm_num_text,
    )
    if under_match:
        num_str = under_match.group(1) or under_match.group(2)
        if num_str:
            max_price = float(num_str)

    above_match = re.search(r"(?:above|over|more\s*than|min|minimum)\s*(?:rs\.?|₹)?\s*(\d+(?:\.\d+)?)", norm_num_text)
    if above_match:
        min_price = float(above_match.group(1))

    range_match = re.search(r"between\s*(?:rs\.?|₹)?\s*(\d+)\s*(?:and|to|-)\s*(?:rs\.?|₹)?\s*(\d+)", norm_num_text)
    if range_match:
        v1, v2 = float(range_match.group(1)), float(range_match.group(2))
        min_price, max_price = min(v1, v2), max(v1, v2)

    min_rating: Optional[float] = None
    if any(k in lower for k in ["good rating", "high rating", "highly rated", "top rated", "best rated", "4 star", "4+"]):
        min_rating = 4.4

    is_budget_friendly = any(k in lower for k in ["budget", "cheap", "affordable", "sasta", "saste", "value for money"])
    if is_budget_friendly and max_price is None:
        max_price = 2000.0

    # Detect catalog gap queries cleanly (e.g. smartphone / laptop)
    unsupported_notice: Optional[str] = None
    for term, notice in UNSUPPORTED_MAIN_CATEGORIES.items():
        if re.search(rf"\b{re.escape(term)}\b", lower) and "accessory" not in lower and "backpack" not in lower:
            unsupported_notice = notice
            break

    # Category match
    detected_cat: Optional[str] = None
    if any(k in lower for k in ["gift", "present", "brother", "bhai", "friend"]):
        # Gift-friendly focus across lifestyle/electronics unless a narrower category is specified
        detected_cat = None

    for cat, hints in CATEGORY_HINT_KEYWORDS.items():
        if any(re.search(rf"\b{re.escape(h)}\b", lower) if h.isascii() else (h in lower) for h in hints):
            detected_cat = cat
            break

    # Clean search keywords for scoring
    stopwords = {
        "suggest", "recommend", "show", "me", "find", "search", "need", "want", "looking", "for",
        "a", "an", "the", "with", "good", "best", "top", "ratings", "rating", "under", "below",
        "less", "than", "within", "above", "over", "between", "and", "to", "in", "my", "is",
        "chahiye", "dikhao", "batao", "ke", "andar", "liye", "se", "kam", "tak", "mujhe", "ek",
        "kuch", "achha", "achhe", "ache", "badhiya", "sasta", "saste", "budget", "friendly",
        "rs", "rupees", "products", "product", "item", "items", "please", "karo", "brother", "gift",
    }
    tokens = [
        tok for tok in re.findall(r"[a-z0-9]+", norm_num_text)
        if tok not in stopwords and not tok.isdigit() and len(tok) > 1
    ]

    return {
        "category": detected_cat,
        "max_price": max_price,
        "min_price": min_price,
        "min_rating": min_rating,
        "is_budget_friendly": is_budget_friendly,
        "is_gift_query": any(k in lower for k in ["gift", "present", "brother", "bhai"]),
        "is_coding_setup": any(k in lower for k in ["coding", "programming", "developer", "setup", "desk"]),
        "unsupported_notice": unsupported_notice,
        "tokens": tokens,
    }


def _score_product(
    product: Product,
    tokens: List[str],
    category: Optional[str],
    is_gift: bool = False,
    is_coding: bool = False,
) -> Tuple[float, List[str]]:
    score = 0.0
    reasons: List[str] = []

    haystack = " ".join([
        product.name or "",
        product.brand or "",
        product.category or "",
        product.subcategory or "",
        product.description or "",
        product.tags or "",
    ]).lower()

    matched_terms = [t for t in tokens if t in haystack]
    if matched_terms:
        score += len(matched_terms) * 4.0
        reasons.append(f"Matches '{', '.join(matched_terms[:3])}'")

    if category and product.category == category:
        score += 3.0

    if is_coding and product.subcategory in {"Keyboards", "Mice", "Webcams", "Accessories", "Backpacks"}:
        score += 5.0
        reasons.append("Ideal for programming/desk setups")

    if is_gift and product.subcategory in {"Smartwatches", "Headphones", "Audio", "Backpacks", "Eyewear", "Perfumes & Grooming"}:
        score += 3.5
        reasons.append("Popular gifting pick")

    rating_val = float(product.rating or 4.0)
    score += rating_val * 0.5
    if product.mrp and product.mrp > product.price:
        disc = round(((product.mrp - product.price) / product.mrp) * 100)
        score += min(disc, 50) * 0.03
        reasons.append(f"{disc}% off MRP")

    reasons.append(f"★ {rating_val:.1f} catalog rating")
    reasons.append(f"{product.stock} in stock")
    return score, reasons


def serialize_product_summary(product: Product, reason: Optional[str] = None) -> Dict[str, Any]:
    disc = 0
    if product.mrp and product.mrp > product.price:
        disc = round(((product.mrp - product.price) / product.mrp) * 100)
    return {
        "product_id": product.product_id,
        "name": product.name,
        "brand": product.brand or "ShopSathi",
        "category": product.category,
        "subcategory": product.subcategory,
        "price": float(product.price),
        "mrp": float(product.mrp) if product.mrp else float(product.price),
        "discount_percent": disc,
        "rating": float(product.rating or 4.4),
        "review_count": int(product.review_count or 0),
        "stock": int(product.stock or 0),
        "returnable": bool(product.returnable),
        "image_url": product.image_url,
        "reason": reason or f"{product.category} • ₹{float(product.price):,.0f} • ★ {float(product.rating or 4.4):.1f}",
    }


def recommend_for_query(
    db: Session,
    query: str = "",
    max_price: Optional[float] = None,
    min_price: Optional[float] = None,
    category: Optional[str] = None,
    brand: Optional[str] = None,
    min_rating: Optional[float] = None,
    limit: int = 5,
) -> Dict[str, Any]:
    """DB-grounded natural-language product recommendation engine."""
    parsed = parse_nl_shopping_filters(query)
    eff_category = normalize_category_name(category) or parsed["category"]
    eff_max = max_price if max_price is not None else parsed["max_price"]
    eff_min = min_price if min_price is not None else parsed["min_price"]
    eff_rating = min_rating if min_rating is not None else parsed["min_rating"]

    q = db.query(Product).filter(Product.is_active == True, Product.stock > 0)
    if eff_category:
        q = q.filter(Product.category == eff_category)
    if brand and brand.strip():
        q = q.filter(Product.brand.ilike(f"%{brand.strip()}%"))
    if eff_max is not None:
        q = q.filter(Product.price <= eff_max)
    if eff_min is not None:
        q = q.filter(Product.price >= eff_min)
    if eff_rating is not None:
        q = q.filter(Product.rating >= eff_rating)

    candidates = q.all()

    # If unsupported major category (like smartphone or laptop), retrieve complementary accessories gracefully
    if parsed["unsupported_notice"] and not candidates:
        candidates = (
            db.query(Product)
            .filter(
                Product.is_active == True,
                Product.stock > 0,
                Product.category == "Electronics",
            )
            .all()
        )
        if eff_max is not None:
            filtered = [p for p in candidates if p.price <= eff_max]
            if filtered:
                candidates = filtered

    tokens = parsed["tokens"]
    scored: List[Tuple[float, Product, str]] = []
    for prod in candidates:
        sc, reason_parts = _score_product(
            prod,
            tokens=tokens,
            category=eff_category,
            is_gift=parsed["is_gift_query"],
            is_coding=parsed["is_coding_setup"],
        )
        if eff_max is not None:
            reason_parts.insert(0, f"Within ₹{int(eff_max):,} budget")
        scored.append((sc, prod, " • ".join(reason_parts[:3])))

    scored.sort(key=lambda item: (-item[0], item[1].price, item[1].product_id))

    # For specific non-unsupported text queries with zero keyword match, do not force unrelated junk if category was unset
    if tokens and not eff_category and not parsed["is_gift_query"] and not parsed["is_coding_setup"] and not parsed["unsupported_notice"]:
        strict_matches = [row for row in scored if any(t in (row[1].name + " " + (row[1].tags or "") + " " + (row[1].subcategory or "") + " " + (row[1].brand or "")).lower() for t in tokens)]
        if strict_matches:
            scored = strict_matches
        elif eff_max is None and eff_min is None:
            scored = []

    top_items = [serialize_product_summary(prod, reason) for _, prod, reason in scored[:limit]]

    follow_up: Optional[str] = None
    if not top_items:
        follow_up = "Could you share which category (Electronics accessories, Fashion, Footwear, Home & Kitchen, Beauty, Sports) and budget range you prefer?"
    elif eff_max is None and not eff_category and len(query.split()) <= 4:
        follow_up = "Would you like to narrow these down by a specific budget (for example, under ₹2,000) or category?"
    elif parsed["is_gift_query"] and eff_max is None:
        follow_up = "Do you have a gift budget in mind (e.g., under ₹1,500 or ₹3,000) or preferred category like Smartwatch, Audio, or Fashion?"

    return {
        "items": top_items,
        "follow_up_question": follow_up,
        "unsupported_notice": parsed["unsupported_notice"],
        "applied_filters": {
            "category": eff_category,
            "max_price": eff_max,
            "min_price": eff_min,
            "min_rating": eff_rating,
        },
    }


def get_similar_products(db: Session, product_id: str, limit: int = 4) -> List[Dict[str, Any]]:
    pid = product_id.strip().upper()
    target = db.query(Product).filter(Product.product_id == pid, Product.is_active == True).first()
    if not target:
        return []

    others = (
        db.query(Product)
        .filter(
            Product.is_active == True,
            Product.stock > 0,
            Product.category == target.category,
            Product.product_id != target.product_id,
        )
        .all()
    )

    target_tags = {t.strip().lower() for t in (target.tags or "").split(",") if t.strip()}
    ranked = []
    for prod in others:
        score = 0.0
        reasons = [f"Same department: {target.category}"]
        if target.subcategory and prod.subcategory == target.subcategory:
            score += 5.0
            reasons.append(f"Same type: {prod.subcategory}")
        prod_tags = {t.strip().lower() for t in (prod.tags or "").split(",") if t.strip()}
        overlap = target_tags.intersection(prod_tags)
        if overlap:
            score += len(overlap) * 1.5
        price_diff_ratio = abs(prod.price - target.price) / max(1.0, target.price)
        if price_diff_ratio <= 0.4:
            score += 2.0
            reasons.append("Similar price tier")
        score += float(prod.rating or 4.0) * 0.4
        ranked.append((score, prod, " • ".join(reasons[:2])))

    ranked.sort(key=lambda x: (-x[0], x[1].product_id))
    return [serialize_product_summary(p, r) for _, p, r in ranked[:limit]]


def get_trending_products(db: Session, limit: int = 6) -> Dict[str, Any]:
    """Combines actual OrderItem/Order purchase counts and real ProductView counts."""
    purchase_counts: Counter = Counter()

    for pid, qty in db.query(OrderItem.product_id, func.coalesce(func.sum(OrderItem.quantity), 0)).group_by(OrderItem.product_id).all():
        purchase_counts[pid] += int(qty or 0)

    # Also include legacy single-item orders without OrderItem children
    for pid, qty in (
        db.query(Order.product_id, func.coalesce(func.sum(Order.quantity), 0))
        .filter(Order.status != "Cancelled")
        .group_by(Order.product_id)
        .all()
    ):
        if pid not in purchase_counts:
            purchase_counts[pid] += int(qty or 0)

    view_counts: Counter = Counter()
    for pid, cnt in db.query(ProductView.product_id, func.count(ProductView.id)).group_by(ProductView.product_id).all():
        view_counts[pid] += int(cnt or 0)

    products = db.query(Product).filter(Product.is_active == True, Product.stock > 0).all()
    total_activity = sum(purchase_counts.values()) + sum(view_counts.values())

    ranked = []
    for prod in products:
        purchases = purchase_counts.get(prod.product_id, 0)
        views = view_counts.get(prod.product_id, 0)
        score = purchases * 5.0 + views * 1.5 + float(prod.rating or 4.0) * 0.5 + (0.5 if prod.is_featured else 0.0)
        if purchases > 0 and views > 0:
            reason = f"{purchases} orders & {views} recent views"
        elif purchases > 0:
            reason = f"Purchased in {purchases} order(s)"
        elif views > 0:
            reason = f"{views} recent customer view(s)"
        else:
            reason = f"Catalog pick • ★ {float(prod.rating or 4.4):.1f}"
        ranked.append((score, prod, reason))

    ranked.sort(key=lambda x: (-x[0], -float(x[1].rating or 0), x[1].product_id))
    return {
        "signal_source": "real_orders_and_views" if total_activity > 0 else "catalog_ratings_fallback",
        "items": [serialize_product_summary(p, r) for _, p, r in ranked[:limit]],
    }


def get_personalized_recommendations(
    db: Session,
    customer: Optional[Customer] = None,
    wishlist_ids: Optional[List[str]] = None,
    limit: int = 6,
) -> Dict[str, Any]:
    """Uses authenticated customer's real orders, cart, views, and wishlist without fabricating preferences."""
    preferred_cats: Counter = Counter()
    excluded_purchased = set()
    signal_prices: List[float] = []

    if customer:
        for order in db.query(Order).filter(Order.customer_id == customer.customer_id, Order.status != "Cancelled").all():
            if order.product and order.product.category:
                preferred_cats[order.product.category] += 3
                excluded_purchased.add(order.product.product_id)
                signal_prices.append(float(order.product.price))
            for item in order.items:
                if item.product and item.product.category:
                    preferred_cats[item.product.category] += 3
                    excluded_purchased.add(item.product.product_id)

        for ci in db.query(CartItem).filter(CartItem.customer_id == customer.customer_id).all():
            if ci.product and ci.product.category:
                preferred_cats[ci.product.category] += 2
                signal_prices.append(float(ci.product.price))

        for pv in (
            db.query(ProductView)
            .filter(ProductView.customer_id == customer.customer_id)
            .order_by(ProductView.viewed_at.desc())
            .limit(15)
            .all()
        ):
            prod = db.query(Product).filter(Product.product_id == pv.product_id).first()
            if prod:
                preferred_cats[prod.category] += 1
                signal_prices.append(float(prod.price))

    if wishlist_ids:
        clean_wids = [w.strip().upper() for w in wishlist_ids if w and w.strip()]
        for prod in db.query(Product).filter(Product.product_id.in_(clean_wids)).all():
            preferred_cats[prod.category] += 2
            signal_prices.append(float(prod.price))

    if not preferred_cats:
        trending = get_trending_products(db, limit=limit)
        return {
            "personalized": False,
            "signal_summary": "No prior customer shopping activity found; showing popular in-stock items.",
            "items": trending["items"],
        }

    top_cats = [c for c, _ in preferred_cats.most_common(3)]
    avg_price = sum(signal_prices) / len(signal_prices) if signal_prices else None

    candidates = db.query(Product).filter(Product.is_active == True, Product.stock > 0).all()
    ranked = []
    for prod in candidates:
        if prod.product_id in excluded_purchased:
            continue
        score = preferred_cats.get(prod.category, 0) * 4.0 + float(prod.rating or 4.0)
        reasons = []
        if prod.category in top_cats:
            reasons.append(f"Based on your interest in {prod.category}")
        else:
            reasons.append(f"Top-rated in {prod.category}")
        if avg_price and abs(prod.price - avg_price) / max(1.0, avg_price) <= 0.45:
            score += 2.0
            reasons.append("Matches your price range")
        ranked.append((score, prod, " • ".join(reasons[:2])))

    ranked.sort(key=lambda x: (-x[0], x[1].product_id))
    return {
        "personalized": True,
        "signal_summary": f"Personalized using your activity in {', '.join(top_cats)}.",
        "items": [serialize_product_summary(p, r) for _, p, r in ranked[:limit]],
    }


def get_frequently_bought_together(db: Session, product_id: str, limit: int = 4) -> Dict[str, Any]:
    """Uses real multi-item order_items co-occurrence. Explicitly reports unavailable when insufficient data exists."""
    pid = product_id.strip().upper()
    target = db.query(Product).filter(Product.product_id == pid).first()
    if not target:
        return {"available": False, "product_id": pid, "message": f"Product {pid} not found.", "items": []}

    order_ids_with_pid = [
        r[0] for r in db.query(OrderItem.order_id).filter(OrderItem.product_id == pid).distinct().all()
    ]
    if not order_ids_with_pid:
        return {
            "available": False,
            "product_id": pid,
            "message": "Not enough multi-item order history yet for Frequently Bought Together.",
            "items": [],
        }

    co_counts: Counter = Counter()
    co_rows = (
        db.query(OrderItem.product_id, func.count(OrderItem.id))
        .filter(OrderItem.order_id.in_(order_ids_with_pid), OrderItem.product_id != pid)
        .group_by(OrderItem.product_id)
        .all()
    )
    for other_pid, cnt in co_rows:
        co_counts[other_pid] = int(cnt)

    if not co_counts:
        return {
            "available": False,
            "product_id": pid,
            "message": "Not enough co-purchased items in order history yet for Frequently Bought Together.",
            "items": [],
        }

    items = []
    for other_pid, cnt in co_counts.most_common(limit):
        prod = db.query(Product).filter(Product.product_id == other_pid, Product.is_active == True).first()
        if prod:
            items.append(serialize_product_summary(prod, f"Co-ordered together {cnt} time(s)"))

    return {
        "available": len(items) > 0,
        "product_id": pid,
        "message": "Based on real co-occurring customer orders." if items else "No active co-purchased items found.",
        "items": items,
    }
