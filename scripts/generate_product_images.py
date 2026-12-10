"""
Generates crisp, locally-hosted SVG product illustrations for all 100 catalog products,
6 category cards, hero storefront banner, AI banner, and fallback placeholder.
"""
import hashlib
import os
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT_DIR))

from app.services.catalog_seed import get_100_catalog_products, CATEGORY_METADATA, slugify

IMG_ROOT = ROOT_DIR / "app" / "static" / "images"
PRODUCTS_DIR = IMG_ROOT / "products"
CATEGORIES_DIR = IMG_ROOT / "categories"

PALETTES = [
    ("#2563EB", "#DBEAFE", "#0F172A", "#06B6D4"),
    ("#0F172A", "#E2E8F0", "#2563EB", "#38BDF8"),
    ("#0891B2", "#CFFAFE", "#0F172A", "#2563EB"),
    ("#1D4ED8", "#EFF6FF", "#1E293B", "#22D3EE"),
    ("#334155", "#F1F5F9", "#0F172A", "#3B82F6"),
    ("#0369A1", "#E0F2FE", "#0F172A", "#06B6D4"),
    ("#1E40AF", "#DBEAFE", "#0F172A", "#F59E0B"),
    ("#0E7490", "#ECFEFF", "#1E293B", "#10B981"),
]


def _pick_palette(pid: str):
    digest = int(hashlib.md5(pid.encode()).hexdigest()[:8], 16)
    return PALETTES[digest % len(PALETTES)]


def _shape_for_product(name: str, subcat: str, category: str, p1: str, bg: str, dark: str, acc: str) -> str:
    text = f"{name} {subcat}".lower()

    # Electronics
    if "headphone" in text:
        return f"""
        <path d="M115 215 C115 120, 285 120, 285 215" stroke="{dark}" stroke-width="18" fill="none" stroke-linecap="round"/>
        <path d="M130 210 C130 138, 270 138, 270 210" stroke="{p1}" stroke-width="8" fill="none" stroke-linecap="round"/>
        <rect x="92" y="198" width="42" height="76" rx="18" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="266" y="198" width="42" height="76" rx="18" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="122" y="208" width="16" height="56" rx="8" fill="{dark}"/>
        <rect x="262" y="208" width="16" height="56" rx="8" fill="{dark}"/>
        <circle cx="113" cy="236" r="6" fill="{acc}"/>
        <circle cx="287" cy="236" r="6" fill="{acc}"/>"""
    if "earbud" in text or "tws" in text:
        return f"""
        <rect x="135" y="155" width="130" height="125" rx="34" fill="{dark}" stroke="{p1}" stroke-width="4"/>
        <line x1="135" y1="205" x2="265" y2="205" stroke="{acc}" stroke-width="3"/>
        <rect x="155" y="120" width="28" height="65" rx="14" fill="{p1}"/>
        <rect x="217" y="120" width="28" height="65" rx="14" fill="{p1}"/>
        <circle cx="169" cy="135" r="16" fill="#FFFFFF" stroke="{dark}" stroke-width="4"/>
        <circle cx="231" cy="135" r="16" fill="#FFFFFF" stroke="{dark}" stroke-width="4"/>
        <circle cx="200" cy="242" r="5" fill="{acc}"/>"""
    if "smartwatch" in text or "fitness band" in text or "smart band" in text:
        return f"""
        <rect x="168" y="88" width="64" height="52" rx="10" fill="{dark}"/>
        <rect x="168" y="260" width="64" height="52" rx="10" fill="{dark}"/>
        <rect x="136" y="130" width="128" height="140" rx="32" fill="{p1}" stroke="{dark}" stroke-width="5"/>
        <rect x="150" y="144" width="100" height="112" rx="22" fill="{dark}"/>
        <circle cx="200" cy="195" r="34" stroke="{acc}" stroke-width="6" fill="none" stroke-dasharray="155 60"/>
        <text x="200" y="201" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="#FFFFFF">10:08</text>
        <rect x="266" y="175" width="10" height="28" rx="4" fill="{dark}"/>"""
    if "speaker" in text or "soundbar" in text:
        if "soundbar" in text:
            return f"""
            <rect x="70" y="175" width="260" height="58" rx="16" fill="{dark}" stroke="{p1}" stroke-width="4"/>
            <circle cx="115" cy="204" r="18" fill="{p1}" stroke="{acc}" stroke-width="3"/>
            <circle cx="200" cy="204" r="18" fill="{p1}" stroke="{acc}" stroke-width="3"/>
            <circle cx="285" cy="204" r="18" fill="{p1}" stroke="{acc}" stroke-width="3"/>"""
        return f"""
        <rect x="138" y="105" width="124" height="190" rx="28" fill="{dark}" stroke="{p1}" stroke-width="5"/>
        <circle cx="200" cy="165" r="36" fill="{p1}" stroke="{acc}" stroke-width="4"/>
        <circle cx="200" cy="165" r="14" fill="{dark}"/>
        <circle cx="200" cy="245" r="24" fill="{p1}" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>"""
    if "keyboard" in text:
        return f"""
        <rect x="64" y="145" width="272" height="110" rx="14" fill="{dark}" stroke="{p1}" stroke-width="4"/>
        <rect x="80" y="160" width="240" height="80" rx="8" fill="#1E293B"/>
        <g fill="{bg}">
          <rect x="88" y="168" width="22" height="16" rx="3"/><rect x="114" y="168" width="22" height="16" rx="3"/>
          <rect x="140" y="168" width="22" height="16" rx="3"/><rect x="166" y="168" width="22" height="16" rx="3"/>
          <rect x="192" y="168" width="22" height="16" rx="3"/><rect x="218" y="168" width="22" height="16" rx="3"/>
          <rect x="244" y="168" width="22" height="16" rx="3"/><rect x="270" y="168" width="42" height="16" rx="3"/>
          <rect x="88" y="190" width="32" height="16" rx="3"/><rect x="124" y="190" width="22" height="16" rx="3"/>
          <rect x="150" y="190" width="22" height="16" rx="3"/><rect x="176" y="190" width="22" height="16" rx="3"/>
          <rect x="202" y="190" width="22" height="16" rx="3"/><rect x="228" y="190" width="22" height="16" rx="3"/>
          <rect x="254" y="190" width="58" height="16" rx="3"/>
          <rect x="88" y="212" width="38" height="16" rx="3"/><rect x="130" y="212" width="110" height="16" rx="3" fill="{acc}"/>
          <rect x="244" y="212" width="68" height="16" rx="3" fill="{p1}"/>
        </g>"""
    if "mouse" in text:
        return f"""
        <rect x="145" y="108" width="110" height="184" rx="55" fill="{p1}" stroke="{dark}" stroke-width="5"/>
        <line x1="200" y1="108" x2="200" y2="188" stroke="{dark}" stroke-width="4"/>
        <line x1="145" y1="188" x2="255" y2="188" stroke="{dark}" stroke-width="3"/>
        <rect x="192" y="132" width="16" height="36" rx="8" fill="{acc}"/>"""
    if "power bank" in text or "charger" in text:
        return f"""
        <rect x="135" y="105" width="130" height="190" rx="22" fill="{dark}" stroke="{p1}" stroke-width="5"/>
        <rect x="155" y="125" width="90" height="34" rx="8" fill="#1E293B"/>
        <path d="M206 184 L182 222 L202 222 L194 256 L222 214 L202 214 Z" fill="{acc}"/>
        <circle cx="176" cy="142" r="4" fill="#10B981"/><circle cx="192" cy="142" r="4" fill="#10B981"/>
        <circle cx="208" cy="142" r="4" fill="#10B981"/><circle cx="224" cy="142" r="4" fill="{acc}"/>"""
    if "webcam" in text:
        return f"""
        <rect x="98" y="142" width="204" height="92" rx="22" fill="{dark}" stroke="{p1}" stroke-width="4"/>
        <circle cx="200" cy="188" r="34" fill="#1E293B" stroke="{acc}" stroke-width="5"/>
        <circle cx="200" cy="188" r="16" fill="{p1}"/>
        <circle cx="206" cy="182" r="5" fill="#FFFFFF"/>
        <path d="M150 234 L125 276 L275 276 L250 234 Z" fill="{p1}"/>"""
    if "hub" in text or "enclosure" in text or "screen guard" in text:
        return f"""
        <rect x="92" y="158" width="216" height="84" rx="16" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="114" y="185" width="32" height="18" rx="4" fill="{dark}"/>
        <rect x="158" y="185" width="32" height="18" rx="4" fill="{dark}"/>
        <rect x="202" y="185" width="32" height="18" rx="4" fill="{dark}"/>
        <rect x="248" y="187" width="34" height="14" rx="7" fill="{acc}"/>
        <path d="M92 200 C60 200, 60 140, 95 140" stroke="{dark}" stroke-width="8" fill="none" stroke-linecap="round"/>"""

    # Fashion
    if "shirt" in text or "polo" in text or "kurta" in text:
        is_kurta = "kurta" in text
        bottom_y = 308 if is_kurta else 285
        return f"""
        <path d="M145 105 L100 135 L78 195 L118 210 L132 168 L132 {bottom_y} L268 {bottom_y} L268 168 L282 210 L322 195 L300 135 L255 105 L226 120 L174 120 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M174 120 L200 152 L226 120" fill="none" stroke="#FFFFFF" stroke-width="4"/>
        <line x1="200" y1="152" x2="200" y2="230" stroke="{acc}" stroke-width="3"/>
        <circle cx="200" cy="170" r="3" fill="#FFFFFF"/><circle cx="200" cy="192" r="3" fill="#FFFFFF"/>"""
    if "hoodie" in text:
        return f"""
        <path d="M155 110 C155 82, 245 82, 245 110 L295 138 L322 212 L282 226 L266 174 L266 294 L134 294 L134 174 L118 226 L78 212 L105 138 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M168 112 C180 142, 220 142, 232 112" fill="{dark}"/>
        <rect x="160" y="220" width="80" height="44" rx="10" fill="{dark}" opacity="0.25"/>
        <line x1="200" y1="138" x2="200" y2="294" stroke="{acc}" stroke-width="3"/>"""
    if "jeans" in text or "chinos" in text:
        return f"""
        <path d="M135 102 L265 102 L282 296 L224 296 L200 185 L176 296 L118 296 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <line x1="135" y1="126" x2="265" y2="126" stroke="{acc}" stroke-width="4"/>
        <line x1="200" y1="102" x2="200" y2="152" stroke="{dark}" stroke-width="3"/>"""
    if "backpack" in text or "bag" in text:
        return f"""
        <path d="M165 112 C165 86, 235 86, 235 112" stroke="{dark}" stroke-width="10" fill="none"/>
        <rect x="122" y="114" width="156" height="184" rx="34" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="142" y="186" width="116" height="86" rx="18" fill="{dark}" opacity="0.22" stroke="#FFFFFF" stroke-width="2"/>
        <line x1="150" y1="156" x2="250" y2="156" stroke="{acc}" stroke-width="5" stroke-linecap="round"/>"""
    if "sunglass" in text:
        return f"""
        <rect x="74" y="156" width="106" height="72" rx="24" fill="{dark}" stroke="{p1}" stroke-width="5"/>
        <rect x="220" y="156" width="106" height="72" rx="24" fill="{dark}" stroke="{p1}" stroke-width="5"/>
        <path d="M180 176 Q200 162 220 176" stroke="{p1}" stroke-width="6" fill="none"/>
        <line x1="92" y1="176" x2="126" y2="210" stroke="{acc}" stroke-width="4" stroke-linecap="round"/>
        <line x1="238" y1="176" x2="272" y2="210" stroke="{acc}" stroke-width="4" stroke-linecap="round"/>"""
    if "socks" in text:
        return f"""
        <path d="M140 110 L195 110 L195 215 L252 252 C268 264, 256 294, 232 288 L145 256 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="140" y="110" width="55" height="24" fill="{acc}"/>"""

    # Footwear
    if category == "Footwear":
        if "slide" in text:
            return f"""
            <path d="M74 226 C74 206, 130 206, 200 206 C276 206, 326 218, 326 240 C326 260, 270 264, 195 264 C112 264, 74 252, 74 226 Z" fill="{dark}"/>
            <path d="M140 162 C195 152, 240 162, 250 212 L132 212 Z" fill="{p1}" stroke="{acc}" stroke-width="4"/>"""
        return f"""
        <path d="M84 236 L98 158 L148 164 C172 192, 208 196, 248 202 C292 208, 318 224, 318 244 L318 262 L84 262 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M78 256 L322 256 L316 276 C240 282, 145 282, 82 274 Z" fill="#FFFFFF" stroke="{dark}" stroke-width="4"/>
        <path d="M168 188 L196 174 M186 196 L214 182" stroke="{acc}" stroke-width="5" stroke-linecap="round"/>"""

    # Home & Kitchen
    if "bottle" in text or "flask" in text or "shaker" in text:
        return f"""
        <rect x="172" y="88" width="56" height="28" rx="8" fill="{dark}"/>
        <path d="M162 118 L238 118 L248 148 L248 292 C248 302, 238 308, 226 308 L174 308 C162 308, 152 302, 152 292 L152 148 Z" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="152" y="188" width="96" height="36" fill="{acc}" opacity="0.85"/>"""
    if "kettle" in text or "french press" in text or "frother" in text:
        return f"""
        <path d="M135 128 L255 128 L268 278 L122 278 Z" fill="{p1}" stroke="{dark}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M258 152 C298 152, 298 240, 264 240" stroke="{dark}" stroke-width="12" fill="none" stroke-linecap="round"/>
        <rect x="115" y="278" width="160" height="18" rx="8" fill="{dark}"/>
        <rect x="165" y="108" width="60" height="20" rx="6" fill="{acc}"/>"""
    if "air fryer" in text or "sandwich" in text:
        return f"""
        <rect x="115" y="110" width="170" height="185" rx="34" fill="{dark}" stroke="{p1}" stroke-width="5"/>
        <rect x="142" y="130" width="116" height="34" rx="10" fill="{p1}"/>
        <rect x="135" y="206" width="130" height="68" rx="14" fill="#1E293B" stroke="{acc}" stroke-width="3"/>
        <rect x="180" y="228" width="40" height="12" rx="6" fill="{acc}"/>"""
    if "lamp" in text or "diffuser" in text:
        return f"""
        <rect x="142" y="268" width="116" height="22" rx="11" fill="{dark}"/>
        <path d="M200 268 L200 185 L145 135" stroke="{p1}" stroke-width="10" fill="none" stroke-linecap="round"/>
        <polygon points="115,148 185,112 202,138 132,174" fill="{acc}" stroke="{dark}" stroke-width="4"/>
        <circle cx="165" cy="158" r="14" fill="#FEF08A"/>"""
    if "pillow" in text or "bedsheet" in text or "comforter" in text:
        return f"""
        <rect x="76" y="140" width="248" height="124" rx="28" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <path d="M96 158 Q200 182 304 158" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.65"/>
        <path d="M96 244 Q200 220 304 244" stroke="{acc}" stroke-width="4" fill="none"/>"""
    if "lunch" in text or "jar" in text or "tray" in text:
        return f"""
        <rect x="108" y="138" width="184" height="52" rx="12" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="108" y="196" width="184" height="52" rx="12" fill="{acc}" stroke="{dark}" stroke-width="4"/>
        <rect x="108" y="254" width="184" height="34" rx="10" fill="{dark}"/>"""

    # Beauty & Personal Care
    if "trimmer" in text or "toothbrush" in text or "straightener" in text or "groom" in text:
        return f"""
        <rect x="174" y="102" width="52" height="38" rx="8" fill="{acc}" stroke="{dark}" stroke-width="4"/>
        <rect x="166" y="140" width="68" height="156" rx="22" fill="{dark}" stroke="{p1}" stroke-width="4"/>
        <circle cx="200" cy="196" r="12" fill="{p1}"/>
        <line x1="184" y1="102" x2="184" y2="88" stroke="{dark}" stroke-width="4"/>
        <line x1="200" y1="102" x2="200" y2="88" stroke="{dark}" stroke-width="4"/>
        <line x1="216" y1="102" x2="216" y2="88" stroke="{dark}" stroke-width="4"/>"""
    if "dryer" in text:
        return f"""
        <rect x="98" y="122" width="175" height="72" rx="34" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="195" y="185" width="38" height="105" rx="14" fill="{dark}"/>
        <circle cx="136" cy="158" r="18" fill="{acc}"/>"""
    if category == "Beauty & Personal Care":
        return f"""
        <rect x="178" y="96" width="44" height="36" rx="8" fill="{dark}"/>
        <rect x="148" y="132" width="104" height="164" rx="24" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="162" y="172" width="76" height="84" rx="12" fill="#FFFFFF" opacity="0.92"/>
        <circle cx="200" cy="214" r="18" fill="{acc}"/>"""

    # Sports & Fitness
    if "yoga" in text or "foam roller" in text:
        return f"""
        <rect x="86" y="160" width="228" height="78" rx="39" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <ellipse cx="122" cy="199" rx="22" ry="39" fill="{acc}" stroke="{dark}" stroke-width="4"/>
        <ellipse cx="122" cy="199" rx="10" ry="18" fill="{dark}"/>"""
    if "dumbbell" in text or "kettlebell" in text or "ab roller" in text or "pull-up" in text:
        return f"""
        <rect x="128" y="184" width="144" height="28" rx="8" fill="{dark}"/>
        <rect x="92" y="142" width="44" height="112" rx="12" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="264" y="142" width="44" height="112" rx="12" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <rect x="104" y="156" width="20" height="84" rx="6" fill="{acc}"/>
        <rect x="276" y="156" width="20" height="84" rx="6" fill="{acc}"/>"""
    if "cricket" in text or "badminton" in text or "shuttle" in text:
        return f"""
        <rect x="176" y="92" width="48" height="136" rx="10" fill="#F59E0B" stroke="{dark}" stroke-width="4"/>
        <rect x="190" y="228" width="20" height="72" rx="8" fill="{p1}" stroke="{dark}" stroke-width="4"/>
        <circle cx="255" cy="252" r="24" fill="#DC2626" stroke="{dark}" stroke-width="3"/>"""
    if "football" in text:
        return f"""
        <circle cx="200" cy="200" r="88" fill="#FFFFFF" stroke="{dark}" stroke-width="5"/>
        <polygon points="200,158 232,182 220,220 180,220 168,182" fill="{dark}"/>
        <circle cx="200" cy="200" r="88" fill="none" stroke="{p1}" stroke-width="3" stroke-dasharray="14 10"/>"""

    # Default Sports / General gear
    return f"""
    <circle cx="200" cy="200" r="76" fill="{p1}" stroke="{dark}" stroke-width="5"/>
    <circle cx="200" cy="200" r="46" fill="{acc}" opacity="0.85"/>
    <path d="M168 200 L192 224 L238 174" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>"""


def build_product_svg(product: dict) -> str:
    pid = product["product_id"]
    p1, bg, dark, acc = _pick_palette(pid)
    shape = _shape_for_product(
        product["name"],
        product.get("subcategory") or "",
        product["category"],
        p1,
        bg,
        dark,
        acc,
    )
    brand = (product.get("brand") or "ShopSathi").replace("&", "&amp;")
    subcat = (product.get("subcategory") or product["category"]).replace("&", "&amp;")

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <radialGradient id="g_{pid}" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="{bg}"/>
    </radialGradient>
  </defs>
  <rect width="400" height="400" rx="24" fill="url(#g_{pid})"/>
  <circle cx="200" cy="200" r="136" fill="#FFFFFF" opacity="0.55"/>
  {shape}
  <text x="200" y="366" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="600" fill="{dark}" opacity="0.65">{subcat.upper()}</text>
</svg>
"""


def build_category_svg(meta: dict) -> str:
    slug = meta["slug"]
    title = meta["display_name"].replace("&", "&amp;")
    p1, bg, dark, acc = _pick_palette(slug)
    shape = _shape_for_product(meta["display_name"], meta["tagline"], meta["name"], p1, bg, dark, acc)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <rect width="400" height="400" rx="28" fill="{bg}"/>
  <circle cx="200" cy="190" r="128" fill="#FFFFFF"/>
  {shape}
  <text x="200" y="358" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="18" font-weight="700" fill="{dark}">{title}</text>
</svg>
"""


def build_hero_svg() -> str:
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="55%" stop-color="#1E3A8A"/>
      <stop offset="100%" stop-color="#0891B2"/>
    </linearGradient>
  </defs>
  <rect width="640" height="420" rx="28" fill="url(#heroBg)"/>
  <circle cx="520" cy="95" r="140" fill="#06B6D4" opacity="0.16"/>
  <circle cx="140" cy="360" r="120" fill="#2563EB" opacity="0.24"/>
  <!-- Shopping Bag Showcase -->
  <rect x="210" y="110" width="220" height="225" rx="26" fill="#FFFFFF" opacity="0.96"/>
  <path d="M272 110 C272 58, 368 58, 368 110" stroke="#06B6D4" stroke-width="14" fill="none" stroke-linecap="round"/>
  <circle cx="320" cy="212" r="48" fill="#EFF6FF"/>
  <path d="M320 178 L328 204 L354 212 L328 220 L320 246 L312 220 L286 212 L312 204 Z" fill="#2563EB"/>
  <!-- Floating Product Mini Cards -->
  <rect x="64" y="88" width="168" height="74" rx="16" fill="#FFFFFF"/>
  <circle cx="98" cy="125" r="20" fill="#DBEAFE"/>
  <text x="98" y="131" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#2563EB">100</text>
  <text x="128" y="120" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#0F172A">Curated Picks</text>
  <text x="128" y="138" font-family="Inter,sans-serif" font-size="11" fill="#64748B">6 Top Categories</text>

  <rect x="412" y="246" width="174" height="76" rx="16" fill="#FFFFFF"/>
  <circle cx="446" cy="284" r="20" fill="#CFFAFE"/>
  <text x="446" y="290" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#0891B2">AI</text>
  <text x="476" y="279" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#0F172A">Smart Search</text>
  <text x="476" y="297" font-family="Inter,sans-serif" font-size="11" fill="#64748B">English &amp; Hinglish</text>
</svg>
"""


def build_fallback_svg() -> str:
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <rect width="400" height="400" rx="24" fill="#F1F5F9"/>
  <rect x="130" y="125" width="140" height="150" rx="22" fill="#2563EB" opacity="0.14" stroke="#2563EB" stroke-width="4"/>
  <path d="M165 125 C165 92, 235 92, 235 125" stroke="#2563EB" stroke-width="6" fill="none" stroke-linecap="round"/>
  <text x="200" y="318" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="600" fill="#64748B">ShopSathi AI Product</text>
</svg>
"""


def main() -> None:
    PRODUCTS_DIR.mkdir(parents=True, exist_ok=True)
    CATEGORIES_DIR.mkdir(parents=True, exist_ok=True)

    products = get_100_catalog_products()
    for p in products:
        filename = f"{p['product_id'].lower()}-{slugify(p['name'])}.svg"
        (PRODUCTS_DIR / filename).write_text(build_product_svg(p), encoding="utf-8")

    for meta in CATEGORY_METADATA:
        (CATEGORIES_DIR / f"{meta['slug']}.svg").write_text(build_category_svg(meta), encoding="utf-8")

    (IMG_ROOT / "hero-storefront.svg").write_text(build_hero_svg(), encoding="utf-8")
    (IMG_ROOT / "fallback-product.svg").write_text(build_fallback_svg(), encoding="utf-8")

    print(f"Generated {len(products)} product SVGs, {len(CATEGORY_METADATA)} category SVGs, hero & fallback SVGs.")


if __name__ == "__main__":
    main()
