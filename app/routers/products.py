import math
import time
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query, Security
from sqlalchemy import or_, func, case
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_customer, verify_api_key
from app.models import Customer, Product, ProductView
from app.schemas import (
    ProductResponse,
    ProductSearchRequest,
    ProductCatalogResponse,
    CategorySummary,
)
from app.core.logging_config import log_api_call
from app.services.catalog_seed import CATEGORY_METADATA, normalize_category_name

router = APIRouter(prefix="/products", tags=["Products"])


def _apply_common_filters(
    q,
    category: Optional[str] = None,
    subcategory: Optional[str] = None,
    brand: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    min_rating: Optional[float] = None,
    in_stock: Optional[bool] = None,
    returnable: Optional[bool] = None,
    featured: Optional[bool] = None,
):
    norm_cat = normalize_category_name(category)
    if norm_cat:
        q = q.filter(Product.category.ilike(f"%{norm_cat}%"))
    if subcategory and subcategory.strip():
        q = q.filter(Product.subcategory.ilike(f"%{subcategory.strip()}%"))
    if brand and brand.strip():
        q = q.filter(Product.brand.ilike(f"%{brand.strip()}%"))
    if min_price is not None:
        q = q.filter(Product.price >= min_price)
    if max_price is not None:
        q = q.filter(Product.price <= max_price)
    if min_rating is not None:
        q = q.filter(Product.rating >= min_rating)
    if in_stock is True:
        q = q.filter(Product.stock > 0)
    elif in_stock is False:
        q = q.filter(Product.stock <= 0)
    if returnable is not None:
        q = q.filter(Product.returnable == returnable)
    if featured is not None:
        q = q.filter(Product.is_featured == featured)
    return q


def _apply_sorting(q, sort: str = "relevance"):
    s = (sort or "relevance").strip().lower()
    if s == "price_asc":
        return q.order_by(Product.price.asc(), Product.product_id.asc())
    if s == "price_desc":
        return q.order_by(Product.price.desc(), Product.product_id.asc())
    if s == "rating_desc":
        return q.order_by(Product.rating.desc(), Product.review_count.desc(), Product.product_id.asc())
    if s == "newest":
        return q.order_by(Product.product_id.desc())
    if s == "discount_desc":
        discount_expr = case(
            (Product.mrp > Product.price, (Product.mrp - Product.price) / Product.mrp),
            else_=0.0,
        )
        return q.order_by(discount_expr.desc(), Product.product_id.asc())
    # Default relevance keeps PRD101..PRD106 prioritized cleanly
    return q.order_by(Product.is_featured.desc(), Product.product_id.asc())


def _apply_text_search(q, query: Optional[str]):
    if not query or not query.strip():
        return q

    clean_q = query.strip()
    phrase_filter = or_(
        Product.name.ilike(f"%{clean_q}%"),
        Product.brand.ilike(f"%{clean_q}%"),
        Product.category.ilike(f"%{clean_q}%"),
        Product.subcategory.ilike(f"%{clean_q}%"),
        Product.description.ilike(f"%{clean_q}%"),
        Product.tags.ilike(f"%{clean_q}%"),
    )
    if q.filter(phrase_filter).count() > 0:
        return q.filter(phrase_filter)

    words = [w for w in clean_q.split() if len(w) > 1]
    if not words:
        return q

    token_q = q
    for w in words:
        stem = w.rstrip("s") if len(w) > 3 and w.endswith("s") else w
        token_q = token_q.filter(
            or_(
                Product.name.ilike(f"%{stem}%"),
                Product.brand.ilike(f"%{stem}%"),
                Product.category.ilike(f"%{stem}%"),
                Product.subcategory.ilike(f"%{stem}%"),
                Product.description.ilike(f"%{stem}%"),
                Product.tags.ilike(f"%{stem}%"),
            )
        )
    if token_q.count() > 0:
        return token_q

    any_conditions = []
    for w in words:
        stem = w.rstrip("s") if len(w) > 3 and w.endswith("s") else w
        any_conditions.extend([
            Product.name.ilike(f"%{stem}%"),
            Product.brand.ilike(f"%{stem}%"),
            Product.category.ilike(f"%{stem}%"),
            Product.subcategory.ilike(f"%{stem}%"),
            Product.description.ilike(f"%{stem}%"),
            Product.tags.ilike(f"%{stem}%"),
        ])
    return q.filter(or_(*any_conditions))


def execute_catalog_search(
    db: Session,
    query: Optional[str] = None,
    max_price: Optional[float] = None,
    min_price: Optional[float] = None,
    category: Optional[str] = None,
    subcategory: Optional[str] = None,
    brand: Optional[str] = None,
    min_rating: Optional[float] = None,
    in_stock: Optional[bool] = None,
    returnable: Optional[bool] = None,
    sort: str = "relevance",
) -> List[Product]:
    """Helper function to perform smart multi-keyword catalog search."""
    q = db.query(Product).filter(Product.is_active == True)
    q = _apply_common_filters(
        q,
        category=category,
        subcategory=subcategory,
        brand=brand,
        min_price=min_price,
        max_price=max_price,
        min_rating=min_rating,
        in_stock=in_stock,
        returnable=returnable,
    )
    q = _apply_text_search(q, query)
    q = _apply_sorting(q, sort)
    return q.all()


@router.get("", response_model=List[ProductResponse], summary="List all products")
def list_products(
    featured: Optional[bool] = Query(None),
    category: Optional[str] = Query(None),
    limit: Optional[int] = Query(None, ge=1, le=200),
    db: Session = Depends(get_db),
):
    """Retrieve catalog products (defaults to full active list for backward compatibility)."""
    q = db.query(Product).filter(Product.is_active == True)
    q = _apply_common_filters(q, category=category, featured=featured)
    q = q.order_by(Product.product_id.asc())
    if limit:
        q = q.limit(limit)
    return q.all()


@router.get("/categories", response_model=List[CategorySummary], summary="List 6 catalog categories with counts")
def list_categories(db: Session = Depends(get_db)):
    """Return all 6 store categories with live counts and subcategories."""
    summaries = []
    for meta in CATEGORY_METADATA:
        cat_name = meta["name"]
        rows = db.query(Product).filter(Product.category == cat_name, Product.is_active == True).all()
        subcats = sorted({r.subcategory for r in rows if r.subcategory})
        summaries.append({
            "name": cat_name,
            "display_name": meta["display_name"],
            "slug": meta["slug"],
            "count": len(rows),
            "image_url": meta["image_url"],
            "subcategories": subcats,
        })
    return summaries


@router.get("/catalog", response_model=ProductCatalogResponse, summary="Paginated catalog with facets & sorting")
def browse_catalog(
    query: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    subcategory: Optional[str] = Query(None),
    brand: Optional[str] = Query(None),
    min_price: Optional[float] = Query(None, ge=0),
    max_price: Optional[float] = Query(None, ge=0),
    min_rating: Optional[float] = Query(None, ge=0, le=5),
    in_stock: Optional[bool] = Query(None),
    returnable: Optional[bool] = Query(None),
    featured: Optional[bool] = Query(None),
    sort: str = Query("relevance"),
    page: int = Query(1, ge=1),
    limit: int = Query(16, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Paginated product catalog endpoint with dynamic facets for modern storefront browsing."""
    q = db.query(Product).filter(Product.is_active == True)
    q = _apply_common_filters(
        q,
        category=category,
        subcategory=subcategory,
        brand=brand,
        min_price=min_price,
        max_price=max_price,
        min_rating=min_rating,
        in_stock=in_stock,
        returnable=returnable,
        featured=featured,
    )
    q = _apply_text_search(q, query)
    q = _apply_sorting(q, sort)

    total = q.count()
    total_pages = max(1, math.ceil(total / limit))
    safe_page = min(page, total_pages)
    offset = (safe_page - 1) * limit
    items = q.offset(offset).limit(limit).all()

    # Facets scoped to selected category (or full active catalog)
    facet_q = db.query(Product).filter(Product.is_active == True)
    norm_cat = normalize_category_name(category)
    if norm_cat:
        facet_q = facet_q.filter(Product.category == norm_cat)
    facet_rows = facet_q.all()

    categories = [m["name"] for m in CATEGORY_METADATA]
    subcategories = sorted({r.subcategory for r in facet_rows if r.subcategory})
    brands = sorted({r.brand for r in facet_rows if r.brand})
    prices = [r.price for r in facet_rows] if facet_rows else [0.0]

    return {
        "items": items,
        "total": total,
        "page": safe_page,
        "limit": limit,
        "total_pages": total_pages,
        "categories": categories,
        "subcategories": subcategories,
        "brands": brands,
        "min_available_price": min(prices),
        "max_available_price": max(prices),
    }


@router.get("/search", response_model=List[ProductResponse], summary="Search/recommend products (search_products)")
def search_products(
    query: Optional[str] = Query(None, description="Search query string e.g. 'shoes' or 'headphones'"),
    max_price: Optional[float] = Query(None, description="Maximum budget price e.g. 2000.0"),
    min_price: Optional[float] = Query(None, description="Minimum budget price"),
    category: Optional[str] = Query(None, description="Category filter e.g. Electronics, Footwear, Fashion, Home"),
    subcategory: Optional[str] = Query(None, description="Subcategory filter"),
    brand: Optional[str] = Query(None, description="Brand filter"),
    sort: str = Query("relevance", description="Sort order: relevance, price_asc, price_desc, rating_desc"),
    db: Session = Depends(get_db),
    api_key: str = Security(verify_api_key)
):
    """
    Search product catalog with optional query text, price budget, and category filters (GET query params).
    Used by AI Assistant: search_products tool function.
    """
    start_time = time.time()
    results = execute_catalog_search(
        db=db,
        query=query,
        max_price=max_price,
        min_price=min_price,
        category=category,
        subcategory=subcategory,
        brand=brand,
        sort=sort,
    )

    log_api_call(
        db=db,
        function_called="search_products",
        intent="Product Recommendation",
        api_result={"query": query, "max_price": max_price, "category": category, "count": len(results)},
        success=True,
        response_time_ms=(time.time() - start_time) * 1000
    )

    return results


@router.post("/search", response_model=List[ProductResponse], summary="Search products via JSON body (search_products_post)")
def search_products_post(
    payload: ProductSearchRequest,
    db: Session = Depends(get_db),
    api_key: str = Security(verify_api_key)
):
    """
    Search product catalog using JSON body request payload.
    Used by AI Assistant: search_products tool function.
    """
    start_time = time.time()
    results = execute_catalog_search(
        db=db,
        query=payload.query,
        max_price=payload.max_price,
        min_price=payload.min_price,
        category=payload.category,
        subcategory=payload.subcategory,
        brand=payload.brand,
    )

    log_api_call(
        db=db,
        function_called="search_products",
        intent="Product Recommendation",
        api_result={"query": payload.query, "max_price": payload.max_price, "category": payload.category, "count": len(results)},
        success=True,
        response_time_ms=(time.time() - start_time) * 1000
    )

    return results


@router.get("/{product_id}/related", response_model=List[ProductResponse], summary="Get related products")
def get_related_products(product_id: str, limit: int = Query(4, ge=1, le=12), db: Session = Depends(get_db)):
    """Retrieve related products from the same category."""
    product = db.query(Product).filter(Product.product_id == product_id.upper()).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {product_id} not found."
        )
    related = (
        db.query(Product)
        .filter(
            Product.category == product.category,
            Product.product_id != product.product_id,
            Product.is_active == True,
        )
        .order_by(Product.rating.desc(), Product.product_id.asc())
        .limit(limit)
        .all()
    )
    return related


@router.post("/{product_id}/view", summary="Record a product view for real trending analytics")
def record_product_view(
    product_id: str,
    current_customer: Optional[Customer] = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    pid = product_id.strip().upper()
    product = db.query(Product).filter(Product.product_id == pid, Product.is_active == True).first()
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {pid} not found.")
    db.add(ProductView(product_id=pid, customer_id=current_customer.customer_id if current_customer else None))
    db.commit()
    return {"success": True, "product_id": pid}


@router.get("/{product_id}", response_model=ProductResponse, summary="Get product details")
def get_product(product_id: str, db: Session = Depends(get_db)):
    """Retrieve details for a specific product by product_id."""
    product = db.query(Product).filter(Product.product_id == product_id.upper(), Product.is_active == True).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product {product_id} not found.",
        )
    return product
