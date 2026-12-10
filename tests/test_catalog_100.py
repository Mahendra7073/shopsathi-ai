import os
from pathlib import Path
from app.models import Product
from app.services.seed_data import seed_db
from tests.conftest import test_engine, TestingSessionLocal


def test_catalog_has_exactly_100_unique_products(client):
    res = client.get("/products")
    assert res.status_code == 200
    data = res.json()
    assert len(data) == 100
    ids = [p["product_id"] for p in data]
    assert len(set(ids)) == 100
    expected_ids = {f"PRD{i}" for i in range(101, 201)}
    assert set(ids) == expected_ids


def test_six_category_distribution(client):
    res = client.get("/products/categories")
    assert res.status_code == 200
    cats = res.json()
    assert len(cats) == 6
    counts = {c["name"]: c["count"] for c in cats}
    assert counts == {
        "Electronics": 18,
        "Fashion": 18,
        "Footwear": 16,
        "Home": 16,
        "Beauty & Personal Care": 16,
        "Sports & Fitness": 16,
    }
    assert sum(counts.values()) == 100


def test_existing_products_prd101_to_prd106_preserved(client):
    expected = {
        "PRD101": ("AirPro Wireless Noise-Cancelling Headphones", "Electronics", 4999.0, True),
        "PRD102": ("UltraFit Pro Running Shoes", "Footwear", 1899.0, True),
        "PRD103": ("SmartWatch Active 4", "Electronics", 2499.0, True),
        "PRD104": ("Cotton Oxford Casual Shirt", "Fashion", 1299.0, True),
        "PRD105": ("Stainless Steel Insulated Water Bottle 1L", "Home", 799.0, False),
        "PRD106": ("Ergonomic Memory Foam Pillow", "Home", 1499.0, True),
    }
    for pid, (name, cat, price, returnable) in expected.items():
        res = client.get(f"/products/{pid}")
        assert res.status_code == 200
        item = res.json()
        assert item["product_id"] == pid
        assert item["name"] == name
        assert item["category"] == cat
        assert item["price"] == price
        assert item["returnable"] is returnable


def test_idempotent_seeding_no_duplicates():
    session = TestingSessionLocal()
    try:
        before_count = session.query(Product).count()
        assert before_count == 100
        # Call seed_db twice more
        seed_db(db_engine=test_engine, db_session=session)
        seed_db(db_engine=test_engine, db_session=session)
        after_count = session.query(Product).count()
        assert after_count == 100
    finally:
        session.close()


def test_all_products_have_valid_prices_mrp_stock_and_images(client):
    res = client.get("/products")
    assert res.status_code == 200
    products = res.json()
    root_dir = Path(__file__).resolve().parent.parent

    seen_images = set()
    for p in products:
        assert p["price"] > 0
        assert p["mrp"] is not None and p["mrp"] >= p["price"]
        assert p["stock"] >= 0
        assert p["rating"] is not None and 1.0 <= p["rating"] <= 5.0
        assert p["image_url"] and p["image_url"].startswith("/static/images/products/")
        assert p["image_url"] not in seen_images, f"Reused image URL: {p['image_url']}"
        seen_images.add(p["image_url"])

        disk_path = root_dir / "app" / p["image_url"].lstrip("/")
        assert disk_path.exists() and disk_path.stat().st_size > 100, f"Missing SVG: {disk_path}"

        # Also verify HTTP serving from FastAPI static mount for sample & edge items
        if p["product_id"] in ("PRD101", "PRD150", "PRD200"):
            img_res = client.get(p["image_url"])
            assert img_res.status_code == 200
            assert "svg" in img_res.headers.get("content-type", "")


def test_catalog_pagination_filtering_and_sorting(client):
    # Pagination
    p1 = client.get("/products/catalog?page=1&limit=16")
    assert p1.status_code == 200
    d1 = p1.json()
    assert d1["total"] == 100
    assert d1["total_pages"] == 7
    assert len(d1["items"]) == 16

    p7 = client.get("/products/catalog?page=7&limit=16")
    assert p7.status_code == 200
    assert len(p7.json()["items"]) == 4

    # Category alias normalization: Home & Kitchen -> Home (16)
    home_res = client.get("/products/catalog?category=Home+%26+Kitchen&limit=50")
    assert home_res.status_code == 200
    assert home_res.json()["total"] == 16

    # Price range + returnable filter
    filt_res = client.get("/products/catalog?min_price=500&max_price=2000&returnable=true&limit=50")
    assert filt_res.status_code == 200
    for item in filt_res.json()["items"]:
        assert 500 <= item["price"] <= 2000
        assert item["returnable"] is True

    # Sorting: Price Low to High
    asc_res = client.get("/products/catalog?sort=price_asc&limit=20").json()["items"]
    prices_asc = [i["price"] for i in asc_res]
    assert prices_asc == sorted(prices_asc)

    # Sorting: Price High to Low
    desc_res = client.get("/products/catalog?sort=price_desc&limit=20").json()["items"]
    prices_desc = [i["price"] for i in desc_res]
    assert prices_desc == sorted(prices_desc, reverse=True)


def test_search_hindi_tags_and_related_products(client):
    # Hindi/Hinglish tag search
    res = client.get("/products/search?query=joote")
    assert res.status_code == 200
    assert len(res.json()) >= 1
    assert any(p["category"] == "Footwear" for p in res.json())

    # Related products
    rel = client.get("/products/PRD101/related?limit=4")
    assert rel.status_code == 200
    rel_items = rel.json()
    assert len(rel_items) == 4
    assert all(p["product_id"] != "PRD101" and p["category"] == "Electronics" for p in rel_items)
