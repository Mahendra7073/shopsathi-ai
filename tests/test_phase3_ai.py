import os
import uuid
from types import SimpleNamespace

from app.core.rate_limit import reset_rate_limits
from app.services import gemini_service


def _register_customer(client, prefix="aiuser"):
    email = f"{prefix}_{uuid.uuid4().hex[:8]}@shopsathi.test"
    res = client.post(
        "/auth/register",
        json={"name": f"Test {prefix}", "email": email, "phone": "9876543210", "password": "Password@123"},
    )
    assert res.status_code == 201
    data = res.json()
    return data["customer"], {"Authorization": f"Bearer {data['access_token']}"}


def _login_admin(client):
    pw = os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")
    res = client.post("/auth/login", json={"identifier": "admin@shopsathi.ai", "password": pw})
    assert res.status_code == 200
    data = res.json()
    return data["customer"], {"Authorization": f"Bearer {data['access_token']}"}


def _login_cust101(client):
    pw = os.getenv("DEMO_CUSTOMER_PASSWORD", "ShopSathi@123")
    res = client.post("/auth/login", json={"identifier": "mahendra.gurjar@shopsathi.ai", "password": pw})
    assert res.status_code == 200
    data = res.json()
    return data["customer"], {"Authorization": f"Bearer {data['access_token']}"}


def test_ai_status_and_missing_api_key_fallback(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")
    monkeypatch.setenv("AI_ENABLED", "true")
    monkeypatch.setenv("GEMINI_MODEL", "gemini-2.5-flash")

    status_res = client.get("/ai/status")
    assert status_res.status_code == 200
    sdata = status_res.json()
    assert sdata["ai_enabled"] is True
    assert sdata["gemini_configured"] is False
    assert sdata["model"] == "gemini-2.5-flash"
    assert sdata["sdk"] == "google-genai"
    assert "api_key" not in str(sdata).lower()

    chat_res = client.post(
        "/ai/chat",
        json={"message": "I need running shoes under ₹3,000"},
        headers={"X-AI-Session": "sess-fallback-1"},
    )
    assert chat_res.status_code == 200
    cdata = chat_res.json()
    assert cdata["used_gemini"] is False
    assert cdata["fallback_used"] is True
    assert cdata["fallback_reason"] == "missing_api_key"
    assert len(cdata["products"]) > 0
    assert all(p["price"] <= 3000 and p["category"] == "Footwear" for p in cdata["products"])


def test_gemini_timeout_and_quota_error_graceful_fallback(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "fake_key_for_mock_test")
    monkeypatch.setenv("AI_ENABLED", "true")
    monkeypatch.setenv("AI_TIMEOUT_SECONDS", "2")

    class TimeoutClient:
        def __init__(self, **kwargs):
            self.models = SimpleNamespace(
                generate_content=lambda **kw: (_ for _ in ()).throw(TimeoutError("Request timed out"))
            )

    monkeypatch.setattr(gemini_service.genai, "Client", TimeoutClient)
    res_timeout = client.post(
        "/ai/chat",
        json={"message": "Show budget headphones under 5000"},
        headers={"X-AI-Session": "sess-timeout"},
    )
    assert res_timeout.status_code == 200
    tjson = res_timeout.json()
    assert tjson["used_gemini"] is False
    assert tjson["fallback_reason"] == "timeout"
    assert len(tjson["products"]) > 0

    class QuotaClient:
        def __init__(self, **kwargs):
            self.models = SimpleNamespace(
                generate_content=lambda **kw: (_ for _ in ()).throw(RuntimeError("429 RESOURCE_EXHAUSTED quota exceeded"))
            )

    monkeypatch.setattr(gemini_service.genai, "Client", QuotaClient)
    res_quota = client.post(
        "/ai/chat",
        json={"message": "5000 ke andar achhe headphones dikhao"},
        headers={"X-AI-Session": "sess-quota"},
    )
    assert res_quota.status_code == 200
    qjson = res_quota.json()
    assert qjson["used_gemini"] is False
    assert qjson["fallback_reason"] == "rate_limit"
    assert qjson["language"] == "hinglish"
    assert len(qjson["products"]) > 0


def test_mocked_gemini_grounded_chat_and_multilingual_queries(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "fake_key_for_mock_test")
    monkeypatch.setenv("AI_ENABLED", "true")

    def fake_generate_content(model, contents, config):
        if config.response_mime_type == "application/json":
            return SimpleNamespace(
                text='{"intent": "product_search", "language": "hinglish", "category": "Electronics", "max_price": 5000, "keywords": "headphones", "follow_up_needed": false}'
            )
        return SimpleNamespace(
            text="Aapke ₹5,000 budget me AirPro Wireless Noise-Cancelling Headphones (PRD101 - ₹4,999) best in-stock match hai!"
        )

    class MockClient:
        def __init__(self, **kwargs):
            self.models = SimpleNamespace(generate_content=fake_generate_content)

    monkeypatch.setattr(gemini_service.genai, "Client", MockClient)

    res = client.post(
        "/ai/chat",
        json={"message": "5000 ke andar achhe headphones dikhao"},
        headers={"X-AI-Session": "sess-gem-1"},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["used_gemini"] is True
    assert data["language"] == "hinglish"
    assert any(p["product_id"] == "PRD101" for p in data["products"])

    # Multilingual follow-up comparison using conversation memory
    comp_res = client.post(
        "/ai/chat",
        json={
            "message": "Compare PRD101 vs PRD113",
            "conversation_id": data["conversation_id"],
        },
        headers={"X-AI-Session": "sess-gem-1"},
    )
    assert comp_res.status_code == 200
    cdata = comp_res.json()
    assert cdata["intent"] == "compare"
    assert cdata["comparison"] is not None
    assert len(cdata["comparison"]["products"]) == 2


def test_recommendations_comparison_and_invalid_product_ids(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")

    # Budget recommendation
    rec = client.post(
        "/ai/recommendations",
        json={"mode": "budget", "category": "Electronics", "max_price": 3500, "limit": 5},
    )
    assert rec.status_code == 200
    items = rec.json()["items"]
    assert len(items) > 0
    assert all(p["price"] <= 3500 and p["category"] == "Electronics" for p in items)

    # Unsupported catalog gap (laptop / smartphone) handled honestly
    laptop = client.post("/ai/chat", json={"message": "Suggest a laptop for programming under 5000"})
    assert laptop.status_code == 200
    assert "laptops" in laptop.json()["reply"].lower() or "keyboard" in laptop.json()["reply"].lower()

    # Valid product comparison
    comp = client.post("/ai/compare", json={"product_ids": ["PRD101", "PRD113"]})
    assert comp.status_code == 200
    comp_data = comp.json()
    assert len(comp_data["products"]) == 2
    assert "highlights" in comp_data

    # Invalid product IDs rejected cleanly
    bad_comp = client.post("/ai/compare", json={"product_ids": ["PRD101", "PRD9999"]})
    assert bad_comp.status_code == 404

    too_few = client.post("/ai/compare", json={"product_ids": ["PRD101"]})
    assert too_few.status_code == 422

    # Frequently bought together honest unavailable when no co-occurrences
    fbt = client.get("/ai/frequently-bought-together/PRD180")
    assert fbt.status_code == 200
    assert fbt.json()["available"] is False


def test_conversation_isolation_and_clearing(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")

    _, headers1 = _register_customer(client, "convuser1")
    _, headers2 = _register_customer(client, "convuser2")

    c1 = client.post("/ai/chat", json={"message": "Show running shoes under 2500"}, headers=headers1)
    assert c1.status_code == 200
    conv_id = c1.json()["conversation_id"]

    # Owner can list & read conversation
    list1 = client.get("/ai/conversations", headers=headers1)
    assert list1.status_code == 200
    assert any(c["conversation_id"] == conv_id for c in list1.json())

    get1 = client.get(f"/ai/conversations/{conv_id}", headers=headers1)
    assert get1.status_code == 200
    assert len(get1.json()["messages"]) == 2

    # Another customer CANNOT list, read, continue, or delete owner's conversation
    list2 = client.get("/ai/conversations", headers=headers2)
    assert list2.status_code == 200
    assert all(c["conversation_id"] != conv_id for c in list2.json())

    assert client.get(f"/ai/conversations/{conv_id}", headers=headers2).status_code == 403
    assert client.post("/ai/chat", json={"message": "Hello", "conversation_id": conv_id}, headers=headers2).status_code == 403
    assert client.delete(f"/ai/conversations/{conv_id}", headers=headers2).status_code == 403

    # Owner can clear conversation
    del1 = client.delete(f"/ai/conversations/{conv_id}", headers=headers1)
    assert del1.status_code == 200
    assert client.get(f"/ai/conversations/{conv_id}", headers=headers1).status_code == 404


def test_ai_order_queries_require_auth_and_enforce_ownership(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")

    # Unauthenticated order query blocked
    unauth = client.post("/ai/chat", json={"message": "Where is my order ORD1001?"}, headers={"X-AI-Session": "anon1"})
    assert unauth.status_code == 200
    assert unauth.json()["intent"] == "auth_required"

    # Authenticated CUST101 can track ORD1001
    _, cust101_headers = _login_cust101(client)
    own_res = client.post("/ai/chat", json={"message": "Mera order ORD1001 kaha tak pahuncha?"}, headers=cust101_headers)
    assert own_res.status_code == 200
    assert "ORD1001" in own_res.json()["reply"]

    # CUST101 cannot access CUST102's order ORD1002 through AI
    cross_res = client.post("/ai/chat", json={"message": "Check order ORD1002 status"}, headers=cust101_headers)
    assert cross_res.status_code == 200
    assert cross_res.json()["intent"] == "access_restricted"


def test_ai_rate_limiting_and_admin_insights_protection(client, monkeypatch):
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")
    monkeypatch.setenv("AI_RATE_LIMIT_PER_MINUTE", "3")

    for idx in range(3):
        r = client.post("/ai/chat", json={"message": f"Hi {idx}"}, headers={"X-AI-Session": "rate-test"})
        assert r.status_code == 200

    blocked = client.post("/ai/chat", json={"message": "Hi 4"}, headers={"X-AI-Session": "rate-test"})
    assert blocked.status_code == 429
    reset_rate_limits()

    # Record a real view and check admin AI insights authorization
    view_res = client.post("/products/PRD101/view")
    assert view_res.status_code == 200

    _, cust_headers = _register_customer(client, "nonadmin_ai")
    _, admin_headers = _login_admin(client)

    assert client.get("/admin/ai/insights").status_code == 401
    assert client.get("/admin/ai/insights", headers=cust_headers).status_code == 403

    admin_res = client.get("/admin/ai/insights", headers=admin_headers)
    assert admin_res.status_code == 200
    ins = admin_res.json()
    assert len(ins["most_purchased"]) > 0
    assert any(v["product_id"] == "PRD101" and v["views"] >= 1 for v in ins["most_viewed"])
    assert len(ins["category_demand"]) > 0
    assert "executive_summary" in ins


def test_recommendations_query_and_chat_deterministic_fallback_without_gemini(client, monkeypatch):
    """Regression: /ai/recommendations returns 'items' and /ai/chat returns 'products' even when Gemini is unavailable."""
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "")
    monkeypatch.setenv("AI_ENABLED", "true")

    rec = client.post("/ai/recommendations", json={"query": "headphones under 5000", "limit": 3})
    assert rec.status_code == 200
    rec_data = rec.json()
    items = rec_data.get("items", [])
    assert 1 <= len(items) <= 3
    assert all(p["category"] == "Electronics" and p["price"] <= 5000 and p["stock"] > 0 for p in items)

    chat = client.post(
        "/ai/chat",
        json={"message": "headphones under 5000", "use_gemini": True},
        headers={"X-AI-Session": "sess-fallback-reg"},
    )
    assert chat.status_code == 200
    chat_data = chat.json()
    assert chat_data["used_gemini"] is False
    assert chat_data["fallback_used"] is True
    assert len(chat_data["products"]) >= 1
    assert all(p["price"] <= 5000 and p["stock"] > 0 for p in chat_data["products"])


def test_ai_chat_gemini_success_and_error_fallback(client, monkeypatch):
    """Regression: /ai/chat uses grounded DB products on both Gemini success and Gemini SDK error fallback."""
    reset_rate_limits()
    monkeypatch.setenv("GEMINI_API_KEY", "fake_key_for_regression")
    monkeypatch.setenv("AI_ENABLED", "true")

    def fake_generate_content(model, contents, config):
        if config.response_mime_type == "application/json":
            return SimpleNamespace(
                text='{"intent": "product_search", "language": "en", "category": "Electronics", "max_price": 5000, "keywords": "headphones", "follow_up_needed": false}'
            )
        return SimpleNamespace(
            text="Here are top in-stock headphones under ₹5,000 from the ShopSathi catalog."
        )

    class SuccessClient:
        def __init__(self, **kwargs):
            self.models = SimpleNamespace(generate_content=fake_generate_content)

    monkeypatch.setattr(gemini_service.genai, "Client", SuccessClient)
    ok_res = client.post(
        "/ai/chat",
        json={"message": "headphones under 5000", "use_gemini": True},
        headers={"X-AI-Session": "sess-gem-ok"},
    )
    assert ok_res.status_code == 200
    ok_data = ok_res.json()
    assert ok_data["used_gemini"] is True
    assert ok_data["fallback_used"] is False
    assert len(ok_data["products"]) >= 1
    assert all(p["price"] <= 5000 and p["stock"] > 0 for p in ok_data["products"])

    class FailingClient:
        def __init__(self, **kwargs):
            def boom(*args, **kwargs):
                raise RuntimeError("429 quota exceeded")
            self.models = SimpleNamespace(generate_content=boom)

    monkeypatch.setattr(gemini_service.genai, "Client", FailingClient)
    fb_res = client.post(
        "/ai/chat",
        json={"message": "headphones under 5000", "use_gemini": True},
        headers={"X-AI-Session": "sess-gem-err"},
    )
    assert fb_res.status_code == 200
    fb_data = fb_res.json()
    assert fb_data["used_gemini"] is False
    assert fb_data["fallback_used"] is True
    assert len(fb_data["products"]) >= 1
    assert "fake_key_for_regression" not in fb_data["reply"]
