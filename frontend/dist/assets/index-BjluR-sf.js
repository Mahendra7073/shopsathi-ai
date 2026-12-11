(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&t(d)}).observe(document,{childList:!0,subtree:!0});function i(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(s){if(s.ep)return;s.ep=!0;const o=i(s);fetch(s.href,o)}})();const gt={};let lt=null;function he(e,a){gt[e]=a}function Na(){return(window.location.hash.slice(1)||"/").split("?")[0]}function Ha(e){if(gt[e])return{handler:gt[e],params:{}};for(const[a,i]of Object.entries(gt)){const t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)continue;const o={};let d=!0;for(let r=0;r<t.length;r++)if(t[r].startsWith(":"))o[t[r].slice(1)]=s[r];else if(t[r]!==s[r]){d=!1;break}if(d)return{handler:i,params:o}}return null}function Fa(e){async function a(){const i=Na(),t=Ha(i);if(lt&&(lt(),lt=null),t){const s=await t.handler(e,t.params);typeof s=="function"&&(lt=s)}else e.innerHTML=`
        <div class="container page-content">
          <div class="empty-state" style="min-height: 60vh;">
            <div class="empty-state-icon">🔍</div>
            <h3>Page Not Found</h3>
            <p>The page you're looking for doesn't exist.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: var(--space-4);">Go Home</a>
          </div>
        </div>`;window.scrollTo({top:0,behavior:"instant"})}return window.addEventListener("hashchange",a),a(),()=>window.removeEventListener("hashchange",a)}function It(e=140,a="dark"){const i=a==="light"?"#FFFFFF":"#0F172A",t=a==="light"?"#60A5FA":"#2563EB",s=a==="light"?"#60A5FA":"#2563EB";return`<svg width="${e}" height="${Math.round(e*.3)}" viewBox="0 0 480 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi AI logo">
    <g>
      <rect x="10" y="35" width="50" height="55" rx="8" stroke="${t}" stroke-width="4" fill="none"/>
      <path d="M22 35 C22 20, 48 20, 48 35" stroke="${t}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="58" r="6" fill="#06B6D4"/>
      <path d="M35 48 L35 44" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M35 72 L35 68" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M25 58 L21 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M49 58 L45 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <text x="75" y="82" font-family="Inter, sans-serif" font-weight="800" font-size="46" fill="${i}">Shop<tspan fill="${s}">Sathi</tspan> <tspan fill="#06B6D4">AI</tspan></text>
  </svg>`}function ja(e=44){return`<svg width="${e}" height="${e}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi icon">
    <rect x="8" y="18" width="48" height="38" rx="10" fill="#2563EB"/>
    <path d="M20 18 C20 6, 44 6, 44 18" stroke="#2563EB" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="7" fill="white"/>
    <path d="M32 24 L32 20" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M32 50 L32 46" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M21 35 L17 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M47 35 L43 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24 27 L21.5 24.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 43 L42.5 45.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
  </svg>`}function Fe(e=32){return`<svg width="${e}" height="${e}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="9" width="24" height="19" rx="5" fill="#2563EB"/>
    <path d="M10 9 C10 3, 22 3, 22 9" stroke="#2563EB" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="17.5" r="3.5" fill="white"/>
    <line x1="16" y1="12" x2="16" y2="10.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="16" y1="24.5" x2="16" y2="23" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="10.5" y1="17.5" x2="9" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="23" y1="17.5" x2="21.5" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`}function aa(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none"/>
  </svg>`}function ht(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>`}const sa="shopsathi_cart",na="shopsathi_wishlist",Ce="shopsathi_current_customer",Je="shopsathi_auth_token",We="shopsathi_user",Rt=new Set;function nt(e){try{return typeof localStorage<"u"?localStorage.getItem(e):null}catch{return null}}function Qe(e,a){try{typeof localStorage<"u"&&localStorage.setItem(e,a)}catch{}}function fe(e){try{typeof localStorage<"u"&&localStorage.removeItem(e)}catch{}}function ia(e){return Rt.add(e),()=>Rt.delete(e)}function Be(e,a){Rt.forEach(i=>i(e,a))}function we(){return nt(Je)||null}function ue(){try{const e=nt(Ce)||nt(We);if(!e)return null;const a=JSON.parse(e);if(!a||!a.customer_id)return fe(Ce),fe(We),null;const i=String(a.customer_id).trim().toUpperCase();return{...a,customer_id:i}}catch{return fe(Ce),fe(We),null}}function ge(){const e=ue();return!(!e||e.customer_id==="CUST105"||e.isGuest)}function it(){const e=ue();if(!ge()||!e||!we())return!1;const a=(e.role||"").toLowerCase();return a==="admin"||a==="staff"||Array.isArray(e.permissions)&&e.permissions.length>0}function be(e){const a=ue();return!it()||!a?!1:(a.role||"").toLowerCase()==="admin"||a.staff_role==="super_admin"?!0:(Array.isArray(a.permissions)?a.permissions:[]).includes(e)}function Ba(e=[]){return e.some(a=>be(a))}function Ua(e,a){fe(We),e?Qe(Je,e):fe(Je),a?Qe(Ce,JSON.stringify(a)):fe(Ce),Be("user-changed",a)}function ra(e){fe(We),e?Qe(Ce,JSON.stringify(e)):(fe(Ce),fe(Je)),Be("user-changed",e)}function jt(e){if(!e)return;const a=ue(),t=!!(a&&a.customer_id&&e.customer_id&&a.customer_id===String(e.customer_id).trim().toUpperCase())?{...a,...e}:{...e};Qe(Ce,JSON.stringify(t)),Be("user-changed",t)}function oa(){fe(Je),fe(Ce),fe(We),Be("user-changed",null)}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("storage",e=>{(e.key===Ce||e.key===Je||e.key===null)&&Be("user-changed",ue())});function $e(){try{return JSON.parse(nt(sa))||[]}catch{return[]}}function rt(e){Qe(sa,JSON.stringify(e)),Be("cart-changed",e)}function Me(e){const i=(Array.isArray(e==null?void 0:e.items)?e.items:[]).map(t=>({product_id:t.product_id,name:t.name,price:t.unit_price,mrp:t.mrp||t.unit_price,brand:t.brand||"ShopSathi",category:t.category,image_url:t.image_url||null,stock:typeof t.available_stock=="number"?t.available_stock:99,quantity:t.quantity}));return rt(i),i}function Mt(e){const a=$e().find(i=>i.product_id===e);return a?a.quantity:0}function ca(e,a=1){const i=$e(),t=i.find(o=>o.product_id===e.product_id),s=typeof e.stock=="number"?e.stock:1/0;if(s<=0)return i;if(t){const o=Math.min(t.quantity+a,s);t.quantity=o,t.stock=typeof e.stock=="number"?e.stock:t.stock,t.image_url=e.image_url||t.image_url,t.brand=e.brand||t.brand,t.mrp=e.mrp||t.mrp}else i.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,description:e.description,image_url:e.image_url||null,stock:typeof e.stock=="number"?e.stock:99,quantity:Math.min(a,s)});return rt(i),i}function Bt(e,a){let i=$e();if(a<=0)i=i.filter(t=>t.product_id!==e);else{const t=i.find(s=>s.product_id===e);if(t){const s=typeof t.stock=="number"?t.stock:1/0;t.quantity=Math.min(a,s)}}return rt(i),i}function za(e){const a=$e().filter(i=>i.product_id!==e);return rt(a),a}function _t(){rt([])}function Ga(){return $e().reduce((e,a)=>e+a.quantity,0)}function da(){return $e().reduce((e,a)=>e+a.price*a.quantity,0)}function Xe(){try{return JSON.parse(nt(na))||[]}catch{return[]}}function la(e){Qe(na,JSON.stringify(e)),Be("wishlist-changed",e)}function pa(e){return Xe().some(a=>a.product_id===e)}function ua(e){const a=Xe(),i=a.findIndex(s=>s.product_id===e.product_id);let t=!1;return i>=0?a.splice(i,1):(a.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,rating:e.rating||4.4,review_count:e.review_count||0,stock:typeof e.stock=="number"?e.stock:0,returnable:e.returnable!==!1,image_url:e.image_url||null}),t=!0),la(a),{added:t,wishlist:a}}function Ut(e){const a=Xe().filter(i=>i.product_id!==e);return la(a),a}function Va(){return Xe().length}const Ka=[{label:"All Products",href:"#/products"},{label:"Electronics",href:"#/products?category=Electronics"},{label:"Fashion",href:"#/products?category=Fashion"},{label:"Footwear",href:"#/products?category=Footwear"},{label:"Home & Kitchen",href:"#/products?category=Home"},{label:"Beauty & Personal Care",href:"#/products?category=Beauty+%26+Personal+Care"},{label:"Sports & Fitness",href:"#/products?category=Sports+%26+Fitness"},{label:"Deals",href:"#/products?sort=discount_desc"},{label:"Best Sellers",href:"#/products?sort=rating_desc"},{label:"Track Order",href:"#/orders"}];function Wa(){const e=document.createElement("div");e.className="header-shell";function a(){const o=ge(),d=it(),r=ue(),c=r!=null&&r.employee_id?`Admin Dashboard (${r.position||r.staff_role_name||"Staff"} · ${r.employee_id})`:"Admin Dashboard",p=d?`<a href="#/admin" class="btn btn-outline btn-sm header-admin-btn" title="${ze(c)}">Admin${r!=null&&r.employee_id?` · ${ze(r.employee_id)}`:""}</a>`:"",l=r!=null&&r.employee_id?`${r.name} (@${r.username||r.customer_id}) · ${r.position||r.staff_role_name||"Staff"} · ${r.employee_id}`:`Account (${(r==null?void 0:r.name)||"Profile"})`,m=o?`${p}<a href="#/profile" class="header-account-btn" title="${ze(l)}">
           <span class="account-avatar-sm">${((r==null?void 0:r.name)||"U").charAt(0).toUpperCase()}</span>
           <span class="account-label-text">${ze(((r==null?void 0:r.name)||"Account").split(" ")[0])}${d&&(r!=null&&r.position)?` <small style="opacity:0.75;">(${ze(r.employee_id||r.position)})</small>`:""}</span>
         </a>`:'<a href="#/login" class="btn btn-outline btn-sm header-login-btn">Login</a>',k=o?`
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/orders" class="mobile-nav-link">My Orders</a>
        <a href="#/returns" class="mobile-nav-link">Returns &amp; Refunds</a>
        <a href="#/support" class="mobile-nav-link">Customer Support</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        ${d?'<a href="#/admin" class="mobile-nav-link" style="color:var(--color-primary);font-weight:700;">Admin Dashboard</a>':""}
        <a href="#/profile" class="mobile-nav-link">Account (${ze((r==null?void 0:r.name)||"Profile")})</a>
      `:`
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        <a href="#/orders" class="mobile-nav-link">Track Order</a>
        <a href="#/login" class="mobile-nav-link mobile-nav-login">Login / Demo Profiles</a>
      `;e.innerHTML=`
      <!-- Top Utility Strip -->
      <div class="top-utility-bar">
        <div class="container utility-inner">
          <div class="utility-items">
            <span>Free Delivery on orders above ₹499</span>
            <span class="utility-sep">•</span>
            <span>7-Day Easy Returns</span>
            <span class="utility-sep hide-sm">•</span>
            <span class="hide-sm">24/7 AI &amp; Customer Support</span>
          </div>
          <div class="utility-right hide-md">
            <a href="#/orders">Track Order</a>
            <a href="#/support">Help Center</a>
          </div>
        </div>
      </div>

      <!-- Main Sticky Header -->
      <header class="site-header">
        <div class="header-inner container">
          <a href="#/" class="header-logo" aria-label="ShopSathi AI Home">
            <span class="header-logo-full">${It(150,"dark")}</span>
            <span class="header-logo-compact">${ja(34)}</span>
          </a>

          <!-- Global Search Bar -->
          <form class="header-search-form" id="header-search-form" role="search">
            <div class="header-search-wrap">
              <svg class="header-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="search"
                id="header-search-input"
                class="header-search-input"
                placeholder="Search electronics, shoes, kurtas, skincare..."
                aria-label="Search products"
                autocomplete="off"
              />
              <button type="button" class="header-search-clear" id="header-search-clear" aria-label="Clear search" style="display:none;">&times;</button>
              <button type="button" class="header-ai-search-btn" id="header-ai-search-btn" title="Ask ShopSathi AI to find products">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"/></svg>
                <span class="hide-sm">AI Find</span>
              </button>
            </div>
          </form>

          <!-- Header Actions -->
          <div class="header-actions">
            <a href="#/wishlist" class="btn-icon header-action-icon" aria-label="Wishlist" title="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="action-badge action-badge-cyan" id="header-wishlist-badge" style="display:none;">0</span>
            </a>

            <a href="#/cart" class="btn-icon header-action-icon" aria-label="Shopping Cart" title="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="action-badge" id="header-cart-badge" style="display:none;">0</span>
            </a>

            ${m}

            <button type="button" class="btn btn-primary btn-sm header-ai-btn" id="header-ai-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Ask AI</span>
            </button>

            <button type="button" class="header-hamburger" id="hamburger-btn" aria-label="Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <!-- Category Navigation Bar -->
        <nav class="category-subnav" aria-label="Store categories">
          <div class="container category-subnav-inner">
            ${Ka.map(y=>`
              <a href="${y.href}" class="subnav-link" data-href="${y.href}">${y.label}</a>
            `).join("")}
          </div>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-nav" id="mobile-nav">
          ${k}
          <div class="divider" style="margin:var(--space-3) 0;"></div>
          <button type="button" class="btn btn-primary" style="width:100%;" id="mobile-ai-btn">Ask ShopSathi AI</button>
        </div>
      </header>

      <!-- Mobile Sticky Bottom Navigation -->
      <nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
        <a href="#/" class="mb-nav-item" data-mb="/">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>Home</span>
        </a>
        <a href="#/products" class="mb-nav-item" data-mb="/products">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          <span>Shop</span>
        </a>
        <a href="#/wishlist" class="mb-nav-item" data-mb="/wishlist">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span>Saved</span>
        </a>
        <a href="#/cart" class="mb-nav-item" data-mb="/cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Cart</span>
        </a>
        <a href="#/orders" class="mb-nav-item" data-mb="/orders">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          <span>Orders</span>
        </a>
      </nav>
    `,i()}function i(){var y,_,A;t(),s();const o=e.querySelector("#header-search-form"),d=e.querySelector("#header-search-input"),r=e.querySelector("#header-search-clear"),c=window.location.hash,p=c.indexOf("?");if(p!==-1&&d){const F=new URLSearchParams(c.slice(p)).get("query")||"";F&&(d.value=F,r&&(r.style.display="flex"))}d==null||d.addEventListener("input",()=>{r&&(r.style.display=d.value?"flex":"none")}),r==null||r.addEventListener("click",()=>{d.value="",r.style.display="none",window.location.hash.startsWith("#/products")?window.location.hash="/products":d.focus()}),o==null||o.addEventListener("submit",w=>{w.preventDefault();const F=d.value.trim();F?window.location.hash=`/products?query=${encodeURIComponent(F)}`:window.location.hash="/products"}),(y=e.querySelector("#header-ai-search-btn"))==null||y.addEventListener("click",()=>{const w=d==null?void 0:d.value.trim();window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:w?{mode:"chat",prefill:w}:{mode:"chat"}}))});const l=e.querySelector("#hamburger-btn"),m=e.querySelector("#mobile-nav");l==null||l.addEventListener("click",()=>{const w=l.getAttribute("aria-expanded")==="true";l.setAttribute("aria-expanded",String(!w)),l.classList.toggle("open"),m==null||m.classList.toggle("open")}),m==null||m.querySelectorAll("a").forEach(w=>{w.addEventListener("click",()=>{l==null||l.setAttribute("aria-expanded","false"),l==null||l.classList.remove("open"),m==null||m.classList.remove("open")})});const k=()=>{window.dispatchEvent(new CustomEvent("open-ai-panel")),l==null||l.setAttribute("aria-expanded","false"),l==null||l.classList.remove("open"),m==null||m.classList.remove("open")};(_=e.querySelector("#header-ai-btn"))==null||_.addEventListener("click",k),(A=e.querySelector("#mobile-ai-btn"))==null||A.addEventListener("click",k)}function t(){const o=Ga(),d=e.querySelector("#header-cart-badge");d&&(d.textContent=String(o),d.style.display=o>0?"flex":"none");const r=Va(),c=e.querySelector("#header-wishlist-badge");c&&(c.textContent=String(r),c.style.display=r>0?"flex":"none")}function s(){const o=window.location.hash||"#/",d=o.slice(1).split("?")[0]||"/";e.querySelectorAll(".subnav-link").forEach(r=>{const c=r.getAttribute("data-href")||"";r.classList.toggle("active",o===c)}),e.querySelectorAll(".mb-nav-item").forEach(r=>{const c=r.getAttribute("data-mb");r.classList.toggle("active",d===c||c!=="/"&&d.startsWith(c))})}return a(),ia(o=>{(o==="cart-changed"||o==="wishlist-changed")&&t(),o==="user-changed"&&a()}),window.addEventListener("hashchange",s),e}function ze(e){return e?String(e).replace(/"/g,"&quot;").replace(/</g,"&lt;"):""}function Ja(){const e=document.createElement("footer");return e.className="site-footer",e.innerHTML=`
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${It(152,"light")}
          <p class="footer-tagline">Smart Shopping. Better Choices.</p>
          <p class="footer-desc">Modern Indian marketplace with 100+ curated products across 6 categories and an intelligent multilingual shopping &amp; support companion.</p>
          <div class="footer-trust-pills">
            <span>UPI &amp; Cards</span>
            <span>COD Available</span>
            <span>7-Day Returns</span>
          </div>
        </div>

        <div class="footer-links">
          <h4>Shop Categories</h4>
          <a href="#/products?category=Electronics">Electronics</a>
          <a href="#/products?category=Fashion">Fashion</a>
          <a href="#/products?category=Footwear">Footwear</a>
          <a href="#/products?category=Home">Home &amp; Kitchen</a>
          <a href="#/products?category=Beauty+%26+Personal+Care">Beauty &amp; Personal Care</a>
          <a href="#/products?category=Sports+%26+Fitness">Sports &amp; Fitness</a>
        </div>

        <div class="footer-links">
          <h4>Customer Care</h4>
          <a href="#/orders">Track Order</a>
          <a href="#/returns">Returns &amp; Refunds</a>
          <a href="#/support">Customer Support</a>
          <a href="#/info/return-policy">Return Policy</a>
          <a href="#/wishlist">My Wishlist</a>
        </div>

        <div class="footer-links">
          <h4>Company &amp; Legal</h4>
          <a href="#/info/about">About ShopSathi</a>
          <a href="#/info/contact">Contact Us</a>
          <a href="#/info/privacy">Privacy Policy</a>
          <a href="#/info/terms">Terms of Service</a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} ShopSathi AI — Smart Shopping. Better Choices. | B.Tech CSE Minor Project, MBM University, Jodhpur (Mahendra Gurjar &amp; Kailash)</p>
      </div>
    </div>
  `,e}const ma=typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:typeof window<"u"&&window.location.port==="5173"?"/api":"";class yt extends Error{constructor(a,i,t){super(a),this.status=i,this.data=t}}const Ot=new Map,Qa=6e4;function Re(){Ot.clear()}let Tt={endpoint:null,durationMs:0,backendProcessMs:0,fromCache:!1};function Xa(){return{...Tt}}const Pe="/static/images/fallback-product.svg";function ot(e){return e||Pe}function xe(e){return e?e==="Home"?"Home & Kitchen":e:""}async function $(e,a={}){const t=(a.method||"GET").toUpperCase()==="GET"&&e.startsWith("/products");if(t&&!a.bypassCache){const l=typeof performance<"u"?performance.now():Date.now(),m=Ot.get(e);if(m&&Date.now()-m.timestamp<Qa){const k=typeof performance<"u"?performance.now():Date.now(),y=parseFloat((k-l).toFixed(3));return Tt={endpoint:e,durationMs:y,backendProcessMs:0,fromCache:!0},m.data}}const s=`${ma}${e}`,o=ue(),d=we(),r={"Content-Type":"application/json",...a.headers};d&&!r.Authorization&&(r.Authorization=`Bearer ${d}`),ge()&&o&&o.customer_id&&!r["X-Customer-ID"]&&(r["X-Customer-ID"]=o.customer_id);const c={...a,headers:r};delete c.bypassCache;const p=typeof performance<"u"?performance.now():Date.now();try{const l=await fetch(s,c),m=await l.json().catch(()=>null),k=typeof performance<"u"?performance.now():Date.now(),y=Math.round((k-p)*100)/100,_=l.headers?l.headers.get("X-Process-Time"):null,A=_?parseFloat(_):0;if(Tt={endpoint:e,durationMs:y,backendProcessMs:A,fromCache:!1},!l.ok){let w=(m==null?void 0:m.detail)||(m==null?void 0:m.message)||"Request failed";throw Array.isArray(m==null?void 0:m.detail)&&m.detail.length>0&&(w=m.detail.map(F=>F.msg||F.message).join("; ")),new yt(w,l.status,m)}return t&&m&&Ot.set(e,{data:m,timestamp:Date.now()}),m}catch(l){throw l instanceof yt?l:new yt("Network error. Please check your connection and try again.",0,null)}}async function Ya({name:e,email:a,phone:i,password:t}){return $("/auth/register",{method:"POST",body:JSON.stringify({name:e,email:a,phone:i,password:t})})}async function Za({identifier:e,password:a}){return $("/auth/login",{method:"POST",body:JSON.stringify({identifier:e,password:a})})}async function va(){return $("/auth/logout",{method:"POST"})}async function es(){return $("/auth/me")}async function ts({name:e,phone:a}){return $("/auth/me",{method:"PATCH",body:JSON.stringify({name:e,phone:a})})}async function at(){return $("/auth/addresses")}async function ga(e){return $("/auth/addresses",{method:"POST",body:JSON.stringify(e)})}async function as(e,a){return $(`/auth/addresses/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function ss(e){return $(`/auth/addresses/${e}`,{method:"DELETE"})}async function ha(){return $("/cart")}async function ns(e,a=1){return $("/cart/items",{method:"POST",body:JSON.stringify({product_id:e,quantity:a})})}async function zt(e,a){return $(`/cart/items/${e}`,{method:"PUT",body:JSON.stringify({quantity:a})})}async function is(e){return $(`/cart/items/${e}`,{method:"DELETE"})}async function rs(){return $("/cart",{method:"DELETE"})}async function Nt(e){return $("/cart/sync",{method:"POST",body:JSON.stringify({items:e})})}async function os(){return $("/products/categories")}async function Ge(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.subcategory&&a.set("subcategory",e.subcategory),e.brand&&a.set("brand",e.brand),e.minPrice!==null&&e.minPrice!==void 0&&e.minPrice!==""&&a.set("min_price",String(e.minPrice)),e.maxPrice!==null&&e.maxPrice!==void 0&&e.maxPrice!==""&&a.set("max_price",String(e.maxPrice)),e.minRating&&a.set("min_rating",String(e.minRating)),e.inStock===!0&&a.set("in_stock","true"),e.returnable===!0&&a.set("returnable","true"),e.featured===!0&&a.set("featured","true"),e.sort&&a.set("sort",e.sort),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||16)),$(`/products/catalog?${a.toString()}`)}async function cs(e="",a=null,i=null){const t=new URLSearchParams;return e&&t.set("query",e),a&&t.set("max_price",a),i&&t.set("category",i),$(`/products/search?${t.toString()}`)}async function ds(e){return $(`/products/${e}`)}async function ls(e,a=4){return $(`/products/${e}/related?limit=${a}`)}async function ps(e){return Re(),$("/orders/checkout",{method:"POST",body:JSON.stringify(e)})}async function kt(e=null){const a=e?`?customer_id=${e}`:"";return $(`/orders${a}`)}async function ct(e){return $(`/orders/${e}`)}async function ya(e){return Re(),$(`/orders/${e}/cancel`,{method:"POST"})}async function us(e){return $(`/customers/${e}/orders`)}async function ba(e){return $(`/orders/${e}/return-eligibility`)}async function fa(e,a){return $("/returns",{method:"POST",body:JSON.stringify({order_id:e,reason:a})})}async function $a(e){return $(`/orders/${e}/refund`)}async function ka({customerId:e,description:a,subject:i,category:t,priority:s,orderId:o}){return $("/support/tickets",{method:"POST",body:JSON.stringify({customer_id:e,description:a,subject:i||void 0,category:t||void 0,priority:s||"Medium",order_id:o||void 0})})}async function wa(e){return $(`/support/tickets/${e}`)}async function Sa(e,a){return $(`/support/tickets/${e}/escalate`,{method:"POST",body:JSON.stringify({reason:a||void 0})})}async function ke(e=10){return $(`/admin/dashboard?low_stock_threshold=${e}`)}async function ms(){return $("/admin/categories")}async function vs(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.lowStockOnly&&a.set("low_stock_only","true"),e.includeInactive!==void 0&&a.set("include_inactive",String(e.includeInactive)),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||20)),$(`/admin/products?${a.toString()}`)}async function gs(e){return Re(),$("/admin/products",{method:"POST",body:JSON.stringify(e)})}async function Gt(e,a){return Re(),$(`/admin/products/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function Vt(e,a){return Re(),$(`/admin/products/${e}/stock`,{method:"PATCH",body:JSON.stringify({stock:Number(a)})})}async function hs(e,a=!1){return Re(),$(`/admin/products/${e}?hard_delete=${a}`,{method:"DELETE"})}async function ys(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.status&&e.status!=="ALL"&&a.set("status",e.status),e.paymentMethod&&e.paymentMethod!=="ALL"&&a.set("payment_method",e.paymentMethod),e.paymentStatus&&e.paymentStatus!=="ALL"&&a.set("payment_status",e.paymentStatus),e.dateFrom&&a.set("date_from",e.dateFrom),e.dateTo&&a.set("date_to",e.dateTo),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||15)),$(`/admin/orders?${a.toString()}`)}async function bs(e,a){return $(`/admin/orders/${e}/status`,{method:"PATCH",body:JSON.stringify(a)})}async function Et(e,a,i=""){return $(`/admin/orders/${e}/payment`,{method:"PATCH",body:JSON.stringify({payment_status:a,note:i||void 0})})}async function fs(){return $("/admin/payments/overview")}async function $s({channel:e="demo_upi",outcome:a="success",amount:i}){return $("/payments/demo/simulate",{method:"POST",body:JSON.stringify({channel:e,outcome:a,amount:i})})}async function ks(e=""){const a=e?`?query=${encodeURIComponent(e)}`:"";return $(`/admin/customers${a}`)}async function ws(e){return $(`/admin/customers/${e}/orders`)}async function Ss(e,a){return $(`/admin/customers/${e}/status`,{method:"PATCH",body:JSON.stringify({is_active:!!a})})}function xa(){const e="shopsathi_ai_session_id";try{if(typeof localStorage<"u"){let a=localStorage.getItem(e);return a||(a=`anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,localStorage.setItem(e,a)),a}}catch{}return"anon-session"}function Ue(){return{"X-AI-Session":xa()}}async function xs(){return $("/ai/status",{headers:Ue()})}async function _s({message:e,conversationId:a=null,useGemini:i=!0}){return $("/ai/chat",{method:"POST",headers:Ue(),body:JSON.stringify({message:e,conversation_id:a||void 0,session_id:xa(),use_gemini:i})})}async function Ls(e={}){return $("/ai/recommendations",{method:"POST",headers:Ue(),body:JSON.stringify(e)})}async function Cs({productIds:e,preference:a=null,language:i="en"}){return $("/ai/compare",{method:"POST",headers:Ue(),body:JSON.stringify({product_ids:e,preference:a||void 0,language:i})})}async function As(e,a=4){return $(`/ai/frequently-bought-together/${e}?limit=${a}`)}async function Es(){return $("/ai/conversations",{headers:Ue()})}async function qs(e){return $(`/ai/conversations/${e}`,{headers:Ue()})}async function Ps(e){return $(`/ai/conversations/${e}`,{method:"DELETE",headers:Ue()})}async function Rs(e){return $(`/products/${e}/view`,{method:"POST"})}async function Os(e=!0){return $(`/admin/ai/insights?use_gemini=${e}`)}async function Ts(){return $("/whatsapp/preferences")}async function Ds(e){return $("/whatsapp/preferences",{method:"PATCH",body:JSON.stringify(e)})}async function Is(){return $("/whatsapp/verify-identity",{method:"POST"})}async function Ms(){return $("/whatsapp/admin/overview")}async function Ns(e){return $(`/whatsapp/admin/messages/${e}/retry`,{method:"POST"})}function _a(e={}){const a=new URLSearchParams;return e.preset&&a.set("preset",e.preset),e.dateFrom&&a.set("date_from",e.dateFrom),e.dateTo&&a.set("date_to",e.dateTo),e.granularity&&a.set("granularity",e.granularity),a.toString()}async function Hs(){return $("/admin/rbac/me")}async function Fs(){return $("/admin/rbac/permissions")}async function js(){return $("/admin/rbac/roles")}async function Bs(e,a){return $(`/admin/rbac/roles/${e}/permissions`,{method:"PUT",body:JSON.stringify({permissions:a})})}async function La(){return $("/admin/rbac/staff")}async function Us(e){return $("/admin/rbac/staff",{method:"POST",body:JSON.stringify(e)})}async function Kt(e,a){return $(`/admin/rbac/staff/${e}`,{method:"PATCH",body:JSON.stringify(a)})}async function Wt(e={}){return $(`/admin/enterprise/overview?${_a(e)}`)}async function zs(e={}){return $(`/admin/analytics/charts?${_a(e)}`)}async function Gs(e){return $(`/admin/orders/${e}/invoice`)}async function Vs(e,a){return $(`/admin/orders/${e}/notes`,{method:"POST",body:JSON.stringify({note:a})})}async function Ks(){return $("/admin/inventory/overview")}async function Ws(e){return Re(),$("/admin/inventory/adjust",{method:"POST",body:JSON.stringify(e)})}async function Js(){return $("/admin/suppliers")}async function Qs(e){return $("/admin/suppliers",{method:"POST",body:JSON.stringify(e)})}async function Xs(e,a){return $(`/admin/suppliers/${e}`,{method:"PATCH",body:JSON.stringify(a)})}async function Ys(){return $("/admin/purchase-orders")}async function Zs(e){return $("/admin/purchase-orders",{method:"POST",body:JSON.stringify(e)})}async function en(e){return Re(),$(`/admin/purchase-orders/${e}/receive`,{method:"PATCH"})}async function tn(e="",a="ALL"){const i=new URLSearchParams;return e&&i.set("query",e),a&&i.set("segment",a),$(`/admin/crm/customers?${i.toString()}`)}async function an(){return $("/admin/returns")}async function sn(e,a){return Re(),$(`/admin/returns/${e}`,{method:"PATCH",body:JSON.stringify(a)})}async function nn(){return $("/admin/refunds")}async function rn(e){return $("/admin/refunds",{method:"POST",body:JSON.stringify(e)})}async function on(e,a){return $(`/admin/refunds/${e}`,{method:"PATCH",body:JSON.stringify(a)})}async function cn(e="ALL",a="ALL"){const i=new URLSearchParams;return e&&e!=="ALL"&&i.set("status",e),a&&a!=="ALL"&&i.set("priority",a),$(`/admin/support/tickets?${i.toString()}`)}async function dn(e,a){return $(`/admin/support/tickets/${e}`,{method:"PATCH",body:JSON.stringify(a)})}async function ln(){return $("/admin/ai-ops/overview")}async function pn(){return $("/admin/finance/summary")}async function un(e){return $("/admin/finance/expenses",{method:"POST",body:JSON.stringify(e)})}async function Ca(){return $("/admin/hr/departments")}async function mn(e){return $("/admin/hr/departments",{method:"POST",body:JSON.stringify(e)})}async function vn(e=""){const a=e?`?work_date=${encodeURIComponent(e)}`:"";return $(`/admin/hr/attendance${a}`)}async function gn(e){return $("/admin/hr/attendance",{method:"POST",body:JSON.stringify(e)})}async function hn(){return $("/admin/hr/leaves")}async function yn(e){return $("/admin/hr/leaves",{method:"POST",body:JSON.stringify(e)})}async function bn(e,a){return $(`/admin/hr/leaves/${e}`,{method:"PATCH",body:JSON.stringify({status:a})})}async function bt(){return $("/admin/notifications")}async function fn(e){return $(`/admin/notifications/${e}/read`,{method:"PATCH"})}async function Aa(){return $("/admin/notifications/read-all",{method:"POST"})}async function $n(){return $("/admin/approvals")}async function kn(e,a,i=""){return $(`/admin/approvals/${e}`,{method:"PATCH",body:JSON.stringify({status:a,decision_note:i||void 0})})}async function wn(e="ALL"){const a=e&&e!=="ALL"?`?module=${encodeURIComponent(e)}`:"";return $(`/admin/security/audit-logs${a}`)}async function Sn(){return $("/admin/settings/overview")}async function Dt(e,a){const i=we(),t=i?{Authorization:`Bearer ${i}`}:{},s=await fetch(`${ma}${e}`,{headers:t});if(!s.ok){let c=`Export failed (${s.status})`;try{c=(await s.json()).detail||c}catch{}throw new yt(c,s.status,null)}const o=await s.blob(),d=URL.createObjectURL(o),r=document.createElement("a");r.href=d,r.download=a,document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(d)}function n(e){return e==null||e===""?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function M(e){return e==null||e===""?"":String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let je=null;function xn(){return je||(je=document.createElement("div"),je.className="toast-container",je.setAttribute("role","alert"),je.setAttribute("aria-live","polite"),document.body.appendChild(je)),je}function g(e,a="info",i=4e3){const t=xn(),s=document.createElement("div");s.className=`toast toast-${a}`;const o={success:"✓",error:"✕",warning:"⚠",info:"ℹ"};s.innerHTML=`
    <span style="font-size: 1.1rem; flex-shrink: 0;">${o[a]||o.info}</span>
    <span style="flex: 1;">${e}</span>
    <button class="btn-ghost" style="padding: 2px 6px; font-size: 1.1rem; opacity: 0.6;" aria-label="Close">&times;</button>
  `,s.querySelector("button").addEventListener("click",()=>Jt(s)),t.appendChild(s);const d=setTimeout(()=>Jt(s),i);s._timer=d}function Jt(e){clearTimeout(e._timer),e.classList.add("toast-exit"),e.addEventListener("animationend",()=>e.remove())}function Ea(e,a){return!a||a<=e?0:Math.round((a-e)/a*100)}function wt(e,a={}){const{badgeLabel:i=null}=a,t=e.stock>0,s=t&&e.stock<=10,o=Ea(e.price,e.mrp),d=pa(e.product_id),r=ot(e.image_url),c=e.rating?Number(e.rating).toFixed(1):"4.4",p=e.review_count||0,l=JSON.stringify(e).replace(/'/g,"&#39;");return`
    <article class="product-card card card-hover" data-id="${e.product_id}">
      <div class="product-image-wrap">
        <a href="#/products/${e.product_id}" class="product-image-link" aria-label="${n(e.name)}">
          <img
            src="${r}"
            alt="${n(e.name)}"
            class="product-img"
            onerror="this.onerror=null;this.src='${Pe}';"
          />
        </a>
        ${o>0?`<span class="product-discount-badge">${o}% OFF</span>`:""}
        ${i?`<span class="product-promo-tag">${n(i)}</span>`:""}
        <button
          type="button"
          class="wishlist-heart-btn ${d?"active":""}"
          data-wishlist-id="${e.product_id}"
          data-product='${l}'
          aria-label="${d?"Remove from wishlist":"Add to wishlist"}"
          title="${d?"Saved in Wishlist":"Save to Wishlist"}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${d?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="product-info">
        <div class="product-brand-row">
          <span class="product-brand">${n(e.brand||xe(e.category))}</span>
          <span class="product-rating-pill" title="Demo catalog rating">
            <span class="star-icon">★</span> ${c}
            ${p?`<span class="review-count">(${p})</span>`:""}
          </span>
        </div>

        <h3 class="product-name">
          <a href="#/products/${e.product_id}">${n(e.name)}</a>
        </h3>

        <div class="product-price-row">
          <span class="product-price">₹${Number(e.price).toLocaleString("en-IN")}</span>
          ${e.mrp&&e.mrp>e.price?`<span class="product-mrp">₹${Number(e.mrp).toLocaleString("en-IN")}</span>`:""}
        </div>

        <div class="product-status-row">
          <span class="stock-label ${t?s?"low":"in":"out"}">
            ${t?s?`Only ${e.stock} left`:"In Stock":"Out of Stock"}
          </span>
          <span class="return-pill">${e.returnable?"7-Day Return":"Final Sale"}</span>
        </div>

        <div class="product-actions">
          <button
            type="button"
            class="btn btn-primary btn-sm add-to-cart-btn"
            style="width:100%;"
            ${t?"":"disabled"}
            data-product='${l}'
          >
            ${t?"Add to Cart":"Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  `}async function St(e,a=1){const i=Mt(e.product_id);if(typeof e.stock=="number"&&i+a>e.stock){const t=Math.max(0,e.stock-i);return g(t>0?`Only ${t} more unit(s) can be added (stock: ${e.stock})`:`Maximum available stock (${e.stock}) already in cart`,"warning"),!1}if(we())try{const t=await ns(e.product_id,a);return Me(t),!0}catch(t){return g(t.message||"Unable to add item to cart","error"),!1}return ca(e,a),!0}function xt(e){e&&(e.querySelectorAll(".add-to-cart-btn").forEach(a=>{a.addEventListener("click",async i=>{i.preventDefault(),i.stopPropagation();const t=JSON.parse(a.dataset.product);a.disabled=!0;const s=await St(t,1);a.disabled=t.stock<=0,s&&g(`${t.name} added to cart`,"success")})}),e.querySelectorAll(".wishlist-heart-btn").forEach(a=>{a.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation();const t=JSON.parse(a.dataset.product),{added:s}=ua(t);a.classList.toggle("active",s);const o=a.querySelector("svg");o&&o.setAttribute("fill",s?"currentColor":"none"),g(s?`Saved ${t.name} to wishlist`:"Removed from wishlist","info")})}))}const _n=/\bORD\s*(\d{4})\b/i,Ln=/\bTKT\s*([A-Z0-9]{4,8})\b/i,Cn=/^(hi|hello|hey|namaste|namaskar|pranam|hola|greetings)\b/i,An=/^(नमस्ते|नमस्कार|सुप्रभात|प्रणाम)/u,En=/\b(thank\s*you|thanks|dhanyawad|dhanyavaad|shukriya|shukran)\b/i,qn=/(धन्यवाद|शुक्रिया)/u,Pn=/\b(bye|goodbye|tata|see\s*you|alvida)\b/i,Rn=/(अलविदा|बाय)/u,On=/\b(help|madad|kya\s*kar\s*sakte|what\s*can\s*you\s*do|capabilities|who\s*are\s*you|kaun\s*ho)\b/i,Tn=/\bnoise\s*[- ]?cancell?ing\b/i,Dn=/\b(cancel|cancellation|cancelled|canceling|radd|band\s*karo|rokna)\b/i,In=/(रद्द|कैंसिल|रोकना)/u,Mn=/\b(return|wapas|exchange|lautana|badalna)\b/i,Nn=/(वापस|लौटाना|रिटर्न|बदलना)/u,Hn=/\b(refund|paise|money\s*back|amount\s*back|paisa)\b/i,Fn=/(रिफंड|पैसे|वापसी)/u,jn=/\b(track|where|kaha|kahan|kidhar|status|delivery|kab\s*aayega|kab\s*deliver|kab\s*pahuchega)\b/i,Bn=/(कहाँ|कहा|ट्रैक|स्थिति|पहुंचेगा|कब\s*आएगा|आर्डर)/u,Un=/\b(human|agent|dispute|complain|complaint|shikayat|fraud|deduct|insan|madad|adhikari|baat\s*karni|customer\s*care|escalat)\b/i,zn=/(शिकायत|मदद)/u,Gn=/\b(policy|rule|rules|shartein|terms|return\s*policy|refund\s*policy|cancellation\s*policy)\b/i,Vn=/(?:under|below|less\s*than|within|₹|rs\.?)\s*(\d+)/i,Kn=/(\d+)\s*(?:rs|rupees|tak|se\s*kam)/i,Wn=/\b(shoe|shoes|sneaker|footwear|running|headphone|headphones|earphone|earphones|shirt|shirts|cloth|clothes|fashion|watch|smartwatch|bottle|bottles|pillow|pillows|kettle|fryer|trimmer|serum|sunscreen|skincare|beauty|yoga|dumbbell|dumbbells|cricket|badminton|sports|fitness|keyboard|mouse|speaker|backpack|sunglasses|kurta|hoodie|jeans|product|products|item|items|find|search|under|below|budget|sasta|dikh|dikhao|batao|chahiye|joote|joota|kapde|kapda|botal|takiya|phone|phones|mobile|mobiles|best|available|popular)\b/i,Jn=/(जूते|कपड़े|कपड़े|बोतल|तकिया)/u,Qn=/(?:show|me|find|search|please|give|under|below|less than|within|rs\.?|₹|\d+|tak|se kam|kuch|achha|achhe|ache|batao|dikhao|chahiye|product|saman|best|available|top|popular)/gi;function Xn(e){return e?e.replace(/\bORD\s*(\d)(\d)(\d)(\d)\b/gi,"O R D $1 $2 $3 $4").replace(/\bORD\s*(\d{4})\b/gi,(a,i)=>`O R D ${i.split("").join(" ")}`).replace(/\bTKT\s*([A-Z0-9]+)\b/gi,(a,i)=>`T K T ${i.split("").join(" ")}`).replace(/\bRET\s*(\d+)\b/gi,(a,i)=>`R E T ${i.split("").join(" ")}`).replace(/\bREF\s*(\d+)\b/gi,(a,i)=>`R E F ${i.split("").join(" ")}`).replace(/₹\s*([0-9,]+)/g,"$1 rupees").replace(/rs\.?\s*([0-9,]+)/gi,"$1 rupees").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_#•`~>]/g,"").replace(/\s+/g," ").trim():""}async function Qt(e){const a=typeof performance<"u"?performance.now():Date.now();if(!e||typeof e!="string"||!e.trim())return{text:"Kripya apna sawaal ya Order ID likhein (jaise: *'Where is my order ORD1001?'* ya *'Running shoes under 2000'*).",diagnostics:{intentDetectionMs:.1,apiLatencyMs:0,backendProcessMs:0,fromCache:!1,totalResponseMs:.2}};const i=e.trim(),t=i.toLowerCase(),s=i.match(_n),o=s?`ORD${s[1]}`:null,d=i.match(Ln),r=d?`TKT${d[1].toUpperCase()}`:null,c=Cn.test(t)||An.test(t)||On.test(t),p=jn.test(t)||Bn.test(t),l=Mn.test(t)||Nn.test(t),m=Hn.test(t)||Fn.test(t),y=!Tn.test(t)&&(Dn.test(t)||In.test(t)),_=Un.test(t)||zn.test(t),A=En.test(t)||qn.test(t),w=Pn.test(t)||Rn.test(t),F=Gn.test(t),b=Wn.test(t)||Jn.test(t),R=(typeof performance<"u"?performance.now():Date.now())-a,E=R<.001?.001:parseFloat(R.toFixed(3));function v(S,z=[]){const L=(typeof performance<"u"?performance.now():Date.now())-a,N=L<.001?.001:parseFloat(L.toFixed(3)),W=Xa();return{text:S,actions:z,diagnostics:{intentDetectionMs:E,apiLatencyMs:W.durationMs||0,backendProcessMs:W.backendProcessMs||0,fromCache:W.fromCache||!1,totalResponseMs:N}}}if(A&&!o&&!r&&!l&&!y&&!m)return v("Aapka swagat hai! (You're welcome!) 🙏 ShopSathi aapki sewa me hamesha hazir hai. Kya aapko kisi aur cheez me madad chahiye?",[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Shop Products",url:"#/products"}]);if(w&&!o&&!r)return v("Alvida! ShopSathi use karne ke liye dhanyawad. Have a wonderful day ahead! 🙏",[{label:"🛍️ Return to Store",url:"#/"}]);if(F&&!o&&!r)return v(`📜 **ShopSathi Store Policies**:

• **Return Window**: 7 days from the delivery date for eligible categories.
• **Condition**: Product must be unused with original packaging and tags intact.
• **Non-Returnable Items**: Water bottles, pillows, and personal hygiene items.
• **Refund Timeline**: 3-5 working days directly to source payment account upon QC verification.
• **Cancellation**: Orders in *Processing* or *Confirmed* state can be cancelled instantly with full refund.`,[{label:"↩️ Returns Page",url:"#/returns"},{label:"📦 View Orders",url:"#/orders"}]);if(c&&!o&&!r&&!l&&!y&&!m){const S=ue(),z=ge()&&S&&S.name?` **${S.name}**`:"";return v(`Namaste${z}! Main ShopSathi AI Assistant hoon. 🙏

Main aapki in sabhi cheezon me madad kar sakta hoon:
• **Order Track**: *'Where is my order ORD1001?'* ya *'ORD1001 kaha hai?'*
• **Return & Exchange**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Order Cancellation**: *'Cancel order ORD1005'*
• **Product Search**: *'Running shoes under 2000'* ya *'Noise cancelling headphones'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Escalation**: *'Payment issue, talk to human agent'*`,[{label:"📦 Track ORD1001",url:"#/orders/ORD1001"},{label:"👟 Shoes under ₹2000",url:"#/products?category=Footwear"},{label:"🎫 Support Center",url:"#/support"}])}const O=o||r||p||l||m||y||t.includes("ticket");if(!ge()&&O&&!b)return v(`🔒 **Login Required**

Apne orders, returns, refunds ya support tickets access karne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/orders"}]);if(r&&(p||t.includes("ticket")||t.includes("check")||t.includes("status")||t.includes("kya hai")||t.includes("detail")))try{const S=await wa(r);return v(`🎫 **Support Ticket Details (${S.ticket_id})**

- **Category**: ${S.category||S.subject}
- **Priority**: ${S.priority}
- **Status**: **${S.status}**
- **Assigned To**: ${S.assigned_to||"AI Support"}
${S.order_id?`- **Linked Order**: ${S.order_id}
`:""}- **Description**: ${S.description}
${S.reason_for_escalation?`- **Escalation Reason**: ${S.reason_for_escalation}
`:""}
${S.message||""}`,[{label:"View in Support Center",url:"#/support"}])}catch(S){return S.status===401?v(`🔒 **Login Required**

Please log in to view ticket details.`,[{label:"Login to continue",url:"#/login?redirect=/support"}]):S.status===403?v(`🔒 **Ticket Access Restricted**

Aap sirf apne account ke create kiye hue support tickets dekh sakte hain.`):v(`Ticket **${r}** nahi mila. Kripya apna Ticket ID check karein ya [Support Center](#/support) me naya ticket banayein.`)}if(o&&p&&!l&&!m&&!y)try{const S=await ct(o);return v(`Aapka order **${S.order_id}** (${S.product_name}) filhaal **${S.status}** hai.

📅 Expected Delivery: **${S.expected_delivery||"Soon"}**
💰 Amount: ₹${S.amount.toLocaleString("en-IN")}
📍 Shipping Partner: ${S.courier_name||"BlueDart Express"}`,[{label:`View Timeline for ${S.order_id}`,url:`#/orders/${S.order_id}`}])}catch(S){return S.status===401?v(`🔒 **Login Required**

Please log in to access your order information.`,[{label:"Login to continue",url:"#/login"}]):S.status===403?v(`🔒 **Order Access Restricted**

You can only view orders associated with your account.`):v(`Order **${o}** nahi mila. Kripya apna Order ID check karein.`)}if(o&&l)try{const S=await ba(o);if(S.eligible){const z=i.replace(new RegExp(`.*${o}`,"i"),"").replace(/(?:return|wapas|exchange|karna|hai|please|karo|chahiye|de do|reason|size)/gi,"").trim()||"Size issue / Not as expected",G=await fa(o,z);return v(`✅ Order **${o}** return ke liye eligible hai!

Maine aapka Return Request submit kar diya hai:
🆔 **Return ID: ${G.return_id}**
📝 **Reason**: ${z}
🚚 Pickup agle 24-48 ghanto me schedule ho jayega.`,[{label:"Check Returns & Refunds",url:`#/returns?order=${o}`}])}else return v(`⚠️ Order **${o}** return ke liye eligible nahi hai.

**Reason**: ${S.reason}`,[{label:"View Return Policy",url:"#/returns"}])}catch(S){return S.status===401?v(`🔒 **Login Required**

Please log in to request returns.`,[{label:"Login to continue",url:"#/login"}]):S.status===403?v(`🔒 **Order Access Restricted**

You can only return orders associated with your account.`):v(`Return check failed: ${S.message}`)}if(o&&m)try{const S=await $a(o);return v(`💰 **Refund Status for ${o}**

- Refund ID: **${S.refund_id}**
- Amount: **₹${S.amount.toLocaleString("en-IN")}**
- Status: **${S.refund_status}**
- Expected Date: **${S.expected_date||"N/A"}**

${S.message}`,[{label:"View Refund Details",url:`#/returns?order=${o}&action=refund`}])}catch(S){return S.status===401?v(`🔒 **Login Required**

Please log in to check refund status.`,[{label:"Login to continue",url:"#/login"}]):S.status===403?v(`🔒 **Order Access Restricted**

You can only check refunds for orders associated with your account.`):v(`Order **${o}** ke liye refund details: ${S.message}`)}if(o&&y)try{const S=await ya(o);return v(`❌ ${S.message}

Agar payment ho chuka tha toh 3-5 working days me aapke source account me refund aa jayega.`,[{label:"View Order Status",url:`#/orders/${o}`}])}catch(S){return S.status===401?v(`🔒 **Login Required**

Please log in to cancel orders.`,[{label:"Login to continue",url:"#/login"}]):S.status===403?v(`🔒 **Order Access Restricted**

You can only cancel orders associated with your account.`):v(`Order **${o}** cancel nahi ho saka: ${S.message}`)}if(!o&&!r){if(p&&(t.includes("order")||t.includes("parcel")||t.includes("package")||t.includes("saman")||t.includes("shipment")))return v("Aapko kaunsa order track karna hai? Kripya apna **Order ID** batayein (jaise **ORD1001**), ya [My Orders](#/orders) page par apna order select karein.",[{label:"📦 Open My Orders",url:"#/orders"}]);if(l)return v("Aapko kaunsa product return karna hai? Kripya apna **Order ID** batayein (jaise **ORD1003**), ya [Returns & Refunds](#/returns) page par return initiate karein.",[{label:"↩️ Open Returns Page",url:"#/returns"}]);if(y)return v("Aap kaunsa order cancel karna chahte hain? Kripya apna **Order ID** batayein (jaise **ORD1005**). Dhyan rahe sirf **Processing** aur **Confirmed** orders hi cancel ho sakte hain.",[{label:"📦 View Orders to Cancel",url:"#/orders"}]);if(m)return v("Refund status check karne ke liye kripya apna **Order ID** batayein (jaise **ORD1004**), ya [Returns & Refunds](#/returns) page par refund status check karein.",[{label:"💰 Check Refunds",url:"#/returns?action=refund"}]);if(t.includes("ticket status")||t.includes("check ticket")||t.includes("ticket check")||t.includes("mera ticket"))return v("Kripya apna **Ticket ID** batayein (jaise **TKT9001**), ya [Support Center](#/support) page par apne active tickets dekhein.",[{label:"🎫 Open Support Center",url:"#/support"}])}if((b||t.includes("batao")||t.includes("chahiye")||t.includes("dikhao")||t.includes("sasta")||t.includes("price")||t.includes("cost")||t.includes("range")||t.includes("best")||t.includes("popular"))&&!l&&!y&&!m&&!r){const S=i.match(Vn)||i.match(Kn),z=S?parseFloat(S[1]):null;let G=null;t.includes("shoe")||t.includes("footwear")||t.includes("sneaker")||t.includes("running")||t.includes("joote")||t.includes("joota")||t.includes("जूते")?G="Footwear":t.includes("headphone")||t.includes("earphone")||t.includes("audio")||t.includes("watch")||t.includes("smartwatch")||t.includes("electronics")||t.includes("gadget")||t.includes("ghadi")||t.includes("घड़ी")||t.includes("phone")||t.includes("mobile")?G="Electronics":t.includes("shirt")||t.includes("cloth")||t.includes("clothes")||t.includes("fashion")||t.includes("apparel")||t.includes("casual")||t.includes("kapde")||t.includes("tshirt")||t.includes("kurta")||t.includes("कपड़े")||t.includes("कपड़े")?G="Fashion":t.includes("bottle")||t.includes("pillow")||t.includes("foam")||t.includes("botal")||t.includes("takiya")||t.includes("home")||t.includes("बोतल")||t.includes("तकिया")||t.includes("kettle")||t.includes("fryer")||t.includes("lamp")||t.includes("kitchen")?G="Home":t.includes("serum")||t.includes("sunscreen")||t.includes("face wash")||t.includes("trimmer")||t.includes("dryer")||t.includes("skincare")||t.includes("beauty")||t.includes("perfume")||t.includes("moisturizer")?G="Beauty & Personal Care":(t.includes("yoga")||t.includes("dumbbell")||t.includes("cricket")||t.includes("badminton")||t.includes("gym")||t.includes("fitness")||t.includes("sports")||t.includes("football")||t.includes("skipping"))&&(G="Sports & Fitness");const L=i.replace(Qn,"").trim();try{const N=await cs(L,z,G);if(N&&N.length>0){const W=N.slice(0,3).map(h=>`• **${h.name}** — ₹${h.price.toLocaleString("en-IN")} (*${h.category}*)`).join(`
`);return v(`Here is what I found for you in our catalog:

${W}`,[...N.slice(0,2).map(h=>({label:`View ${h.name.slice(0,20)}...`,url:`#/products/${h.product_id}`})),{label:"🛍️ All Products",url:"#/products"}])}else return v("Aapke search ke anusaar koi product nahi mila. Aap hamare catalog me **Shoes**, **Headphones**, **Smartwatches**, **Shirts**, ya **Memory Foam Pillows** search kar sakte hain.",[{label:"🛍️ Browse All Products",url:"#/products"}])}catch{}}if(_){const S=ue();if(!ge()||!S||!S.customer_id)return v(`🔒 **Login Required**

Support ticket create karne ya human agent se judne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/support"}]);try{const z=await ka({customerId:S.customer_id,description:i,category:t.includes("payment")?"Payment Issue":t.includes("ship")||t.includes("delay")?"Shipping Delay":"General Support",priority:"High",orderId:o||void 0});return t.includes("human")||t.includes("agent")||t.includes("escalate")||t.includes("baat karni")||t.includes("insan")||t.includes("adhikari")?(await Sa(z.ticket_id,"Customer explicitly requested Tier 2 Human Support assistance."),v(`I understand your concern. I have created **Support Ticket ${z.ticket_id}** and escalated it directly to our **Tier 2 Human Support Manager**.

A human representative will review your issue and reach out shortly.`,[{label:`Check Ticket ${z.ticket_id}`,url:"#/support"}])):v(`I have created Support Ticket **${z.ticket_id}** for you with High priority.

Status: **${z.status}** (Assigned to: ${z.assigned_to})`,[{label:"View in Support Center",url:"#/support"}])}catch(z){return v(`Ticket note: ${z.message}`)}}return v(`Main aapka sawaal samajh nahi paaya. Main ShopSathi AI Assistant hoon, aur main in cheezon me madad kar sakta hoon:

• **Order Track**: *'Where is my order ORD1001?'*
• **Return Item**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Cancel Order**: *'Cancel order ORD1005'*
• **Search Products**: *'Show running shoes under 2000'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Agent**: *'Talk to human support'*`,[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Explore Catalog",url:"#/products"},{label:"🎫 Support Center",url:"#/support"}])}function Yn(){var De,Ie,He,Ye,X;const e=document.createElement("div");e.className="ai-launcher-wrapper",e.innerHTML=`
    <!-- Floating Button -->
    <button class="ai-fab" id="ai-fab" aria-label="Ask ShopSathi AI">
      <span class="ai-fab-icon">${aa(24)}</span>
      <span class="ai-fab-label">Ask ShopSathi</span>
    </button>

    <!-- Quick menu -->
    <div class="ai-menu" id="ai-menu">
      <div class="ai-menu-header">
        <div class="flex items-center gap-3">
          ${Fe(28)}
          <div>
            <h4 style="margin:0;font-size:0.95rem;">Ask ShopSathi</h4>
            <p style="margin:0;font-size:0.75rem;color:var(--color-text-tertiary);">AI Shopping & Customer Support</p>
          </div>
        </div>
        <button class="btn-icon" id="ai-menu-close" aria-label="Close" style="font-size:1.2rem;opacity:0.6;">&times;</button>
      </div>
      <div class="ai-menu-options">
        <button class="ai-option-btn" id="ai-open-chat">
          <span class="ai-option-icon">💬</span>
          <div>
            <strong>Chat with ShopSathi</strong>
            <span>AI Assistant • Instant API actions</span>
          </div>
        </button>
        <button class="ai-option-btn" id="ai-open-voice">
          <span class="ai-option-icon">🎙️</span>
          <div>
            <strong>Talk to ShopSathi Voice</strong>
            <span>Web Speech Engine • Hands-Free Voice</span>
          </div>
        </button>
      </div>
      <div class="ai-quick-actions">
        <span class="ai-quick-label">Quick Actions</span>
        <div class="ai-chips">
          <button class="ai-chip" data-action="track">📦 Track order</button>
          <button class="ai-chip" data-action="cancel">❌ Cancel order</button>
          <button class="ai-chip" data-action="return">↩️ Return item</button>
          <button class="ai-chip" data-action="refund">💰 Check refund</button>
          <button class="ai-chip" data-action="search">🔍 Find product</button>
          <button class="ai-chip" data-action="ticket">🎫 Support ticket</button>
        </div>
      </div>
    </div>

    <!-- Chat Panel -->
    <div class="ai-panel" id="ai-panel">
      <div class="ai-panel-header">
        <div class="flex items-center gap-3">
          ${Fe(28)}
          <div>
            <h4 style="margin:0;font-size:0.95rem;">ShopSathi Smart AI</h4>
            <div class="flex items-center gap-1">
              <span class="badge badge-success" id="ai-engine-badge" style="font-size:0.65rem;padding:2px 6px;">● Smart Grounded AI</span>
            </div>
          </div>
        </div>
        <div class="flex gap-1 items-center">
          <button type="button" class="btn btn-ghost btn-sm" id="ai-new-chat-btn" title="New Conversation" style="font-size:0.72rem;padding:4px 7px;">New</button>
          <button type="button" class="btn btn-ghost btn-sm" id="ai-history-btn" title="Conversation History" style="font-size:0.72rem;padding:4px 7px;">History</button>
          <button type="button" class="btn btn-ghost btn-sm" id="ai-clear-chat-btn" title="Clear Current Conversation" style="font-size:0.72rem;padding:4px 7px;color:var(--color-error);">Clear</button>
          <button type="button" class="btn-icon" id="ai-panel-voice" aria-label="Switch to voice" title="Switch to Real-Time Voice" style="color:var(--color-accent);">${ht(18)}</button>
          <button type="button" class="btn-icon" id="ai-panel-close" aria-label="Close" style="font-size:1.3rem;opacity:0.6;">&times;</button>
        </div>
      </div>

      <!-- History Drawer -->
      <div class="ai-history-drawer" id="ai-history-drawer" style="display:none;"></div>

      <div class="ai-panel-body" id="ai-chat-body"></div>

      <!-- Compare Selection Bar (when user selects 2 products inside chat) -->
      <div class="ai-compare-bar" id="ai-compare-bar" style="display:none;">
        <span id="ai-compare-bar-text" class="text-xs"></span>
        <div class="flex gap-1">
          <button type="button" class="btn btn-primary btn-sm" id="ai-run-compare-btn" style="font-size:0.72rem;padding:3px 10px;">Compare Now</button>
          <button type="button" class="btn btn-ghost btn-sm" id="ai-clear-compare-btn" style="font-size:0.72rem;padding:3px 6px;">&times;</button>
        </div>
      </div>

      <div class="ai-panel-chips">
        <button type="button" class="ai-chip" data-msg="I need running shoes under ₹3,000">👟 Shoes &lt; ₹3,000</button>
        <button type="button" class="ai-chip" data-msg="5000 ke andar achhe headphones dikhao">🎧 Headphones &lt; ₹5k</button>
        <button type="button" class="ai-chip" data-msg="Recommend a gift for my brother">🎁 Gift ideas</button>
        <button type="button" class="ai-chip" data-msg="Compare PRD101 vs PRD113">⚖️ Compare Audio</button>
        <button type="button" class="ai-chip" data-msg="Mera order kaha tak pahuncha?">📦 Order Status</button>
        <button type="button" class="ai-chip" data-msg="Show skincare products under 700">✨ Skincare</button>
      </div>
      <div class="ai-panel-input">
        <input type="text" id="ai-chat-input" class="form-input" placeholder="Ask in English, Hindi, or Hinglish..." aria-label="Chat message">
        <button type="button" class="btn btn-primary btn-icon" id="ai-send-btn" aria-label="Send">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    </div>

    <!-- Voice Panel -->
    <div class="ai-voice-panel" id="ai-voice-panel">
      <div class="ai-panel-header">
        <div class="flex items-center gap-3">
          ${Fe(28)}
          <div>
            <h4 style="margin:0;font-size:0.95rem;">ShopSathi Voice Agent</h4>
            <div class="flex items-center gap-1">
              <span class="badge badge-accent" style="font-size:0.65rem;padding:2px 6px;">Real-Time Voice</span>
              <span style="font-size:0.65rem;color:var(--color-text-tertiary);">Web Speech API</span>
            </div>
          </div>
        </div>
        <button class="btn-icon" id="ai-voice-close" aria-label="Close" style="font-size:1.3rem;opacity:0.6;">&times;</button>
      </div>
      <div class="ai-voice-body">
        <!-- Voice Language Selector -->
        <div class="voice-lang-bar" style="display:flex;gap:8px;justify-content:center;margin-bottom:12px;">
          <button class="btn btn-sm btn-primary voice-lang-btn" id="lang-en" data-lang="en-IN" style="font-size:0.75rem;padding:3px 10px;">English / Hinglish (en-IN)</button>
          <button class="btn btn-sm btn-outline voice-lang-btn" id="lang-hi" data-lang="hi-IN" style="font-size:0.75rem;padding:3px 10px;">हिंदी (hi-IN)</button>
        </div>

        <div class="ai-voice-visual">
          <div class="ai-voice-ring" id="voice-ring"></div>
          <div class="ai-voice-icon" id="voice-icon">${ht(44)}</div>
        </div>

        <div class="ai-voice-status-wrap">
          <span class="badge badge-neutral" id="voice-state-badge">Ready</span>
          <p class="ai-voice-status" id="voice-status">Tap Start Conversation to speak</p>
          <p class="ai-voice-hint" id="voice-hint">Supports English, Hindi & Hinglish voice input</p>
        </div>

        <!-- Voice Live Transcript Box -->
        <div class="voice-transcript-box" id="voice-transcript-box" style="display:none;">
          <div class="voice-transcript-line" id="voice-user-transcript"></div>
          <div class="voice-transcript-line bot" id="voice-agent-transcript"></div>
        </div>

        <div class="ai-voice-controls">
          <button class="btn btn-lg btn-primary ai-voice-start" id="voice-start-btn">
            ${ht(20)} Start Conversation
          </button>
          <div class="flex gap-2 justify-center" id="voice-active-controls" style="display:none;width:100%;">
            <button class="btn btn-outline btn-sm" id="voice-mute-btn" title="Mute Microphone">
              🎙️ <span id="mute-label">Mute</span>
            </button>
            <button class="btn btn-outline btn-sm" id="voice-speaker-btn" title="Toggle Audio Output">
              🔊 Speaker
            </button>
            <button class="btn btn-danger btn-sm" id="voice-stop-btn">
              End Call
            </button>
          </div>
        </div>

        <div class="ai-voice-phone-bar">
          <span style="font-size:0.75rem;color:var(--color-text-tertiary);">For further assistance, contact support:</span>
          <span class="voice-phone-link" style="font-size:0.85rem;font-weight:600;color:var(--color-primary);">
            📧 support@shopsathi.ai
          </span>
        </div>

        <div class="ai-voice-info-chips">
          <button class="ai-chip voice-demo-chip" data-speak="Mera order ORD1001 kaha hai?">"Mera order ORD1001 kaha hai?"</button>
          <button class="ai-chip voice-demo-chip" data-speak="ORD1003 return karna hai">"ORD1003 return karna hai"</button>
          <button class="ai-chip voice-demo-chip" data-speak="Check refund status for ORD1004">"Check refund for ORD1004"</button>
          <button class="ai-chip voice-demo-chip" data-speak="Show me running shoes under 2000">"Shoes under 2000"</button>
          <button class="ai-chip voice-demo-chip" data-speak="Human support se baat karni hai">"Human agent se baat karni hai"</button>
        </div>
      </div>
    </div>
  `;let a=!1,i=!1,t=!1,s=!1,o=!1,d=!1,r=!1,c="en-IN",p=null,l=typeof window<"u"?window.speechSynthesis:null;const m=e.querySelector("#ai-fab"),k=e.querySelector("#ai-menu"),y=e.querySelector("#ai-panel"),_=e.querySelector("#ai-voice-panel");function A(){a=i=t=!1,k.classList.remove("open"),y.classList.remove("open"),_.classList.remove("open"),m.classList.remove("active"),s&&le(!0)}function w(){A(),a=!0,k.classList.add("open"),m.classList.add("active")}function F(){var f;A(),i=!0,y.classList.add("open"),m.classList.add("active"),(f=e.querySelector("#ai-chat-input"))==null||f.focus()}function b(){A(),t=!0,_.classList.add("open"),m.classList.add("active")}m.addEventListener("click",()=>{a||i||t?A():w()}),e.querySelector("#ai-menu-close").addEventListener("click",A),e.querySelector("#ai-panel-close").addEventListener("click",A),e.querySelector("#ai-voice-close").addEventListener("click",A),e.querySelector("#ai-open-chat").addEventListener("click",F),e.querySelector("#ai-open-voice").addEventListener("click",b),e.querySelector("#ai-panel-voice").addEventListener("click",b),e.querySelectorAll(".ai-menu-options + .ai-quick-actions .ai-chip").forEach(f=>{f.addEventListener("click",()=>{const C=f.dataset.action;A();const U={track:"#/orders",cancel:"#/orders",return:"#/returns",refund:"#/returns",search:"#/products",ticket:"#/support"};U[C]&&(window.location.hash=U[C])})});const q=e.querySelector("#ai-chat-input"),R=e.querySelector("#ai-chat-body"),E=e.querySelector("#ai-send-btn"),v=e.querySelector("#ai-history-drawer"),O=e.querySelector("#ai-compare-bar"),B=e.querySelector("#ai-compare-bar-text"),S=e.querySelector("#ai-engine-badge");let z=null,G=null,L=[];function N(){const f=ue(),C=ge()&&(f!=null&&f.name)?`, <strong>${n(f.name.split(" ")[0])}</strong>`:"";R.innerHTML=`
      <div class="ai-message ai-message-bot" id="ai-welcome-bubble">
        <div class="ai-avatar">${Fe(24)}</div>
        <div class="ai-bubble">
          <p>Namaste${C}! I'm <strong>ShopSathi AI</strong>, your smart shopping &amp; order assistant.</p>
          <p style="margin-top:6px;font-size:0.82rem;color:var(--color-text-secondary);">Ask in English, Hindi, or Hinglish for:</p>
          <ul style="margin-top:6px;padding-left:16px;font-size:0.82rem;line-height:1.55;">
            <li>Smart discovery: <em>"Running shoes under ₹3,000"</em> or <em>"Gift for brother"</em></li>
            <li>Comparisons: <em>"Compare PRD101 vs PRD113"</em></li>
            <li>Orders &amp; returns: <em>"Mera order ORD1001 kaha hai?"</em></li>
          </ul>
        </div>
      </div>`}N(),xs().then(f=>{S&&f&&(S.textContent=f.gemini_configured?`● Gemini (${f.model})`:"● Smart Grounded AI")}).catch(()=>{}),ia(f=>{f==="user-changed"&&(z=null,L=[],W(),N(),v&&(v.style.display="none"))});function W(){if(!(!O||!B)){if(L.length===0){O.style.display="none";return}O.style.display="flex",B.textContent=L.length===1?`Selected ${L[0]} — pick 1 more to compare`:`Ready to compare: ${L.join(" vs ")}`}}function h(f){return!Array.isArray(f)||f.length===0?"":`
      <div class="ai-rec-grid">
        ${f.map(C=>{const U=JSON.stringify(C).replace(/'/g,"&#39;"),I=(C.stock||0)>0;return`
            <div class="ai-rec-card" data-pid="${n(C.product_id)}">
              <a href="#/products/${n(C.product_id)}" class="ai-rec-img-link">
                <img src="${ot(C.image_url)}" alt="${n(C.name)}" onerror="this.onerror=null;this.src='${Pe}';" />
              </a>
              <div class="ai-rec-meta">
                <a href="#/products/${n(C.product_id)}" class="ai-rec-title">${n(C.name)}</a>
                <div class="ai-rec-sub">
                  <strong>₹${Number(C.price).toLocaleString("en-IN")}</strong>
                  ${C.mrp>C.price?`<span class="ai-rec-mrp">₹${Number(C.mrp).toLocaleString("en-IN")}</span>`:""}
                  <span class="ai-rec-rating">★ ${Number(C.rating||4.4).toFixed(1)}</span>
                </div>
                ${C.reason?`<div class="ai-rec-reason">${n(C.reason)}</div>`:""}
                <div class="ai-rec-actions">
                  <button type="button" class="btn btn-primary btn-sm ai-rec-add-btn" data-product='${U}' ${I?"":"disabled"}>
                    ${I?"+ Cart":"Out"}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm ai-rec-compare-btn" data-pid="${n(C.product_id)}">
                    Compare
                  </button>
                </div>
              </div>
            </div>`}).join("")}
      </div>`}function D(f){if(!f||!Array.isArray(f.products)||f.products.length<2)return"";const C=f.products,U=(f.spec_keys||[]).slice(0,4);return`
      <div class="ai-compare-card">
        <div class="ai-compare-header">Product Comparison</div>
        <div class="ai-compare-table-wrap">
          <table class="ai-compare-table">
            <thead>
              <tr>
                <th>Spec</th>
                ${C.map(I=>`<th><a href="#/products/${n(I.product_id)}">${n(I.name.slice(0,22))}</a></th>`).join("")}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Price</td>
                ${C.map(I=>`<td><strong>₹${Number(I.price).toLocaleString("en-IN")}</strong>${I.discount_percent>0?` <span class="text-success">(${I.discount_percent}% off)</span>`:""}</td>`).join("")}
              </tr>
              <tr>
                <td>Rating</td>
                ${C.map(I=>`<td>${I.rating!=null?`★ ${I.rating}`:"N/A"}</td>`).join("")}
              </tr>
              <tr>
                <td>Stock</td>
                ${C.map(I=>`<td>${I.in_stock?`${I.stock} left`:"Out of stock"}</td>`).join("")}
              </tr>
              <tr>
                <td>Brand</td>
                ${C.map(I=>`<td>${n(I.brand||"Not specified")}</td>`).join("")}
              </tr>
              ${U.map(I=>`
                <tr>
                  <td>${n(I)}</td>
                  ${C.map(Y=>{var ee;return`<td>${n(((ee=Y.specifications)==null?void 0:ee[I])||"Not specified")}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`}function u(f){f.querySelectorAll(".ai-rec-add-btn").forEach(C=>{C.addEventListener("click",async()=>{const U=JSON.parse(C.dataset.product);C.disabled=!0;const I=await St(U,1);C.disabled=(U.stock||0)<=0,I&&g(`${U.name} added to cart`,"success")})}),f.querySelectorAll(".ai-rec-compare-btn").forEach(C=>{C.addEventListener("click",()=>{const U=C.dataset.pid;L.includes(U)?L=L.filter(I=>I!==U):(L.length>=2&&L.shift(),L.push(U)),W()})})}function P({text:f,products:C=[],comparison:U=null,actions:I=[],usedGemini:Y=!1,fallbackReason:ee=null}){const Le=document.createElement("div");Le.className="ai-message ai-message-bot";const dt=Zn(f),Ta=h(C),Da=D(U),Ia=I&&I.length>0?`<div class="ai-bubble-actions" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
          ${I.map(Ft=>`<a href="${n(Ft.url)}" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:4px 8px;">${n(Ft.label)}</a>`).join("")}
        </div>`:"",Ma=Y?'<div class="ai-source-note">Powered by Gemini (Catalog Grounded)</div>':ee&&ee!=="missing_api_key"?`<div class="ai-source-note">Grounded Catalog Fallback (${n(ee)})</div>`:"";Le.innerHTML=`
      <div class="ai-avatar">${Fe(24)}</div>
      <div class="ai-bubble">
        ${dt}
        ${Ta}
        ${Da}
        ${Ia}
        ${Ma}
      </div>`,R.appendChild(Le),u(Le),R.scrollTop=R.scrollHeight}async function x(f){var Y;if(!f||!f.trim())return;const C=f.trim();G=null;const U=document.createElement("div");U.className="ai-message ai-message-user",U.innerHTML=`<div class="ai-bubble">${n(C)}</div>`,R.appendChild(U),q.value="",R.scrollTop=R.scrollHeight;const I=document.createElement("div");I.className="ai-message ai-message-bot",I.innerHTML=`<div class="ai-avatar">${Fe(24)}</div><div class="ai-bubble ai-typing"><span></span><span></span><span></span></div>`,R.appendChild(I),R.scrollTop=R.scrollHeight;try{const ee=await _s({message:C,conversationId:z});I.remove(),ee.conversation_id&&(z=ee.conversation_id),P({text:ee.reply,products:ee.products,comparison:ee.comparison,actions:ee.actions,usedGemini:ee.used_gemini,fallbackReason:ee.fallback_reason})}catch(ee){if(ee.status!==429&&ee.status!==403)try{const dt=await Qt(C);I.remove(),P({text:dt.text,actions:dt.actions,usedGemini:!1,fallbackReason:"offline_fallback"});return}catch{}I.remove(),G=C;const Le=document.createElement("div");Le.className="ai-message ai-message-bot",Le.innerHTML=`
        <div class="ai-avatar">${Fe(24)}</div>
        <div class="ai-bubble" style="border-left:3px solid var(--color-error);">
          <p>${n(ee.message||"Sorry, I encountered an issue processing that.")}</p>
          <div class="ai-retry-row" style="margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm ai-retry-btn">↻ Retry</button>
          </div>
        </div>`,(Y=Le.querySelector(".ai-retry-btn"))==null||Y.addEventListener("click",()=>{Le.remove(),G&&x(G)}),R.appendChild(Le),R.scrollTop=R.scrollHeight}}(De=e.querySelector("#ai-run-compare-btn"))==null||De.addEventListener("click",async()=>{if(L.length<2){g("Select 2 products to compare","info");return}const f=[...L];L=[],W(),await x(`Compare ${f.join(" vs ")}`)}),(Ie=e.querySelector("#ai-clear-compare-btn"))==null||Ie.addEventListener("click",()=>{L=[],W()}),(He=e.querySelector("#ai-new-chat-btn"))==null||He.addEventListener("click",()=>{z=null,L=[],W(),N(),v&&(v.style.display="none"),g("Started new conversation","info")}),(Ye=e.querySelector("#ai-clear-chat-btn"))==null||Ye.addEventListener("click",async()=>{const f=z;if(z=null,L=[],W(),N(),f)try{await Ps(f)}catch{}v&&(v.style.display="none"),g("Conversation cleared","info")}),(X=e.querySelector("#ai-history-btn"))==null||X.addEventListener("click",async()=>{if(v){if(v.style.display!=="none"){v.style.display="none";return}v.style.display="block",v.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Loading conversations...</div>';try{const f=await Es();if(!f||f.length===0){v.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">No saved conversations yet.</div>';return}v.innerHTML=`
        <div class="ai-history-list">
          ${f.map(C=>`
            <button type="button" class="ai-history-item" data-cid="${n(C.conversation_id)}">
              <span>${n(C.title)}</span>
              <span class="text-xs text-secondary">${C.message_count} msgs</span>
            </button>
          `).join("")}
        </div>`,v.querySelectorAll(".ai-history-item").forEach(C=>{C.addEventListener("click",async()=>{const U=C.dataset.cid;try{const I=await qs(U);z=I.conversation_id,v.style.display="none",R.innerHTML="";for(const Y of I.messages)if(Y.role==="user"){const ee=document.createElement("div");ee.className="ai-message ai-message-user",ee.innerHTML=`<div class="ai-bubble">${n(Y.content)}</div>`,R.appendChild(ee)}else P({text:Y.content})}catch(I){g(I.message||"Unable to load conversation","error")}})})}catch{v.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Unable to load history.</div>'}}}),E.addEventListener("click",()=>x(q.value)),q.addEventListener("keydown",f=>{f.key==="Enter"&&x(q.value)}),e.querySelectorAll(".ai-panel-chips .ai-chip").forEach(f=>{f.addEventListener("click",()=>x(f.dataset.msg))});const J=e.querySelector("#voice-start-btn"),K=e.querySelector("#voice-stop-btn"),Z=e.querySelector("#voice-mute-btn"),Q=e.querySelector("#mute-label"),ne=e.querySelector("#voice-speaker-btn"),j=e.querySelector("#voice-active-controls"),V=e.querySelector("#voice-status"),se=e.querySelector("#voice-hint"),te=e.querySelector("#voice-state-badge"),H=e.querySelector("#voice-ring"),oe=e.querySelector("#voice-transcript-box"),ce=e.querySelector("#voice-user-transcript"),_e=e.querySelector("#voice-agent-transcript"),ie=e.querySelector("#lang-en"),re=e.querySelector("#lang-hi");let ye=!1,de=!1,me=[];function Ae(){l&&l.getVoices&&(me=l.getVoices()||[])}l&&(Ae(),typeof l.onvoiceschanged<"u"&&(l.onvoiceschanged=()=>Ae()));function Ne(f){if((!me||me.length===0)&&Ae(),!me||me.length===0)return null;const C=(f||"en-IN").toLowerCase(),U=C.split("-")[0];let I=me.find(Y=>Y.lang&&Y.lang.toLowerCase()===C);return I||(I=me.find(Y=>Y.lang&&Y.lang.toLowerCase().startsWith(U)),I)||U==="en"&&(I=me.find(Y=>Y.lang&&(Y.lang.includes("en-GB")||Y.lang.includes("en-US"))),I)?I:me.find(Y=>Y.default)||me[0]||null}function Oe(f){if(c=f,f==="hi-IN"?(re==null||re.classList.remove("btn-outline"),re==null||re.classList.add("btn-primary"),ie==null||ie.classList.remove("btn-primary"),ie==null||ie.classList.add("btn-outline"),se&&(se.textContent="हिंदी वॉइस इनपुट सक्रिय (hi-IN)")):(ie==null||ie.classList.remove("btn-outline"),ie==null||ie.classList.add("btn-primary"),re==null||re.classList.remove("btn-primary"),re==null||re.classList.add("btn-outline"),se&&(se.textContent="Supports English & Hinglish voice input (en-IN)")),p){const C=ye;Se(),p.lang=c,C&&s&&!o&&!de&&!r&&setTimeout(()=>ve(),100)}}ie==null||ie.addEventListener("click",()=>Oe("en-IN")),re==null||re.addEventListener("click",()=>Oe("hi-IN"));function ae(f,C,U){const I={Ready:"badge-neutral",Connecting:"badge-warning",Connected:"badge-success",Listening:"badge-accent",Processing:"badge-primary",Speaking:"badge-success",Error:"badge-error",Ended:"badge-neutral"};te.className=`badge ${I[f]||"badge-neutral"}`,te.textContent=f,C&&(V.textContent=C),U&&(se.textContent=U),H.className="ai-voice-ring",f==="Connecting"||f==="Processing"?H.classList.add("active"):f==="Listening"?H.classList.add("listening"):f==="Speaking"&&H.classList.add("speaking")}function ve(){if(!(!s||o||de||r||ye)&&!(!p&&(p=Te(),!p)))try{p.start()}catch{}}function Se(){if(p&&ye)try{p.stop()}catch{}ye=!1}async function Ee(f,C){if(_e.innerHTML=`<strong>ShopSathi:</strong> ${n(f)}`,d||!l){de=!1,r=!1,s&&!o&&(ae("Listening",d?"Speaker Muted (Text Displayed)":"Speech Output Unavailable","Listening for your voice..."),ve()),C&&C();return}l.cancel(),de=!0,Se(),ae("Speaking","ShopSathi is speaking...","Voice Agent Active • Synthesizing Speech");const U=Xn(f),I=new SpeechSynthesisUtterance(U);I.lang=c,I.rate=1,I.pitch=1;const Y=Ne(c);Y&&(I.voice=Y),I.onend=()=>{de=!1,r=!1,s&&!o&&(ae("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish"),ve()),C&&C()},I.onerror=()=>{de=!1,r=!1,s&&!o&&(ae("Listening","Listening...","Tap mute or speak"),ve()),C&&C()},l.speak(I)}async function qe(f){if(!f||!f.trim()||r)return;const C=typeof performance<"u"?performance.now():Date.now();r=!0,Se(),ae("Processing","Processing with ShopSathi AI...","Executing API tools..."),ce.innerHTML=`<strong>You:</strong> "${n(f)}"`,oe.style.display="block";try{const U=await Qt(f),I=typeof performance<"u"?performance.now():Date.now(),Y=Math.round(I-C);se&&U.diagnostics&&(se.textContent=`⚡ E2E Latency: ${Y}ms (Intent: ${U.diagnostics.intentDetectionMs}ms | API: ${U.diagnostics.apiLatencyMs}ms)`),await Ee(U.text)}catch{r=!1,await Ee("Sorry, I encountered an issue processing that. Please try again.")}}function Te(){const f=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null;if(!f)return ae("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge."),null;try{const C=new f;return C.continuous=!0,C.interimResults=!1,C.lang=c,C.onstart=()=>{ye=!0,!de&&!r&&ae("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish")},C.onresult=U=>{if(!U.results||U.results.length===0)return;const I=U.results.length-1,Y=U.results[I];if(!Y||!Y[0])return;const ee=Y[0].transcript;ee&&ee.trim()&&!r&&qe(ee.trim())},C.onerror=U=>{ye=!1,U.error==="not-allowed"||U.error==="permission-denied"?(ae("Error","Microphone Access Denied","Please allow microphone access in your browser settings (click the lock/mic icon in the address bar)."),le(!1)):U.error==="audio-capture"?(ae("Error","No Microphone Detected","No audio capture device found. Please connect a microphone."),le(!1)):U.error==="network"?(ae("Error","Network Error","Speech recognition requires an active internet connection."),le(!1)):U.error==="no-speech"?s&&!o&&!r&&!de&&(ae("Listening","Listening for speech...","Please speak clearly into your microphone"),ve()):s&&!de&&!r&&ve()},C.onend=()=>{ye=!1,s&&!o&&!r&&!de&&setTimeout(()=>ve(),150)},C}catch(C){return ae("Error","Microphone Initialization Failed",C.message),null}}function T(){if(s=!0,o=!1,r=!1,de=!1,ye=!1,oe.style.display="block",!(typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null)){s=!1,ae("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge.");return}if(J.style.display="none",j.style.display="flex",ae("Connecting","Initializing Voice Agent...","Requesting microphone permission..."),p=Te(),!p){s=!1,j.style.display="none",J.style.display="inline-flex";return}Ee(c==="hi-IN"?"नमस्ते! शॉपसाथी वॉइस सपोर्ट में आपका स्वागत है। मैं आपकी क्या मदद कर सकता हूँ?":"Namaste! ShopSathi Voice Support is active. How can I help you today?",()=>{ve()})}function le(f=!0){s=!1,r=!1,de=!1,l&&l.cancel(),Se(),p=null,j.style.display="none",J.style.display="inline-flex",f&&ae("Ended","Call ended","Tap Start Conversation to reconnect")}return J.addEventListener("click",T),K.addEventListener("click",()=>le(!0)),Z.addEventListener("click",()=>{o=!o,o?(Q.textContent="Unmute",Z.classList.add("btn-danger"),Se(),ae("Connected","Microphone Muted","Tap Unmute to speak")):(Q.textContent="Mute",Z.classList.remove("btn-danger"),ae("Listening","Listening...","Speak now"),ve())}),ne.addEventListener("click",()=>{d=!d,d?(ne.innerHTML="🔇 Speaker Off",ne.classList.add("btn-warning"),l&&l.speaking&&l.cancel(),de=!1,ae("Listening","Speaker Muted","Audio responses will appear as text only"),ve()):(ne.innerHTML="🔊 Speaker",ne.classList.remove("btn-warning"),ae("Listening","Speaker Active","Listening for speech"))}),e.querySelectorAll(".voice-demo-chip").forEach(f=>{f.addEventListener("click",()=>{const C=f.dataset.speak;s?qe(C):(T(),setTimeout(()=>qe(C),1500))})}),window.addEventListener("open-ai-panel",f=>{const C=(f==null?void 0:f.detail)||{};if(C.mode==="voice"){b();return}if(C.mode==="chat"){F(),C.prefill&&q&&(q.value=`Tell me about ${C.prefill}`,q.focus());return}i||t||w()}),e}function Zn(e){return e?e.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/\n\n/g,"<br><br>").replace(/\n/g,"<br>"):""}async function ei(e){var i,t;e.innerHTML=`
    <div class="page-content home-page">
      <!-- A. Promotional Hero Banner -->
      <section class="store-hero">
        <div class="container">
          <div class="store-hero-card">
            <div class="store-hero-copy">
              <span class="store-hero-pill">100 Curated Products • 6 Categories</span>
              <h1>Smart Shopping.<br><span class="text-cyan-accent">Better Choices.</span></h1>
              <p class="store-hero-subtitle">
                Discover quality electronics, everyday fashion, footwear, home appliances, skincare, and fitness gear — backed by an instant English, Hindi &amp; Hinglish AI shopping companion.
              </p>
              <div class="store-hero-ctas">
                <a href="#/products" class="btn btn-primary btn-lg">Shop Now</a>
                <a href="#/products?sort=discount_desc" class="btn btn-hero-ghost btn-lg" id="hero-deals-cta">Explore Deals</a>
              </div>
              <div class="store-hero-highlights">
                <span>Free Delivery ₹499+</span>
                <span>7-Day Easy Returns</span>
                <span>UPI • Cards • COD</span>
              </div>
            </div>
            <div class="store-hero-media">
              <img
                src="/static/images/hero-storefront.svg"
                alt="ShopSathi AI curated storefront showcase"
                class="store-hero-img"
                onerror="this.style.display='none';"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- B. Category Navigation (6 Categories) -->
      <section class="home-section" id="home-categories-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Shop by Category</h2>
              <p class="text-secondary text-sm">Explore 100 products across six essential departments</p>
            </div>
            <a href="#/products" class="section-view-all">View All 100 Products &rarr;</a>
          </div>
          <div class="category-cards-grid" id="home-categories-grid">
            ${Array(6).fill('<div class="skeleton" style="height:176px;border-radius:16px;"></div>').join("")}
          </div>
        </div>
      </section>

      <!-- C. Deal of the Day -->
      <section class="home-section home-section-tinted">
        <div class="container">
          <div class="section-header-row">
            <div>
              <div class="flex items-center gap-2">
                <h2>Deal of the Day</h2>
                <span class="badge badge-accent">Up to 50% OFF</span>
              </div>
              <p class="text-secondary text-sm">Top markdowns across Electronics, Fashion, Footwear &amp; Home</p>
            </div>
            <a href="#/products?sort=discount_desc" class="section-view-all">See All Deals &rarr;</a>
          </div>
          <div class="products-grid" id="home-deals-grid">
            ${et(4)}
          </div>
        </div>
      </section>

      <!-- D. Trending Products -->
      <section class="home-section">
        <div class="container">
          <div class="section-header-row">
            <div>
              <h2>Trending Products</h2>
              <p class="text-secondary text-sm">Featured storefront favorites ready to ship</p>
            </div>
            <a href="#/products" class="section-view-all">Browse Catalog &rarr;</a>
          </div>
          <div class="products-grid" id="home-trending-grid">
            ${et(8)}
          </div>
        </div>
      </section>

      <!-- E. Best Sellers (Honest Demo Merchandising) -->
      <section class="home-section home-section-tinted">
        <div class="container">
          <div class="section-header-row">
            <div>
              <div class="flex items-center gap-2">
                <h2>Best Sellers</h2>
                <span class="badge badge-neutral">Popular Demo Picks</span>
              </div>
              <p class="text-secondary text-sm">Top-rated demo catalog highlights sorted by catalog rating</p>
            </div>
            <a href="#/products?sort=rating_desc" class="section-view-all">Top Rated &rarr;</a>
          </div>
          <div class="products-grid" id="home-bestsellers-grid">
            ${et(4)}
          </div>
        </div>
      </section>

      <!-- F. Shop by Category Spotlight Tabs -->
      <section class="home-section">
        <div class="container">
          <div class="section-header-row" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h2>Explore Department Picks</h2>
              <p class="text-secondary text-sm">Quick preview from every category</p>
            </div>
            <div class="category-tabs" id="home-dept-tabs">
              <button type="button" class="dept-tab active" data-cat="Electronics">Electronics</button>
              <button type="button" class="dept-tab" data-cat="Fashion">Fashion</button>
              <button type="button" class="dept-tab" data-cat="Footwear">Footwear</button>
              <button type="button" class="dept-tab" data-cat="Home">Home &amp; Kitchen</button>
              <button type="button" class="dept-tab" data-cat="Beauty & Personal Care">Beauty</button>
              <button type="button" class="dept-tab" data-cat="Sports & Fitness">Sports</button>
            </div>
          </div>
          <div class="products-grid" id="home-dept-grid">
            ${et(4)}
          </div>
        </div>
      </section>

      <!-- G. AI Shopping Assistant Promotional Section -->
      <section class="home-section">
        <div class="container">
          <div class="ai-promo-banner">
            <div class="ai-promo-content">
              <span class="badge badge-accent" style="margin-bottom:var(--space-3);">ShopSathi AI Companion</span>
              <h2>Not sure what fits your budget? Ask ShopSathi AI.</h2>
              <p>
                Find running shoes under ₹2,000, track active orders, check 7-day return eligibility, or talk hands-free in English, Hindi, or Hinglish.
              </p>
              <div class="ai-promo-actions">
                <button type="button" class="btn btn-primary btn-lg" id="home-open-ai-chat">
                  ${aa(18)} Chat with ShopSathi
                </button>
                <button type="button" class="btn btn-accent btn-lg" id="home-open-ai-voice">
                  ${ht(18)} Try Voice Assistant
                </button>
              </div>
            </div>
            <div class="ai-promo-preview">
              <div class="ai-preview-msg user">"Show me running shoes under 2000"</div>
              <div class="ai-preview-msg bot">
                <strong>ShopSathi AI:</strong> Found <strong>UltraFit Pro Running Shoes</strong> at ₹1,899 (In Stock • 7-Day Return).
              </div>
              <div class="ai-preview-msg user">"Where is my order ORD1001?"</div>
              <div class="ai-preview-msg bot">
                <strong>ShopSathi AI:</strong> Order <strong>ORD1001</strong> is Out for Delivery — arriving today by 7:00 PM.
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- H. Trust & Service Benefits -->
      <section class="home-section" style="padding-top:0;">
        <div class="container">
          <div class="trust-grid">
            <div class="trust-card card">
              <div class="trust-icon">🛡️</div>
              <h4>Secure Shopping</h4>
              <p>Protected customer isolation and verified account sessions.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">↩️</div>
              <h4>7-Day Easy Returns</h4>
              <p>Instant eligibility check and pickup on eligible items.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">💳</div>
              <h4>Multiple Payment Options</h4>
              <p>UPI, Credit/Debit Cards, and Cash on Delivery across India.</p>
            </div>
            <div class="trust-card card">
              <div class="trust-icon">🎧</div>
              <h4>24/7 Customer Support</h4>
              <p>Instant AI chat, voice assistance, and Tier-2 ticket escalation.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,(i=e.querySelector("#home-open-ai-chat"))==null||i.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat"}}))}),(t=e.querySelector("#home-open-ai-voice"))==null||t.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"voice"}}))});try{const[s,o,d,r,c]=await Promise.all([os(),Ge({sort:"discount_desc",limit:4,page:1}),Ge({featured:!0,limit:8,page:1}),Ge({sort:"rating_desc",limit:4,page:1}),Ge({category:"Electronics",limit:4,page:1})]);ti(e.querySelector("#home-categories-grid"),s),Ze(e.querySelector("#home-deals-grid"),o.items,"Deal"),Ze(e.querySelector("#home-trending-grid"),d.items),Ze(e.querySelector("#home-bestsellers-grid"),r.items,"Top Rated"),Ze(e.querySelector("#home-dept-grid"),c.items)}catch(s){console.error("Failed to populate home storefront:",s)}const a=e.querySelector("#home-dept-grid");e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(s=>{s.addEventListener("click",async()=>{e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(d=>d.classList.remove("active")),s.classList.add("active");const o=s.dataset.cat;a.innerHTML=et(4);try{const d=await Ge({category:o,limit:4,page:1});Ze(a,d.items)}catch{a.innerHTML='<p class="text-secondary">Unable to load category items right now.</p>'}})})}function ti(e,a){!e||!a||(e.innerHTML=a.map(i=>`
    <a href="#/products?category=${encodeURIComponent(i.name)}" class="category-tile card card-hover">
      <div class="category-tile-img-wrap">
        <img
          src="${i.image_url}"
          alt="${i.display_name}"
          onerror="this.onerror=null;this.src='${Pe}';"
        />
      </div>
      <div class="category-tile-meta">
        <strong>${i.display_name}</strong>
        <span>${i.count} Products</span>
      </div>
    </a>
  `).join(""))}function Ze(e,a,i=null){if(e){if(!a||a.length===0){e.innerHTML='<p class="text-secondary">No products available in this section.</p>';return}e.innerHTML=a.map(t=>wt(t,{badgeLabel:i})).join(""),xt(e)}}function et(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:200px;margin-bottom:12px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:75%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:8px;"></div>
    </div>`).join("")}let Xt=null;async function ai(e){var z,G;const a=window.location.hash,i=a.indexOf("?"),t=i!==-1?new URLSearchParams(a.slice(i)):new URLSearchParams,s={query:t.get("query")||"",category:t.get("category")||"",subcategory:t.get("subcategory")||"",brand:t.get("brand")||"",minPrice:t.get("min_price")||"",maxPrice:t.get("max_price")||"",minRating:t.get("min_rating")||"",inStock:t.get("in_stock")==="true",returnable:t.get("returnable")==="true",sort:t.get("sort")||"relevance",page:parseInt(t.get("page")||"1",10)||1,limit:16};e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="catalog-top-bar">
          <div>
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a> <span>/</span> <span id="catalog-breadcrumb-label">All Products</span>
            </nav>
            <h1 id="catalog-heading">Explore Catalog</h1>
          </div>

          <div class="catalog-sort-bar">
            <span id="result-count" class="text-secondary text-sm">Loading...</span>
            <select id="sort-select" class="form-select sort-select" aria-label="Sort products">
              <option value="relevance">Sort: Relevance</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="discount_desc">Biggest Discount</option>
              <option value="newest">Newest Arrivals</option>
            </select>
            <button type="button" class="btn btn-outline btn-sm mobile-filter-toggle" id="mobile-filter-toggle">
              Filters
            </button>
          </div>
        </div>

        <div class="catalog-layout">
          <!-- Sidebar Filters -->
          <aside class="catalog-sidebar card" id="catalog-sidebar">
            <div class="sidebar-header">
              <h3>Filters</h3>
              <button type="button" class="btn-link-clear" id="clear-all-filters">Clear All</button>
            </div>

            <!-- Search inside catalog -->
            <div class="filter-group">
              <label class="filter-label" for="search-input">Keyword Search</label>
              <div class="search-field-sm">
                <input type="text" id="search-input" class="form-input" placeholder="Name, brand, Hindi tags..." value="${M(s.query)}">
              </div>
            </div>

            <!-- Category -->
            <div class="filter-group">
              <label class="filter-label" for="category-filter">Category</label>
              <select id="category-filter" class="form-select">
                <option value="">All 6 Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Footwear">Footwear</option>
                <option value="Home">Home &amp; Kitchen</option>
                <option value="Beauty & Personal Care">Beauty &amp; Personal Care</option>
                <option value="Sports & Fitness">Sports &amp; Fitness</option>
              </select>
            </div>

            <!-- Subcategory -->
            <div class="filter-group">
              <label class="filter-label" for="subcategory-filter">Subcategory</label>
              <select id="subcategory-filter" class="form-select">
                <option value="">All Subcategories</option>
              </select>
            </div>

            <!-- Brand -->
            <div class="filter-group">
              <label class="filter-label" for="brand-filter">Brand</label>
              <select id="brand-filter" class="form-select">
                <option value="">All Brands</option>
              </select>
            </div>

            <!-- Price Range -->
            <div class="filter-group">
              <label class="filter-label">Price Range (₹)</label>
              <div class="price-inputs-row">
                <input type="number" id="min-price" class="form-input" placeholder="Min ₹" min="0" step="100" value="${M(s.minPrice)}">
                <span>–</span>
                <input type="number" id="max-price" class="form-input" placeholder="Max ₹" min="0" step="100" value="${M(s.maxPrice)}">
              </div>
              <div class="quick-budget-chips">
                <button type="button" class="budget-chip" data-max="999">Under ₹999</button>
                <button type="button" class="budget-chip" data-max="1999">Under ₹1,999</button>
                <button type="button" class="budget-chip" data-max="3999">Under ₹3,999</button>
              </div>
            </div>

            <!-- Rating -->
            <div class="filter-group">
              <label class="filter-label" for="rating-filter">Minimum Rating</label>
              <select id="rating-filter" class="form-select">
                <option value="">Any Rating</option>
                <option value="4.5">4.5★ &amp; above</option>
                <option value="4.0">4.0★ &amp; above</option>
              </select>
            </div>

            <!-- Availability & Policy -->
            <div class="filter-group filter-checks">
              <label class="checkbox-row">
                <input type="checkbox" id="instock-filter" ${s.inStock?"checked":""}>
                <span>In Stock Only</span>
              </label>
              <label class="checkbox-row">
                <input type="checkbox" id="returnable-filter" ${s.returnable?"checked":""}>
                <span>7-Day Returnable Only</span>
              </label>
            </div>
          </aside>

          <!-- Main Grid & Pagination -->
          <div class="catalog-main">
            <div class="active-filters-bar" id="active-filters-bar" style="display:none;"></div>

            <div id="products-grid" class="products-grid">
              ${Yt(8)}
            </div>

            <div id="catalog-pagination" class="pagination-bar"></div>
          </div>
        </div>
      </div>
    </div>
  `;const o=e.querySelector("#search-input"),d=e.querySelector("#category-filter"),r=e.querySelector("#subcategory-filter"),c=e.querySelector("#brand-filter"),p=e.querySelector("#min-price"),l=e.querySelector("#max-price"),m=e.querySelector("#rating-filter"),k=e.querySelector("#instock-filter"),y=e.querySelector("#returnable-filter"),_=e.querySelector("#sort-select"),A=e.querySelector("#products-grid"),w=e.querySelector("#result-count"),F=e.querySelector("#active-filters-bar"),b=e.querySelector("#catalog-pagination"),q=e.querySelector("#catalog-sidebar");d.value=s.category,_.value=s.sort,m.value=s.minRating;function R(){var N;const L=[];if(s.query&&L.push({key:"query",label:`Search: "${s.query}"`}),s.category&&L.push({key:"category",label:xe(s.category)}),s.subcategory&&L.push({key:"subcategory",label:s.subcategory}),s.brand&&L.push({key:"brand",label:`Brand: ${s.brand}`}),s.minPrice&&L.push({key:"minPrice",label:`Min ₹${s.minPrice}`}),s.maxPrice&&L.push({key:"maxPrice",label:`Max ₹${s.maxPrice}`}),s.minRating&&L.push({key:"minRating",label:`${s.minRating}★+`}),s.inStock&&L.push({key:"inStock",label:"In Stock"}),s.returnable&&L.push({key:"returnable",label:"7-Day Returnable"}),L.length===0){F.style.display="none",F.innerHTML="";return}F.style.display="flex",F.innerHTML=`
      ${L.map(W=>`
        <button type="button" class="filter-chip" data-clear-key="${W.key}">
          <span>${n(W.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `).join("")}
      <button type="button" class="btn-link-clear" id="inline-clear-filters">Clear All Filters</button>
    `,F.querySelectorAll(".filter-chip").forEach(W=>{W.addEventListener("click",()=>{const h=W.dataset.clearKey;h==="query"&&(s.query="",o.value=""),h==="category"&&(s.category="",s.subcategory="",d.value=""),h==="subcategory"&&(s.subcategory="",r.value=""),h==="brand"&&(s.brand="",c.value=""),h==="minPrice"&&(s.minPrice="",p.value=""),h==="maxPrice"&&(s.maxPrice="",l.value=""),h==="minRating"&&(s.minRating="",m.value=""),h==="inStock"&&(s.inStock=!1,k.checked=!1),h==="returnable"&&(s.returnable=!1,y.checked=!1),s.page=1,O()})}),(N=F.querySelector("#inline-clear-filters"))==null||N.addEventListener("click",B)}function E(L=[],N=[]){const W=s.subcategory;r.innerHTML='<option value="">All Subcategories</option>'+L.map(D=>`<option value="${M(D)}" ${D===W?"selected":""}>${n(D)}</option>`).join("");const h=s.brand;c.innerHTML='<option value="">All Brands</option>'+N.map(D=>`<option value="${M(D)}" ${D===h?"selected":""}>${n(D)}</option>`).join("")}function v(L,N){var h,D;if(L<=1){b.innerHTML="";return}let W="";for(let u=1;u<=L;u++)u===1||u===L||u>=N-1&&u<=N+1?W+=`<button type="button" class="btn btn-sm ${u===N?"btn-primary":"btn-outline"} page-btn" data-page="${u}">${u}</button>`:(u===N-2||u===N+2)&&(W+='<span class="text-secondary" style="padding:0 4px;">...</span>');b.innerHTML=`
      <button type="button" class="btn btn-sm btn-outline" id="pg-prev" ${N===1?"disabled":""}>&larr; Prev</button>
      ${W}
      <button type="button" class="btn btn-sm btn-outline" id="pg-next" ${N===L?"disabled":""}>Next &rarr;</button>
    `,(h=b.querySelector("#pg-prev"))==null||h.addEventListener("click",()=>{s.page>1&&(s.page-=1,O(),window.scrollTo({top:0,behavior:"smooth"}))}),(D=b.querySelector("#pg-next"))==null||D.addEventListener("click",()=>{s.page<L&&(s.page+=1,O(),window.scrollTo({top:0,behavior:"smooth"}))}),b.querySelectorAll(".page-btn").forEach(u=>{u.addEventListener("click",()=>{s.page=parseInt(u.dataset.page,10),O(),window.scrollTo({top:0,behavior:"smooth"})})})}async function O(){var W,h;A.innerHTML=Yt(8),R();const L=e.querySelector("#catalog-heading"),N=e.querySelector("#catalog-breadcrumb-label");if(s.category){const D=xe(s.category);L&&(L.textContent=D),N&&(N.textContent=D)}else s.query?(L&&(L.textContent=`Results for "${s.query}"`),N&&(N.textContent="Search")):(L&&(L.textContent="All Products"),N&&(N.textContent="All Products"));try{const D=await Ge({query:s.query,category:s.category,subcategory:s.subcategory,brand:s.brand,minPrice:s.minPrice,maxPrice:s.maxPrice,minRating:s.minRating,inStock:s.inStock,returnable:s.returnable,sort:s.sort,page:s.page,limit:s.limit});if(E(D.subcategories,D.brands),!D.items||D.items.length===0){A.innerHTML=`
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>Try clearing one or more filters or search with a broader keyword.</p>
            <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="empty-clear-btn">Clear All Filters</button>
          </div>`,(W=A.querySelector("#empty-clear-btn"))==null||W.addEventListener("click",B),w.textContent="0 products",b.innerHTML="";return}const u=(D.page-1)*D.limit+1,P=Math.min(D.page*D.limit,D.total);w.textContent=`Showing ${u}–${P} of ${D.total} products`,A.innerHTML=D.items.map(x=>wt(x)).join(""),xt(A),v(D.total_pages,D.page)}catch(D){A.innerHTML=`
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">⚠️</div>
          <h3>Failed to load catalog</h3>
          <p>${n(D.message)}</p>
          <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="retry-btn">Try Again</button>
        </div>`,(h=A.querySelector("#retry-btn"))==null||h.addEventListener("click",O)}}function B(){s.query="",s.category="",s.subcategory="",s.brand="",s.minPrice="",s.maxPrice="",s.minRating="",s.inStock=!1,s.returnable=!1,s.sort="relevance",s.page=1,o.value="",d.value="",r.value="",c.value="",p.value="",l.value="",m.value="",k.checked=!1,y.checked=!1,_.value="relevance",O()}function S(){clearTimeout(Xt),Xt=setTimeout(()=>{s.page=1,O()},300)}o.addEventListener("input",()=>{s.query=o.value.trim(),S()}),d.addEventListener("change",()=>{s.category=d.value,s.subcategory="",s.brand="",s.page=1,O()}),r.addEventListener("change",()=>{s.subcategory=r.value,s.page=1,O()}),c.addEventListener("change",()=>{s.brand=c.value,s.page=1,O()}),p.addEventListener("input",()=>{s.minPrice=p.value,S()}),l.addEventListener("input",()=>{s.maxPrice=l.value,S()}),m.addEventListener("change",()=>{s.minRating=m.value,s.page=1,O()}),k.addEventListener("change",()=>{s.inStock=k.checked,s.page=1,O()}),y.addEventListener("change",()=>{s.returnable=y.checked,s.page=1,O()}),_.addEventListener("change",()=>{s.sort=_.value,s.page=1,O()}),e.querySelectorAll(".budget-chip").forEach(L=>{L.addEventListener("click",()=>{s.maxPrice=L.dataset.max,l.value=L.dataset.max,s.page=1,O()})}),(z=e.querySelector("#clear-all-filters"))==null||z.addEventListener("click",B),(G=e.querySelector("#mobile-filter-toggle"))==null||G.addEventListener("click",()=>{q==null||q.classList.toggle("open")}),await O()}function Yt(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:190px;margin-bottom:14px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:80%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:10px;"></div>
    </div>`).join("")}async function si(e,a){var t,s,o,d,r,c;const i=(a.id||"").toUpperCase();e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading product details...</p></div>
      </div>
    </div>`;try{const p=await ds(i),l=p.stock>0,m=Ea(p.price,p.mrp),k=pa(p.product_id),y=ot(p.image_url),_=p.rating?Number(p.rating).toFixed(1):"4.4",A=p.review_count||0;let w={};if(p.specifications)try{w=JSON.parse(p.specifications)}catch{w={}}e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products?category=${encodeURIComponent(p.category)}">${xe(p.category)}</a>
            <span>/</span>
            <span>${n(p.name)}</span>
          </nav>

          <div class="product-detail">
            <!-- Left: Gallery -->
            <div class="product-gallery-col">
              <div class="product-gallery-main card">
                ${m>0?`<span class="product-discount-badge">${m}% OFF</span>`:""}
                <img
                  id="detail-main-img"
                  src="${y}"
                  alt="${n(p.name)}"
                  class="product-detail-img"
                  onerror="this.onerror=null;this.src='${Pe}';"
                />
              </div>
              <div class="product-gallery-thumbs">
                <button type="button" class="gallery-thumb active" data-img="${y}">
                  <img src="${y}" alt="Front view" onerror="this.onerror=null;this.src='${Pe}';">
                </button>
                <button type="button" class="gallery-thumb" data-img="${y}" data-zoom="true">
                  <img src="${y}" alt="Detail view" style="transform:scale(1.18);" onerror="this.onerror=null;this.src='${Pe}';">
                </button>
              </div>
            </div>

            <!-- Right: Info & Actions -->
            <div class="product-detail-info">
              <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                <span class="badge badge-primary">${n(p.brand||"ShopSathi Select")}</span>
                <span class="badge badge-neutral">${n(xe(p.category))}</span>
                ${p.subcategory?`<span class="badge badge-accent">${n(p.subcategory)}</span>`:""}
              </div>

              <h1 style="margin-top:var(--space-3);font-size:var(--font-3xl);">${n(p.name)}</h1>

              <div class="detail-rating-row">
                <span class="detail-rating-badge">★ ${_}</span>
                <span class="text-secondary text-sm">${A} demo catalog ratings • ID: ${p.product_id}</span>
              </div>

              <div class="detail-pricing-box">
                <span class="product-detail-price">₹${Number(p.price).toLocaleString("en-IN")}</span>
                ${p.mrp&&p.mrp>p.price?`
                  <span class="detail-mrp">MRP ₹${Number(p.mrp).toLocaleString("en-IN")}</span>
                  <span class="detail-savings">Save ₹${Number(p.mrp-p.price).toLocaleString("en-IN")} (${m}% OFF)</span>
                `:""}
                <p class="text-secondary" style="font-size:0.75rem;margin-top:4px;">Inclusive of all taxes • Free delivery on orders ₹499+</p>
              </div>

              <p class="product-detail-desc">${n(p.description||"No description available.")}</p>

              <div class="product-detail-meta">
                <div class="meta-item">
                  <span class="meta-label">Availability</span>
                  <span class="badge ${l?"badge-success":"badge-error"}">
                    ${l?`In Stock (${p.stock} units)`:"Out of Stock"}
                  </span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Return Policy</span>
                  <span class="badge ${p.returnable?"badge-success":"badge-warning"}">
                    ${p.returnable?"7-Day Easy Returns":"Non-Returnable (Hygiene / Final Sale)"}
                  </span>
                </div>
              </div>

              <!-- Quantity & Primary CTAs -->
              <div class="product-detail-qty">
                <label class="form-label" for="qty-input">Quantity</label>
                <div class="qty-selector">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                  <input type="number" id="qty-input" class="form-input" value="1" min="1" max="${Math.max(1,p.stock)}" style="width:72px;text-align:center;">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
                </div>
              </div>

              <div class="product-detail-actions">
                <button type="button" class="btn btn-primary btn-lg" id="add-to-cart-btn" ${l?"":"disabled"} style="flex:1;">
                  Add to Cart
                </button>
                <button type="button" class="btn btn-secondary btn-lg" id="buy-now-btn" ${l?"":"disabled"} style="flex:1;">
                  Buy Now
                </button>
                <button type="button" class="btn btn-outline btn-lg ${k?"active":""}" id="detail-wishlist-btn" title="Save to Wishlist">
                  ${k?"♥ Saved":"♡ Wishlist"}
                </button>
              </div>

              <!-- Honest Demo Pincode Delivery Checker -->
              <div class="pincode-checker card">
                <label class="form-label" for="pincode-input">Check Delivery Estimate (Demo Estimator)</label>
                <div class="flex gap-2" style="margin-top:var(--space-2);">
                  <input type="text" id="pincode-input" class="form-input" maxlength="6" placeholder="Enter 6-digit Indian PIN (e.g. 342001)">
                  <button type="button" class="btn btn-outline" id="check-pincode-btn">Check</button>
                </div>
                <div id="pincode-result" class="text-sm" style="margin-top:var(--space-2);"></div>
              </div>

              <button type="button" class="product-ai-help" id="ask-ai-btn">
                Ask ShopSathi AI about this product
              </button>
            </div>
          </div>

          <!-- Technical Specifications & Reviews -->
          <div class="detail-lower-grid">
            <section class="card">
              <h2 style="font-size:var(--font-xl);margin-bottom:var(--space-4);">Technical Specifications</h2>
              ${Object.keys(w).length>0?`
                <table class="specs-table">
                  <tbody>
                    ${Object.entries(w).map(([E,v])=>`
                      <tr>
                        <th>${n(E)}</th>
                        <td>${n(String(v))}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              `:'<p class="text-secondary text-sm">Standard manufacturer specifications apply.</p>'}
            </section>

            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h2 style="font-size:var(--font-xl);">Customer Reviews</h2>
                <span class="badge badge-neutral">Demo Summary</span>
              </div>
              <div class="demo-review-summary">
                <div class="review-score-big">${_}<span>/5</span></div>
                <div>
                  <strong>Demo Catalog Rating</strong>
                  <p class="text-secondary text-sm">Based on ${A} seeded catalog ratings. Verified buyer review submissions will be enabled in a future phase.</p>
                </div>
              </div>
              <div class="demo-review-highlights">
                <div class="review-highlight-item">
                  <strong>Value &amp; Build Quality</strong>
                  <span class="text-secondary text-sm">Backed by ${n(p.brand||"ShopSathi")} quality check &amp; ${p.returnable?"7-day return protection":"hygiene sealed packaging"}.</span>
                </div>
              </div>
            </section>
          </div>

          <!-- Related & AI Recommendations -->
          <section class="home-section" style="padding-bottom:0;">
            <div class="section-header-row">
              <div>
                <h2>AI Similar Products</h2>
                <p class="text-secondary text-sm">Similar in-stock items matched by category, features &amp; price tier</p>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-outline btn-sm" id="compare-similar-btn" style="display:none;">Compare with Top Match</button>
                <a href="#/products?category=${encodeURIComponent(p.category)}" class="section-view-all">View Category &rarr;</a>
              </div>
            </div>
            <div id="detail-compare-box" style="display:none;margin-bottom:var(--space-6);"></div>
            <div class="products-grid" id="related-products-grid"></div>
          </section>

          <!-- Honest Frequently Bought Together -->
          <section class="home-section" style="padding-bottom:0;" id="fbt-section">
            <div class="section-header-row">
              <div>
                <h2>Frequently Bought Together</h2>
                <p class="text-secondary text-sm" id="fbt-subtitle">Checking real co-purchase history...</p>
              </div>
            </div>
            <div class="products-grid" id="fbt-products-grid"></div>
          </section>
        </div>
      </div>`;const F=e.querySelector("#detail-main-img");e.querySelectorAll(".gallery-thumb").forEach(E=>{E.addEventListener("click",()=>{e.querySelectorAll(".gallery-thumb").forEach(v=>v.classList.remove("active")),E.classList.add("active"),F&&(F.style.transform=E.dataset.zoom==="true"?"scale(1.14)":"scale(1)")})});const b=e.querySelector("#qty-input");(t=e.querySelector("#qty-minus"))==null||t.addEventListener("click",()=>{const E=parseInt(b.value,10)||1;E>1&&(b.value=String(E-1))}),(s=e.querySelector("#qty-plus"))==null||s.addEventListener("click",()=>{const E=parseInt(b.value,10)||1;E<p.stock&&(b.value=String(E+1))}),(o=e.querySelector("#add-to-cart-btn"))==null||o.addEventListener("click",async()=>{const E=Math.max(1,parseInt(b.value,10)||1);await St(p,E)&&g(`${p.name} (x${E}) added to cart`,"success")}),(d=e.querySelector("#buy-now-btn"))==null||d.addEventListener("click",async()=>{const E=Math.max(1,parseInt(b.value,10)||1);Mt(p.product_id)===0&&!await St(p,E)||(window.location.hash="/checkout")});const q=e.querySelector("#detail-wishlist-btn");q==null||q.addEventListener("click",()=>{const{added:E}=ua(p);q.classList.toggle("active",E),q.textContent=E?"♥ Saved":"♡ Wishlist",g(E?"Saved to wishlist":"Removed from wishlist","info")}),(r=e.querySelector("#check-pincode-btn"))==null||r.addEventListener("click",()=>{const E=e.querySelector("#pincode-input").value.trim(),v=e.querySelector("#pincode-result");if(!/^[1-9][0-9]{5}$/.test(E)){v.innerHTML='<span style="color:var(--color-error);">Please enter a valid 6-digit Indian PIN code (e.g. 342001 or 110001).</span>';return}const B=["11","40","56","60","50","70","30","34"].includes(E.slice(0,2));v.innerHTML=`<span style="color:var(--color-success);font-weight:600;">✓ Estimated demo delivery to ${E}: ${B?"2–3 business days (Express)":"3–5 business days (Standard)"}. COD &amp; UPI available.</span>`}),(c=e.querySelector("#ask-ai-btn"))==null||c.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat",prefill:`${p.name}`}}))}),Rs(p.product_id).catch(()=>{});let R=[];try{const E=await Ls({mode:"similar",product_id:p.product_id,limit:4});R=E&&Array.isArray(E.items)&&E.items.length>0?E.items:await ls(p.product_id,4);const v=e.querySelector("#related-products-grid");if(v&&R.length>0){v.innerHTML=R.map(B=>wt(B)).join(""),xt(v);const O=e.querySelector("#compare-similar-btn");O&&(O.style.display="inline-flex",O.addEventListener("click",async()=>{var S;const B=e.querySelector("#detail-compare-box");if(B){B.style.display="block",B.innerHTML='<div class="card"><p class="text-secondary text-sm">Generating side-by-side comparison...</p></div>';try{const z=await Cs({productIds:[p.product_id,R[0].product_id]}),G=z.products||[],L=z.spec_keys||[];B.innerHTML=`
                <div class="card card-elevated">
                  <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
                    <h3>AI Product Comparison</h3>
                    <button type="button" class="btn btn-ghost btn-sm" id="close-detail-compare">&times;</button>
                  </div>
                  <p class="text-sm" style="margin-bottom:var(--space-4);">${n(z.summary).replace(/\n/g,"<br>")}</p>
                  <div class="admin-table-wrap">
                    <table class="admin-table">
                      <thead>
                        <tr><th>Feature</th>${G.map(N=>`<th>${n(N.name)}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        <tr><td>Price</td>${G.map(N=>`<td><strong>₹${Number(N.price).toLocaleString("en-IN")}</strong></td>`).join("")}</tr>
                        <tr><td>MRP</td>${G.map(N=>`<td>₹${Number(N.mrp).toLocaleString("en-IN")}</td>`).join("")}</tr>
                        <tr><td>Rating</td>${G.map(N=>`<td>${N.rating!=null?`★ ${N.rating}`:"N/A"}</td>`).join("")}</tr>
                        <tr><td>Stock</td>${G.map(N=>`<td>${N.in_stock?`${N.stock} units`:"Out of stock"}</td>`).join("")}</tr>
                        ${L.map(N=>`<tr><td>${n(N)}</td>${G.map(W=>{var h;return`<td>${n(((h=W.specifications)==null?void 0:h[N])||"Not specified")}</td>`}).join("")}</tr>`).join("")}
                      </tbody>
                    </table>
                  </div>
                </div>`,(S=B.querySelector("#close-detail-compare"))==null||S.addEventListener("click",()=>{B.style.display="none"})}catch(z){B.innerHTML=`<div class="card"><p class="text-secondary text-sm">${n(z.message||"Comparison unavailable")}</p></div>`}}}))}}catch{}try{const E=await As(p.product_id,4),v=e.querySelector("#fbt-subtitle"),O=e.querySelector("#fbt-products-grid");E&&E.available&&Array.isArray(E.items)&&E.items.length>0?(v&&(v.textContent=E.message||"Co-ordered by verified customers"),O&&(O.innerHTML=E.items.map(B=>wt(B)).join(""),xt(O))):(v&&(v.textContent=(E==null?void 0:E.message)||"Unavailable — not enough multi-item order history yet."),O&&(O.style.display="none"))}catch{const E=e.querySelector("#fbt-section");E&&(E.style.display="none")}}catch(p){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Product not found</h3>
            <p>${n(p.message)}</p>
            <a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`}}function Lt({title:e,message:a,confirmText:i="Confirm",cancelText:t="Cancel",type:s="danger"}){return new Promise(o=>{const d=document.createElement("div");d.className="modal-overlay",d.innerHTML=`
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <h3 id="modal-title">${e}</h3>
        </div>
        <div class="modal-body">
          <p>${a}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" id="modal-cancel">${t}</button>
          <button class="btn btn-${s}" id="modal-confirm">${i}</button>
        </div>
      </div>
    `,document.body.appendChild(d);const r=()=>{d.style.opacity="0",setTimeout(()=>d.remove(),200)};d.querySelector("#modal-confirm").addEventListener("click",()=>{r(),o(!0)}),d.querySelector("#modal-cancel").addEventListener("click",()=>{r(),o(!1)}),d.addEventListener("click",c=>{c.target===d&&(r(),o(!1))}),setTimeout(()=>d.querySelector("#modal-cancel").focus(),100)})}async function ni(e){if(!!we()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your cart...</p></div>
        </div>
      </div>`;try{const t=$e();let s=await ha();s.items.length===0&&t.length>0&&(s=await Nt(t.map(o=>({product_id:o.product_id,quantity:o.quantity})))),Me(s)}catch{}}function i(){var r;const t=$e(),s=da(),o=499,d=s>=o;if(t.length===0){e.innerHTML=`
        <div class="page-content">
          <div class="container">
            <div class="empty-state" style="min-height:60vh;">
              <div class="empty-state-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Explore Products</a>
            </div>
          </div>
        </div>`;return}e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="page-header">
            <h1>Shopping Cart</h1>
            <p>${t.length} item${t.length!==1?"s":""} in your cart</p>
          </div>

          <div class="cart-layout">
            <div class="cart-items">
              ${t.map(c=>`
                <div class="cart-item card" data-id="${c.product_id}">
                  <div class="cart-item-image">
                    <img
                      src="${ot(c.image_url)}"
                      alt="${n(c.name)}"
                      style="width:56px;height:56px;object-fit:contain;border-radius:8px;"
                      onerror="this.onerror=null;this.src='${Pe}';"
                    />
                  </div>
                  <div class="cart-item-info">
                    <h4><a href="#/products/${c.product_id}">${n(c.name)}</a></h4>
                    <p class="text-secondary text-sm">${n(c.brand||xe(c.category)||"")}</p>
                    <span class="product-price">₹${Number(c.price).toLocaleString("en-IN")}</span>
                    ${typeof c.stock=="number"&&c.stock<=10?`<span class="text-sm" style="color:var(--color-warning);margin-left:8px;">(${c.stock} left)</span>`:""}
                  </div>
                  <div class="cart-item-qty">
                    <div class="qty-selector">
                      <button type="button" class="btn btn-ghost qty-btn qty-dec" data-id="${c.product_id}" aria-label="Decrease">−</button>
                      <span class="qty-value">${c.quantity}</span>
                      <button type="button" class="btn btn-ghost qty-btn qty-inc" data-id="${c.product_id}" aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div class="cart-item-total">
                    <strong>₹${(c.price*c.quantity).toLocaleString("en-IN")}</strong>
                  </div>
                  <button type="button" class="btn btn-ghost cart-remove-btn" data-id="${c.product_id}" aria-label="Remove">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>`).join("")}
            </div>

            <div class="cart-summary card card-elevated">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal (${t.reduce((c,p)=>c+p.quantity,0)} items)</span>
                <span>₹${s.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${d?"text-success":""}" style="font-weight:600;">${d?"Free":"₹49"}</span>
              </div>
              ${d?"":`<p class="text-secondary text-sm" style="margin-top:4px;">Add ₹${(o-s).toLocaleString("en-IN")} more for Free Delivery.</p>`}
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total</span>
                <span>₹${(s+(d?0:49)).toLocaleString("en-IN")}</span>
              </div>
              <a href="#/checkout" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-4);" id="proceed-checkout-btn">Proceed to Checkout</a>
              <button type="button" class="btn btn-ghost" style="width:100%;margin-top:var(--space-2);font-size:var(--font-sm);" id="clear-cart-btn">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>`,e.querySelectorAll(".qty-dec").forEach(c=>{c.addEventListener("click",async()=>{const p=c.dataset.id,l=$e().find(m=>m.product_id===p);if(l&&l.quantity>1){const m=l.quantity-1;if(we())try{const k=await zt(p,m);Me(k)}catch(k){g(k.message||"Failed to update quantity","error");return}else Bt(p,m);i()}})}),e.querySelectorAll(".qty-inc").forEach(c=>{c.addEventListener("click",async()=>{const p=c.dataset.id,l=$e().find(m=>m.product_id===p);if(l){if(typeof l.stock=="number"&&l.quantity>=l.stock){g(`Maximum available stock (${l.stock}) reached`,"warning");return}const m=l.quantity+1;if(we())try{const k=await zt(p,m);Me(k)}catch(k){g(k.message||"Failed to update quantity","error");return}else Bt(p,m);i()}})}),e.querySelectorAll(".cart-remove-btn").forEach(c=>{c.addEventListener("click",async()=>{const p=c.dataset.id;if(we())try{const l=await is(p);Me(l)}catch(l){g(l.message||"Failed to remove item","error");return}else za(p);g("Item removed from cart","info"),i()})}),(r=e.querySelector("#clear-cart-btn"))==null||r.addEventListener("click",async()=>{if(await Lt({title:"Clear Cart",message:"Are you sure you want to remove all items from your cart?",confirmText:"Clear All",type:"danger"})){if(we())try{const p=await rs();Me(p)}catch(p){g(p.message||"Failed to clear cart","error");return}else _t();g("Cart cleared","info"),i()}})}i()}async function ii(e){function a(){const i=Xe();if(i.length===0){e.innerHTML=`
        <div class="page-content">
          <div class="container">
            <div class="empty-state" style="min-height:60vh;">
              <div class="empty-state-icon">♡</div>
              <h3>Your wishlist is empty</h3>
              <p>Save products you like while browsing to compare prices and revisit them later.</p>
              <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Explore 100 Products</a>
            </div>
          </div>
        </div>`;return}e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="page-header">
            <h1>My Wishlist</h1>
            <p>${i.length} saved item${i.length!==1?"s":""}</p>
          </div>

          <div class="products-grid">
            ${i.map(t=>{const s=t.stock===void 0||t.stock>0;return`
                <article class="product-card card card-hover" data-id="${t.product_id}">
                  <div class="product-image-wrap">
                    <a href="#/products/${t.product_id}" class="product-image-link">
                      <img src="${ot(t.image_url)}" alt="${n(t.name)}" class="product-img" onerror="this.onerror=null;this.src='${Pe}';">
                    </a>
                    <button type="button" class="wishlist-heart-btn active remove-wish-btn" data-id="${t.product_id}" aria-label="Remove from wishlist" title="Remove">
                      &times;
                    </button>
                  </div>
                  <div class="product-info">
                    <div class="product-brand-row">
                      <span class="product-brand">${n(t.brand||xe(t.category))}</span>
                      <span class="product-rating-pill"><span class="star-icon">★</span> ${Number(t.rating||4.4).toFixed(1)}</span>
                    </div>
                    <h3 class="product-name"><a href="#/products/${t.product_id}">${n(t.name)}</a></h3>
                    <div class="product-price-row">
                      <span class="product-price">₹${Number(t.price).toLocaleString("en-IN")}</span>
                      ${t.mrp&&t.mrp>t.price?`<span class="product-mrp">₹${Number(t.mrp).toLocaleString("en-IN")}</span>`:""}
                    </div>
                    <div class="product-actions" style="margin-top:var(--space-3);">
                      <button type="button" class="btn btn-primary btn-sm move-to-cart-btn" style="width:100%;" ${s?"":"disabled"} data-id="${t.product_id}">
                        ${s?"Move to Cart":"Out of Stock"}
                      </button>
                    </div>
                  </div>
                </article>
              `}).join("")}
          </div>
        </div>
      </div>`,e.querySelectorAll(".remove-wish-btn").forEach(t=>{t.addEventListener("click",()=>{Ut(t.dataset.id),g("Removed from wishlist","info"),a()})}),e.querySelectorAll(".move-to-cart-btn").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.id,o=Xe().find(r=>r.product_id===s);if(!o)return;const d=Mt(s);if(typeof o.stock=="number"&&d>=o.stock){g(`Maximum stock (${o.stock}) already in cart`,"warning");return}ca(o,1),Ut(s),g(`${o.name} moved to cart`,"success"),a()})})}a()}function ri(){return typeof crypto<"u"&&crypto.randomUUID?`chk-${crypto.randomUUID()}`:`chk-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}async function oi(e){var q,R,E;if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required for Checkout</h3>
            <p>Please sign in to place your order securely.</p>
            <a href="#/login?redirect=/checkout" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In to Continue</a>
          </div>
        </div>
      </div>`;return}const a=!!we(),i=ue();let t=[];if(a)try{const v=$e();let O=await ha();O.items.length===0&&v.length>0&&(O=await Nt(v.map(B=>({product_id:B.product_id,quantity:B.quantity})))),Me(O),t=await at().catch(()=>[])}catch{}const s=$e(),o=da(),d=o>=499,c=o+(d?0:49);if(s.length===0){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🛒</div>
            <h3>Nothing to checkout</h3>
            <p>Add some products to your cart before checking out.</p>
            <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`;return}const p=ri(),l=t.find(v=>v.is_default)||t[0]||null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <a href="#/cart" class="back-link">&larr; Back to Cart</a>
        <div class="page-header">
          <h1>Secure Checkout</h1>
          <p class="text-secondary text-sm">All prices, totals, and stock availability are verified securely on the backend.</p>
        </div>

        <div class="checkout-layout">
          <div class="checkout-form-col">
            <!-- Saved Addresses -->
            ${t.length>0?`
              <div class="card card-elevated" style="margin-bottom:var(--space-6);">
                <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                  <h3>Select Saved Delivery Address</h3>
                  <a href="#/profile" class="btn btn-ghost btn-sm">Manage Addresses</a>
                </div>
                <div class="saved-address-options">
                  ${t.map(v=>`
                    <label class="saved-address-option">
                      <input type="radio" name="selected_address" value="${v.address_id}" ${l&&l.address_id===v.address_id?"checked":""}>
                      <div class="address-card" style="width:100%;">
                        <div class="flex items-center gap-2">
                          <span class="badge badge-neutral">${n(v.label)}</span>
                          <strong>${n(v.full_name)}</strong>
                          ${v.is_default?'<span class="badge badge-success">Default</span>':""}
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:4px;">
                          ${n(v.address_line1)}, ${n(v.city)}, ${n(v.state)} — <strong>${n(v.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Mobile: ${n(v.phone)}</p>
                      </div>
                    </label>
                  `).join("")}
                  <label class="saved-address-option">
                    <input type="radio" name="selected_address" value="__NEW__" ${t.length===0?"checked":""}>
                    <div class="address-card" style="width:100%;">
                      <strong>+ Use a New Shipping Address</strong>
                    </div>
                  </label>
                </div>
              </div>
            `:""}

            <!-- Custom Shipping Address Form -->
            <div class="card card-elevated" id="new-address-section" style="margin-bottom:var(--space-6);${t.length>0?"display:none;":""}">
              <h3 style="margin-bottom:var(--space-4);">Delivery Address Details</h3>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="checkout-name">Full Name *</label>
                  <input type="text" id="checkout-name" class="form-input" value="${M((i==null?void 0:i.name)||"")}" placeholder="e.g. Mahendra Gurjar">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-phone">Mobile Number (10 digits) *</label>
                  <input type="tel" id="checkout-phone" class="form-input" value="${M((i==null?void 0:i.phone)||"")}" placeholder="9876543210">
                </div>
              </div>
              <div class="form-group" style="margin-top:var(--space-4);">
                <label class="form-label" for="checkout-address">Address Line 1 *</label>
                <input type="text" id="checkout-address" class="form-input" placeholder="House / Flat No., Building, Street">
              </div>
              <div class="form-row" style="margin-top:var(--space-4);">
                <div class="form-group">
                  <label class="form-label" for="checkout-city">City *</label>
                  <input type="text" id="checkout-city" class="form-input" placeholder="Jodhpur">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-state">State *</label>
                  <input type="text" id="checkout-state" class="form-input" value="Rajasthan">
                </div>
              </div>
              <div class="form-row" style="margin-top:var(--space-4);">
                <div class="form-group">
                  <label class="form-label" for="checkout-pin">PIN Code (6 digits) *</label>
                  <input type="text" id="checkout-pin" class="form-input" maxlength="6" placeholder="342001">
                </div>
                ${a?`
                  <div class="form-group" style="display:flex;align-items:flex-end;">
                    <label class="flex items-center gap-2 text-sm" style="cursor:pointer;padding-bottom:8px;">
                      <input type="checkbox" id="save-new-address-cb" checked> Save address to my profile
                    </label>
                  </div>
                `:""}
              </div>
            </div>

            <!-- Payment Selection -->
            <div class="card">
              <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
                <h3>Payment Method</h3>
                <span class="badge badge-success">COD Active</span>
              </div>
              <div class="payment-options">
                <label class="payment-option">
                  <input type="radio" name="payment" value="cod" checked>
                  <div class="payment-card">
                    <span>💵</span>
                    <div style="flex:1;">
                      <strong>Cash on Delivery (COD) — Functional</strong>
                      <span class="text-secondary text-sm">Only active real payment method. Order is confirmed now; payment starts <strong>Pending</strong> until collected at delivery — ₹${c.toLocaleString("en-IN")}.</span>
                    </div>
                  </div>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="demo_online">
                  <div class="payment-card">
                    <span>🧪</span>
                    <div style="flex:1;">
                      <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                        <strong>Online Payment</strong>
                        <span class="demo-mode-pill">DEMO MODE</span>
                      </div>
                      <span class="text-secondary text-sm">Educational UI simulation only — <strong>no real money charged</strong>, no Razorpay/gateway connected, and never marks a real order Paid.</span>
                    </div>
                  </div>
                </label>
              </div>

              <div class="demo-payment-panel" id="demo-payment-panel" style="display:none;">
                <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
                  <strong>Online Payment Simulation</strong>
                  <span class="demo-mode-pill">DEMO MODE ONLY • ₹0 CHARGED</span>
                </div>
                <p class="text-secondary text-sm" style="margin-top:6px;">
                  For project demonstration only. Card numbers, CVV, UPI PINs, and bank credentials are <strong>never requested or stored</strong>. Simulating success or failure logs an isolated demo attempt and never marks an actual order Paid.
                </p>
                <div class="demo-channel-row" role="group" aria-label="Demo payment channel">
                  <button type="button" class="demo-channel-btn active" data-channel="demo_upi">UPI (Demo)</button>
                  <button type="button" class="demo-channel-btn" data-channel="demo_card">Card (Demo)</button>
                  <button type="button" class="demo-channel-btn" data-channel="demo_netbanking">NetBanking (Demo)</button>
                </div>
                <div class="flex gap-2" style="flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" id="demo-sim-success-btn">Simulate Success (Demo)</button>
                  <button type="button" class="btn btn-outline btn-sm" id="demo-sim-fail-btn" style="border-color:#EF4444;color:#DC2626;">Simulate Failure (Demo)</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="switch-to-cod-btn">Switch to COD to Place Real Order</button>
                </div>
                <div id="demo-outcome-box" style="display:none;"></div>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="checkout-summary">
            <div class="card card-elevated" style="position:sticky;top:140px;">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              ${s.map(v=>`
                <div class="summary-item">
                  <div>
                    <span class="text-sm">${n(v.name)}</span>
                    <span class="text-secondary text-sm"> × ${v.quantity}</span>
                  </div>
                  <span class="text-sm">₹${(v.price*v.quantity).toLocaleString("en-IN")}</span>
                </div>`).join("")}
              <div class="divider"></div>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${o.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${d?"text-success":""}" style="font-weight:600;">${d?"Free":"₹49"}</span>
              </div>
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total Payable</span>
                <span>₹${c.toLocaleString("en-IN")}</span>
              </div>
              <div id="checkout-error" class="auth-error-msg" style="display:none;margin-top:var(--space-3);"></div>
              <button type="button" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-5);" id="place-order-btn">
                Place Order — ₹${c.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;const m=e.querySelector("#new-address-section");e.querySelectorAll('input[name="selected_address"]').forEach(v=>{v.addEventListener("change",()=>{m&&(m.style.display=v.value==="__NEW__"?"block":"none")})});const k=e.querySelector("#place-order-btn"),y=e.querySelector("#checkout-error"),_=e.querySelector("#demo-payment-panel"),A=e.querySelector("#demo-outcome-box");let w="demo_upi";function F(){var B;const O=(((B=e.querySelector('input[name="payment"]:checked'))==null?void 0:B.value)||"cod")==="demo_online";_&&(_.style.display=O?"block":"none"),k&&(k.textContent=O?"Select COD Above to Place Real Order":`Place COD Order — ₹${c.toLocaleString("en-IN")}`),y.style.display="none"}e.querySelectorAll('input[name="payment"]').forEach(v=>{v.addEventListener("change",F)}),F(),e.querySelectorAll(".demo-channel-btn").forEach(v=>{v.addEventListener("click",()=>{w=v.dataset.channel||"demo_upi",e.querySelectorAll(".demo-channel-btn").forEach(O=>O.classList.toggle("active",O===v))})}),(q=e.querySelector("#switch-to-cod-btn"))==null||q.addEventListener("click",()=>{const v=e.querySelector('input[name="payment"][value="cod"]');v&&(v.checked=!0,F(),g("Switched to Cash on Delivery (COD)","info"))});async function b(v){if(A){A.style.display="block",A.className="demo-outcome-banner",A.innerHTML="Running DEMO MODE simulation...";try{const O=await $s({channel:w,outcome:v,amount:c}),B=O.simulated_outcome==="DEMO_SUCCESS";A.className=`demo-outcome-banner ${B?"success":"failed"}`,A.innerHTML=`
        <strong>${B?"✓ Simulated Payment Success (DEMO MODE)":"✕ Simulated Payment Failure (DEMO MODE)"}</strong>
        <div style="margin-top:4px;">Attempt ID: <code>${n(O.attempt_id)}</code> • Channel: <strong>${n(O.channel)}</strong> • Amount: ₹${Number(O.amount).toLocaleString("en-IN")}</div>
        <div style="margin-top:4px;font-weight:600;">${n(O.disclaimer)} Real order payment status was NOT marked Paid.</div>
      `}catch(O){A.className="demo-outcome-banner failed",A.textContent=O.message||"Demo simulation failed."}}}(R=e.querySelector("#demo-sim-success-btn"))==null||R.addEventListener("click",()=>b("success")),(E=e.querySelector("#demo-sim-fail-btn"))==null||E.addEventListener("click",()=>b("failed")),k==null||k.addEventListener("click",async()=>{var z,G;y.style.display="none";const v=e.querySelector('input[name="selected_address"]:checked'),O=v?v.value:"__NEW__",B=((z=e.querySelector('input[name="payment"]:checked'))==null?void 0:z.value)||"cod";if(B!=="cod"){y.textContent="Online Payment is in DEMO MODE only and cannot submit a real paid order. Use the simulation buttons above or select Cash on Delivery (COD).",y.style.display="block",g("Select Cash on Delivery (COD) to place a real order","info");return}const S={payment_method:B,idempotency_key:p,items:s.map(L=>({product_id:L.product_id,quantity:L.quantity}))};if(O&&O!=="__NEW__")S.address_id=O;else{const L=e.querySelector("#checkout-name").value.trim(),N=e.querySelector("#checkout-phone").value.trim(),W=e.querySelector("#checkout-address").value.trim(),h=e.querySelector("#checkout-city").value.trim(),D=e.querySelector("#checkout-state").value.trim(),u=e.querySelector("#checkout-pin").value.trim();if(!L||!N||!W||!h||!D||!/^\d{6}$/.test(u)){y.textContent="Please complete all shipping fields including a valid 6-digit PIN code.",y.style.display="block";return}if(a&&((G=e.querySelector("#save-new-address-cb"))!=null&&G.checked))try{const P=await ga({label:"Home",full_name:L,phone:N,address_line1:W,city:h,state:D,pincode:u,is_default:t.length===0});S.address_id=P.address_id}catch{S.shipping_address={full_name:L,phone:N,address_line1:W,city:h,state:D,pincode:u}}else S.shipping_address={full_name:L,phone:N,address_line1:W,city:h,state:D,pincode:u}}k.disabled=!0,k.textContent="Placing Order...";try{const L=await ps(S);_t(),g(`Order ${L.order_id} placed successfully!`,"success"),window.location.hash=`/order-confirmation/${L.order_id}`}catch(L){y.textContent=L.message||"Unable to place order. Please check stock and try again.",y.style.display="block",g(L.message||"Checkout failed","error"),k.disabled=!1,k.textContent=`Place COD Order — ₹${c.toLocaleString("en-IN")}`}})}async function ci(e,a){const i=(a.id||"").toUpperCase();if(!ge()){window.location.hash=`/login?redirect=/order-confirmation/${i}`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:780px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your confirmation...</p></div>
      </div>
    </div>`;try{const t=await ct(i),s=t.shipping_address||{},o=t.items&&t.items.length>0?t.items:[{product_id:t.product_id,product_name:t.product_name,quantity:t.quantity,unit_price:t.amount/Math.max(1,t.quantity),line_total:t.amount}],d=t.payment_status||"Pending",r=d==="Paid"?"COD • Payment Collected":d==="Cancelled"?"COD • Cancelled":"COD • Payment Pending (Pay on Delivery)",c=d==="Paid"?"badge-success":d==="Cancelled"?"badge-error":"badge-warning";e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:820px;">
          <div class="card card-elevated confirmation-hero" style="text-align:center;margin-bottom:var(--space-6);">
            <div class="confirmation-check">✓</div>
            <h1 style="margin-bottom:var(--space-2);">Order Placed Successfully!</h1>
            <p class="text-secondary">Thank you for shopping with ShopSathi AI. Your order has been saved to your account.</p>
            <div class="flex items-center justify-center gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
              <span class="badge badge-primary" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-order-id">Order ID: ${n(t.order_id)}</span>
              <span class="badge badge-success" style="font-size:0.9rem;padding:6px 14px;">Status: ${n(t.status)}</span>
              <span class="badge ${c}" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-payment-badge">${n(r)}</span>
            </div>
          </div>

          <div class="order-detail-grid">
            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Items Ordered</h3>
              ${o.map(p=>`
                <div class="detail-row">
                  <div>
                    <a href="#/products/${p.product_id}"><strong>${n(p.product_name)}</strong></a>
                    <div class="text-secondary text-sm">Qty: ${p.quantity} × ₹${Number(p.unit_price).toLocaleString("en-IN")}</div>
                  </div>
                  <strong>₹${Number(p.line_total).toLocaleString("en-IN")}</strong>
                </div>
              `).join("")}
              <div class="divider"></div>
              <div class="detail-row">
                <span>Subtotal</span>
                <span>₹${Number(t.subtotal??t.amount).toLocaleString("en-IN")}</span>
              </div>
              <div class="detail-row">
                <span>Delivery Fee</span>
                <span>${Number(t.delivery_fee||0)===0?'<strong class="text-success">Free</strong>':`₹${Number(t.delivery_fee).toLocaleString("en-IN")}`}</span>
              </div>
              <div class="detail-row" style="font-size:1.05rem;">
                <strong>Total Payable</strong>
                <strong>₹${Number(t.amount).toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Delivery &amp; Payment</h3>
              <div class="detail-rows">
                <div class="detail-row">
                  <span>Expected Delivery</span>
                  <strong>${n(t.expected_delivery||"3-5 business days")}</strong>
                </div>
                <div class="detail-row">
                  <span>Recipient</span>
                  <span>${n(s.full_name||t.customer_id)}</span>
                </div>
                ${s.address_line1?`
                  <div class="detail-row" style="align-items:flex-start;">
                    <span>Address</span>
                    <span style="text-align:right;max-width:240px;">
                      ${n(s.address_line1)}, ${n(s.city)}, ${n(s.state)} - ${n(s.pincode)}
                    </span>
                  </div>
                `:""}
                ${t.payment_reference?`
                  <div class="detail-row">
                    <span>Reference</span>
                    <span class="text-sm">${n(t.payment_reference)}</span>
                  </div>
                `:""}
              </div>

              <div class="flex flex-col gap-3" style="margin-top:var(--space-5);">
                <a href="#/orders/${t.order_id}" class="btn btn-primary" style="width:100%;" id="track-confirmed-order-btn">Track Order Status</a>
                <a href="#/orders" class="btn btn-outline" style="width:100%;">View All Orders</a>
                <a href="#/products" class="btn btn-ghost" style="width:100%;">Continue Shopping</a>
              </div>
            </div>
          </div>
        </div>
      </div>`}catch(t){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load order confirmation</h3>
            <p>${n(t.message)}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">Go to My Orders</a>
          </div>
        </div>
      </div>`}}const di=["ORD1001","ORD1002","ORD1003","ORD1004","ORD1005"],qt=10;async function li(e){if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your orders and account information.</p>
            <a href="#/login?redirect=/orders" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="page-header">
          <h1>My Orders</h1>
          <p>Track your orders in real time with live delivery updates.</p>
        </div>

        <!-- Order Lookup & Filter Bar -->
        <div class="card" style="margin-bottom:var(--space-6);">
          <div class="flex items-center justify-between gap-4" style="flex-wrap:wrap;">
            <div class="flex gap-3" style="flex:1;min-width:280px;">
              <input type="text" id="order-lookup-input" class="form-input" placeholder="Enter Order ID (e.g. ORD1001)" style="max-width:320px;">
              <button class="btn btn-primary" id="order-lookup-btn">Track Order</button>
            </div>
            <div class="flex items-center gap-2" style="flex-wrap:wrap;">
              <span class="text-secondary text-sm">Filter:</span>
              <select id="status-filter" class="form-input" style="padding:0.4rem 0.8rem;font-size:var(--font-size-sm);width:auto;">
                <option value="ALL">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Packed">Packed</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Returned">Returned / Return Requested</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Orders List Container -->
        <div id="orders-container">
          <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading orders...</p></div>
        </div>
      </div>
    </div>`;const a=e.querySelector("#orders-container"),i=e.querySelector("#order-lookup-input"),t=e.querySelector("#order-lookup-btn"),s=e.querySelector("#status-filter");let o=[],d=1,r="ALL";const c=()=>{const m=i.value.trim();m&&(window.location.hash=`/orders/${m.toUpperCase()}`)};t.addEventListener("click",c),i.addEventListener("keydown",m=>{m.key==="Enter"&&c()}),s.addEventListener("change",m=>{r=m.target.value,d=1,l()});function p(){return r==="ALL"?o:r==="Returned"?o.filter(m=>m.status==="Returned"||m.status==="Return Requested"):o.filter(m=>m.status===r)}function l(){const m=p(),k=m.length,y=Math.ceil(k/qt)||1;if(d>y&&(d=y),d<1&&(d=1),k===0){a.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <h3>No orders found</h3>
          <p>${r!=="ALL"?`No orders with status "${r}".`:"When you place orders, they'll appear here."}</p>
          ${r!=="ALL"?'<button class="btn btn-secondary" style="margin-top:var(--space-4);" id="reset-filter-btn">Show All Orders</button>':'<a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Start Shopping</a>'}
        </div>`;const q=a.querySelector("#reset-filter-btn");q&&q.addEventListener("click",()=>{s.value="ALL",r="ALL",l()});return}const _=(d-1)*qt,A=Math.min(_+qt,k),w=m.slice(_,A);a.innerHTML=`
      <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);flex-wrap:wrap;gap:var(--space-2);">
        <span class="text-secondary text-sm">
          Showing <strong>${_+1}–${A}</strong> of <strong>${k}</strong> orders
        </span>
        <span class="badge badge-neutral">Page ${d} of ${y}</span>
      </div>

      <div class="orders-list">
        ${w.map(q=>ui(q)).join("")}
      </div>

      ${y>1?`
        <div class="pagination flex items-center justify-center gap-2" style="margin-top:var(--space-8);flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="prev-page-btn" ${d===1?"disabled":""}>← Previous</button>
          ${pi(d,y)}
          <button class="btn btn-secondary btn-sm" id="next-page-btn" ${d===y?"disabled":""}>Next →</button>
        </div>`:""}
    `;const F=a.querySelector("#prev-page-btn"),b=a.querySelector("#next-page-btn");F&&F.addEventListener("click",()=>{d>1&&(d--,l(),window.scrollTo({top:0,behavior:"smooth"}))}),b&&b.addEventListener("click",()=>{d<y&&(d++,l(),window.scrollTo({top:0,behavior:"smooth"}))}),a.querySelectorAll(".page-num-btn").forEach(q=>{q.addEventListener("click",R=>{const E=parseInt(R.target.dataset.page,10);E&&E!==d&&(d=E,l(),window.scrollTo({top:0,behavior:"smooth"}))})})}try{const m=ue();let k=[];if(m&&m.customer_id)try{k=await us(m.customer_id)}catch{k=await kt()}else try{k=await kt()}catch{k=(await Promise.allSettled(di.map(A=>ct(A)))).filter(A=>A.status==="fulfilled").map(A=>A.value)}o=(k||[]).sort((y,_)=>new Date(_.order_date)-new Date(y.order_date)),l()}catch(m){a.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load orders</h3>
        <p>${m.message}</p>
        <button class="btn btn-primary" style="margin-top:var(--space-4);" onclick="location.reload()">Try Again</button>
      </div>`}}function pi(e,a){let i="";for(let t=1;t<=a;t++)t===1||t===a||t>=e-1&&t<=e+1?i+=`<button class="btn btn-sm ${t===e?"btn-primary":"btn-secondary"} page-num-btn" data-page="${t}">${t}</button>`:(t===e-2||t===e+2)&&(i+='<span class="text-secondary" style="padding:0 0.3rem;">...</span>');return i}function ui(e){const a=mi(e.status),i=new Date(e.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});return`
    <div class="order-card card card-hover" style="cursor:pointer;" onclick="location.hash='/orders/${e.order_id}'">
      <div class="order-card-top">
        <div>
          <span class="text-secondary text-sm">Order</span>
          <h4 style="margin-top:2px;">${e.order_id}</h4>
        </div>
        <span class="badge ${a.badge}">${a.icon} ${e.status}</span>
      </div>
      <div class="order-card-body">
        <div class="order-product-info">
          <span style="font-size:1.5rem;">${vi(e.product_name)}</span>
          <div>
            <strong>${e.product_name}</strong>
            <div class="text-secondary text-sm">Qty: ${e.quantity} • ${i}</div>
          </div>
        </div>
        <div class="order-amount">
          <span class="text-secondary text-sm">Amount</span>
          <strong>₹${e.amount.toLocaleString("en-IN")}</strong>
        </div>
      </div>
      <div class="order-card-footer">
        <span class="text-secondary text-sm">${e.expected_delivery||""} • <strong>${(e.payment_method||"cod").toUpperCase()} (${e.payment_status==="Paid"?"Collected":e.payment_status||"Pending"})</strong></span>
        <span class="btn btn-ghost btn-sm">View Details →</span>
      </div>
    </div>`}function mi(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function vi(e){if(!e)return"📦";const a=e.toLowerCase();return a.includes("headphone")||a.includes("watch")||a.includes("smart")?"🎧":a.includes("shoe")||a.includes("running")?"👟":a.includes("shirt")||a.includes("cotton")?"👔":a.includes("bottle")||a.includes("pillow")?"🏠":"📦"}const gi=["Order Placed","Confirmed","Packed","Shipped","Out for Delivery","Delivered"];async function hi(e,a){var t;const i=(t=a.id)==null?void 0:t.toUpperCase();if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your orders and account information.</p>
            <a href="#/login?redirect=/orders/${i}" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Checking your order...</p></div>
      </div>
    </div>`;try{const s=await ct(i);qa(e,s)}catch(s){const o=s.status===403||s.message&&s.message.includes("Access denied");e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <a href="#/orders" class="back-link">&larr; Back to Orders</a>
          <div class="empty-state" style="min-height:50vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>${o?"Order Access Restricted":"Order not found"}</h3>
            <p>${o?"You can only view orders associated with your account.":s.message||"Order not found."}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">View My Orders</a>
          </div>
        </div>
      </div>`}}function qa(e,a){var p,l;const i=yi(a.status),t=["Pending","Processing","Order Placed","Confirmed","Preparing to Ship","Packed"].includes(a.status),s=a.status==="Delivered",o=new Date(a.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}),d=bi(a.status),r=a.items&&a.items.length>0?a.items:[{product_id:a.product_id,product_name:a.product_name,quantity:a.quantity,unit_price:a.amount/Math.max(1,a.quantity),line_total:a.amount}],c=a.shipping_address||null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <a href="#/orders" class="back-link">&larr; Back to Orders</a>

        <div class="order-detail-header">
          <div>
            <h1>Order ${a.order_id}</h1>
            <p class="text-secondary">Placed on ${o}</p>
          </div>
          <span class="badge ${i.badge}" style="font-size:var(--font-sm);padding:8px 16px;">${i.icon} ${a.status}</span>
        </div>

        <!-- Timeline -->
        <div class="card" style="margin-bottom:var(--space-6);">
          <h3 style="margin-bottom:var(--space-6);">Order Timeline</h3>
          <div class="order-timeline">
            ${gi.map((m,k)=>{const y=k<=d,_=k===d,A=a.status==="Cancelled";return a.status==="Returned"||a.status,A&&k>0?k===1?`
                  <div class="timeline-step cancelled">
                    <div class="timeline-dot cancelled"></div>
                    <div class="timeline-label">
                      <strong>Cancelled</strong>
                      <span>Order has been cancelled</span>
                    </div>
                  </div>`:"":`
                <div class="timeline-step ${y?"complete":""} ${_?"current":""}">
                  <div class="timeline-dot ${y?"complete":""} ${_?"current":""}"></div>
                  <div class="timeline-label">
                    <strong>${m}</strong>
                    ${_?'<span class="text-primary" style="font-size:0.75rem;">Current</span>':""}
                  </div>
                </div>`}).join("")}
            ${a.status==="Returned"||a.status==="Return Requested"?`
              <div class="timeline-step current">
                <div class="timeline-dot current" style="background:var(--color-warning);"></div>
                <div class="timeline-label"><strong>${a.status}</strong></div>
              </div>`:""}
          </div>
        </div>

        <div class="order-detail-grid">
          <!-- Order Info -->
          <div class="card">
            <h3 style="margin-bottom:var(--space-4);">Order Details &amp; Items</h3>
            <div class="detail-rows">
              ${r.map(m=>`
                <div class="detail-row">
                  <a href="#/products/${m.product_id}"><strong>${m.product_name}</strong> <span class="text-secondary text-sm">× ${m.quantity}</span></a>
                  <strong>₹${Number(m.line_total).toLocaleString("en-IN")}</strong>
                </div>
              `).join("")}
              <div class="detail-row">
                <span>Subtotal</span>
                <span>₹${Number(a.subtotal??a.amount).toLocaleString("en-IN")}</span>
              </div>
              <div class="detail-row">
                <span>Delivery Fee</span>
                <span>${Number(a.delivery_fee||0)===0?"Free":`₹${Number(a.delivery_fee).toLocaleString("en-IN")}`}</span>
              </div>
              <div class="detail-row">
                <span>Total Amount</span>
                <strong>₹${Number(a.amount).toLocaleString("en-IN")}</strong>
              </div>
              <div class="detail-row">
                <span>Payment</span>
                <span>
                  ${(a.payment_method||"cod").toUpperCase()} •
                  <span class="badge ${a.payment_status==="Paid"?"badge-success":a.payment_status==="Cancelled"?"badge-error":"badge-warning"}" id="order-detail-payment-badge">
                    ${a.payment_status==="Paid"?"Collected (Paid)":a.payment_status||"Pending (Pay on Delivery)"}
                  </span>
                </span>
              </div>
              ${a.courier_name||a.tracking_number?`
                <div class="detail-row">
                  <span>Tracking</span>
                  <span>${a.courier_name||"Courier"} ${a.tracking_number?`• #${a.tracking_number}`:""}</span>
                </div>`:""}
              ${c&&c.address_line1?`
                <div class="detail-row" style="align-items:flex-start;">
                  <span>Shipping To</span>
                  <span style="text-align:right;max-width:260px;">${c.full_name||""}, ${c.address_line1}, ${c.city||""}, ${c.state||""} ${c.pincode||""}</span>
                </div>`:""}
              <div class="detail-row">
                <span>Expected Delivery</span>
                <span>${a.expected_delivery||"N/A"}</span>
              </div>
              ${a.delivered_date?`<div class="detail-row">
                <span>Delivered</span>
                <span>${new Date(a.delivered_date).toLocaleDateString("en-IN")}</span>
              </div>`:""}
            </div>
          </div>

          <!-- Actions -->
          <div class="card">
            <h3 style="margin-bottom:var(--space-4);">Actions</h3>
            <div class="order-actions-list">
              ${t?`
                <button class="btn btn-danger" id="cancel-order-btn" style="width:100%;">
                  ❌ Cancel This Order
                </button>`:""}
              ${s?`
                <a href="#/returns?order=${a.order_id}" class="btn btn-outline" style="width:100%;">
                  ↩️ Return This Order
                </a>`:""}
              <a href="#/returns?order=${a.order_id}&action=refund" class="btn btn-ghost" style="width:100%;">
                💰 Check Refund Status
              </a>
              <a href="#/support" class="btn btn-ghost" style="width:100%;">
                🎫 Create Support Ticket
              </a>
              <button class="btn btn-ghost" id="ask-ai-order" style="width:100%;">
                💬 Ask ShopSathi About This Order
              </button>
            </div>
            ${!t&&a.status!=="Delivered"&&a.status!=="Cancelled"?`
              <p class="text-secondary text-sm" style="margin-top:var(--space-3);">
                This order cannot be cancelled in its current state (${a.status}).
              </p>`:""}
          </div>
        </div>
      </div>
    </div>`,(p=e.querySelector("#cancel-order-btn"))==null||p.addEventListener("click",async()=>{if(await Lt({title:`Cancel Order ${a.order_id}?`,message:`Are you sure you want to cancel order ${a.order_id}? Any charged amount will be refunded within 3-5 business days.`,confirmText:"Yes, Cancel Order",type:"danger"}))try{const k=await ya(a.order_id);g(k.message||"Order cancelled successfully","success");const y=await ct(a.order_id);qa(e,y)}catch(k){g(k.message||"Failed to cancel order","error")}}),(l=e.querySelector("#ask-ai-order"))==null||l.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))})}function yi(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function bi(e){return{Pending:0,"Order Placed":0,Processing:0,Confirmed:1,Packed:2,Shipped:3,"Out for Delivery":4,Delivered:5}[e]??-1}async function fi(e){if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view return eligibility and refund details.</p>
            <a href="#/login?redirect=/returns" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}const a=window.location.hash,i=a.indexOf("?"),t=i!==-1?new URLSearchParams(a.slice(i)):new URLSearchParams,s=t.get("order")||"",o=t.get("action")||"";e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="page-header">
          <h1>Returns & Refunds</h1>
          <p>Easy returns and refund tracking.</p>
        </div>

        <div class="returns-layout">
          <!-- Return Flow -->
          <div class="returns-main">
            <div class="card" style="margin-bottom:var(--space-6);" id="return-section">
              <h3>↩️ Return an Order</h3>
              <p class="text-secondary" style="margin-bottom:var(--space-4);">Check eligibility and create a return request in 3 easy steps.</p>

              <!-- Step 1: Enter Order ID -->
              <div class="return-step" id="return-step-1">
                <div class="step-label"><span class="step-num">1</span> Enter Order ID</div>
                <div class="flex gap-3" style="flex-wrap:wrap;">
                  <input type="text" id="return-order-id" class="form-input" placeholder="e.g. ORD1003" value="${s}" style="max-width:250px;">
                  <button class="btn btn-primary" id="check-eligibility-btn">Check Eligibility</button>
                </div>
              </div>

              <!-- Step 2: Eligibility Result -->
              <div class="return-step" id="return-step-2" style="display:none;">
                <div class="step-label"><span class="step-num">2</span> Eligibility Check</div>
                <div id="eligibility-result"></div>
              </div>

              <!-- Step 3: Create Return -->
              <div class="return-step" id="return-step-3" style="display:none;">
                <div class="step-label"><span class="step-num">3</span> Submit Return Request</div>
                <div class="form-group" style="margin-bottom:var(--space-4);">
                  <label class="form-label">Reason for Return *</label>
                  <textarea id="return-reason" class="form-input" placeholder="e.g. Size too small, Product damaged, Wrong item received..." rows="3"></textarea>
                </div>
                <button class="btn btn-primary" id="submit-return-btn">Submit Return Request</button>
              </div>

              <!-- Result -->
              <div id="return-result" style="display:none;"></div>
            </div>

            <!-- Refund Section -->
            <div class="card" id="refund-section">
              <h3>💰 Check Refund Status</h3>
              <p class="text-secondary" style="margin-bottom:var(--space-4);">Track your refund for returned or cancelled orders.</p>
              <div class="flex gap-3" style="flex-wrap:wrap;">
                <input type="text" id="refund-order-id" class="form-input" placeholder="e.g. ORD1004" value="${o==="refund"?s:""}" style="max-width:250px;">
                <button class="btn btn-primary" id="check-refund-btn">Check Refund</button>
              </div>
              <div id="refund-result" style="margin-top:var(--space-4);"></div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="returns-sidebar">
            <div class="card">
              <h4 style="margin-bottom:var(--space-3);">📋 Return Policy</h4>
              <ul class="policy-list">
                <li>Returns accepted within <strong>7 days</strong> of delivery</li>
                <li>Product must be in original condition</li>
                <li>Some hygiene items are <strong>non-returnable</strong></li>
                <li>Refunds processed within <strong>3-5 business days</strong></li>
                <li>Pickup scheduled within 24-48 hours</li>
              </ul>
            </div>
            <div class="card" style="margin-top:var(--space-4);">
              <h4 style="margin-bottom:var(--space-3);">Need Help?</h4>
              <button class="btn btn-outline" style="width:100%;" id="return-ai-btn">💬 Ask ShopSathi</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;let d="";e.querySelector("#check-eligibility-btn").addEventListener("click",async()=>{const r=e.querySelector("#return-order-id").value.trim().toUpperCase();if(!r){g("Please enter an Order ID","warning");return}d=r;const c=e.querySelector("#eligibility-result"),p=e.querySelector("#return-step-2"),l=e.querySelector("#return-step-3"),m=e.querySelector("#return-result");p.style.display="block",l.style.display="none",m.style.display="none",c.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking eligibility...</span></div>';try{const k=await ba(r);k.eligible?(c.innerHTML=`
          <div class="eligibility-card eligible">
            <span class="badge badge-success">✅ Eligible for Return</span>
            <p style="margin-top:var(--space-2);">${k.reason}</p>
            ${k.days_since_delivery!==null?`<p class="text-secondary text-sm">Days since delivery: ${k.days_since_delivery}</p>`:""}
          </div>`,l.style.display="block"):c.innerHTML=`
          <div class="eligibility-card ineligible">
            <span class="badge badge-error">❌ Not Eligible</span>
            <p style="margin-top:var(--space-2);">${k.reason}</p>
          </div>`}catch(k){c.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${k.message}</p></div>`}}),e.querySelector("#submit-return-btn").addEventListener("click",async()=>{const r=e.querySelector("#return-reason").value.trim();if(!r){g("Please enter a reason for return","warning");return}if(!await Lt({title:"Create Return Request?",message:`Are you sure you want to create a return request for order ${d}?`,confirmText:"Yes, Submit Return",type:"primary"}))return;const p=e.querySelector("#return-result");p.style.display="block",p.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Submitting return request...</span></div>';try{const l=await fa(d,r);e.querySelector("#return-reason").value="",p.innerHTML=`
        <div class="return-success-card card card-elevated" style="margin-top:var(--space-4);">
          <span style="font-size:2rem;">🎉</span>
          <h3>Return Request Submitted!</h3>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Return ID</span><strong>${l.return_id}</strong></div>
            <div class="detail-row"><span>Order</span><span>${l.order_id}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${l.status}</span></div>
            <div class="detail-row"><span>Reason</span><span>${l.reason}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${l.message}</p>
        </div>`,g("Return request submitted successfully!","success")}catch(l){p.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${l.message}</p></div>`,g(l.message||"Failed to create return","error")}}),e.querySelector("#check-refund-btn").addEventListener("click",async()=>{const r=e.querySelector("#refund-order-id").value.trim().toUpperCase();if(!r){g("Please enter an Order ID","warning");return}const c=e.querySelector("#refund-result");c.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking refund status...</span></div>';try{const p=await $a(r);c.innerHTML=`
        <div class="refund-card card card-elevated">
          <div class="flex items-center gap-3" style="margin-bottom:var(--space-3);">
            <span style="font-size:1.5rem;">💰</span>
            <h4>Refund Status</h4>
          </div>
          <div class="detail-rows">
            <div class="detail-row"><span>Refund ID</span><strong>${p.refund_id}</strong></div>
            <div class="detail-row"><span>Amount</span><strong>₹${p.amount.toLocaleString("en-IN")}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-primary">${p.refund_status}</span></div>
            <div class="detail-row"><span>Expected</span><span>${p.expected_date||"N/A"}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${p.message}</p>
        </div>`}catch(p){c.innerHTML=`<div class="eligibility-card ineligible"><p>${p.message}</p></div>`}}),e.querySelector("#return-ai-btn").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),s&&o!=="refund"&&e.querySelector("#check-eligibility-btn").click(),s&&o==="refund"&&e.querySelector("#check-refund-btn").click()}async function $i(e){var a,i,t,s;if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to create and manage support tickets.</p>
            <a href="#/login?redirect=/support" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="page-header text-center" style="margin-bottom:var(--space-12);">
          <h1>How can ShopSathi help you?</h1>
          <p>Choose an option below or create a support ticket.</p>
        </div>

        <!-- Quick Actions Grid -->
        <div class="support-actions-grid">
          <a href="#/orders" class="support-action-card card card-hover">
            <span class="support-action-icon">📦</span>
            <strong>Track an Order</strong>
            <span class="text-secondary text-sm">Check live delivery status</span>
          </a>
          <a href="#/orders" class="support-action-card card card-hover">
            <span class="support-action-icon">❌</span>
            <strong>Cancel an Order</strong>
            <span class="text-secondary text-sm">Cancel processing orders</span>
          </a>
          <a href="#/returns" class="support-action-card card card-hover">
            <span class="support-action-icon">↩️</span>
            <strong>Return an Order</strong>
            <span class="text-secondary text-sm">Easy 7-day return process</span>
          </a>
          <a href="#/returns?action=refund" class="support-action-card card card-hover">
            <span class="support-action-icon">💰</span>
            <strong>Check Refund</strong>
            <span class="text-secondary text-sm">Track your refund status</span>
          </a>
          <a href="#/products" class="support-action-card card card-hover">
            <span class="support-action-icon">🛍️</span>
            <strong>Find Products</strong>
            <span class="text-secondary text-sm">Search & browse catalog</span>
          </a>
          <button class="support-action-card card card-hover" id="scroll-to-ticket" style="text-align:left;">
            <span class="support-action-icon">🎫</span>
            <strong>Create Support Ticket</strong>
            <span class="text-secondary text-sm">Report an issue</span>
          </button>
          <button class="support-action-card card card-hover" id="scroll-to-check" style="text-align:left;">
            <span class="support-action-icon">🔎</span>
            <strong>Check Support Ticket</strong>
            <span class="text-secondary text-sm">View ticket status</span>
          </button>
          <button class="support-action-card card card-hover" id="open-ai-support" style="text-align:left;">
            <span class="support-action-icon">💬</span>
            <strong>Talk to ShopSathi AI</strong>
            <span class="text-secondary text-sm">Instant AI assistance</span>
          </button>
        </div>

        <div class="support-forms-layout">
          <!-- Create Ticket -->
          <div class="card" id="ticket-create-section">
            <h3 style="margin-bottom:var(--space-4);">🎫 Create Support Ticket</h3>
            <div class="form-group">
              <label class="form-label">Customer ID *</label>
              <input type="text" id="ticket-customer-id" class="form-input" placeholder="e.g. CUST101" value="${((a=ue())==null?void 0:a.customer_id)||""}">
            </div>
            <div class="form-group" style="margin-top:var(--space-4);">
              <label class="form-label">Issue Category</label>
              <select id="ticket-category" class="form-select">
                <option value="">Select category...</option>
                <option value="Payment Issue">Payment Issue</option>
                <option value="Shipping Delay">Shipping Delay</option>
                <option value="Return Dispute">Return Dispute</option>
                <option value="Cancellation">Cancellation</option>
                <option value="Product Quality">Product Quality</option>
                <option value="General">General Inquiry</option>
              </select>
            </div>
            <div class="form-group" style="margin-top:var(--space-4);">
              <label class="form-label">Order ID (optional)</label>
              <input type="text" id="ticket-order-id" class="form-input" placeholder="e.g. ORD1001">
            </div>
            <div class="form-group" style="margin-top:var(--space-4);">
              <label class="form-label">Description *</label>
              <textarea id="ticket-description" class="form-input" placeholder="Describe your issue in detail..." rows="4"></textarea>
            </div>
            <div class="form-group" style="margin-top:var(--space-4);">
              <label class="form-label">Priority</label>
              <select id="ticket-priority" class="form-select">
                <option value="Low">Low</option>
                <option value="Medium" selected>Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <button class="btn btn-primary" style="margin-top:var(--space-6);" id="create-ticket-btn">Create Ticket</button>
            <div id="ticket-create-result" style="margin-top:var(--space-4);"></div>
          </div>

          <!-- Check / Escalate Ticket -->
          <div>
            <div class="card" id="ticket-check-section">
              <h3 style="margin-bottom:var(--space-4);">🔎 Check Ticket Status</h3>
              <div class="flex gap-3" style="flex-wrap:wrap;">
                <input type="text" id="check-ticket-id" class="form-input" placeholder="e.g. TKT9001" style="max-width:250px;">
                <button class="btn btn-primary" id="check-ticket-btn">Check Status</button>
              </div>
              <div id="ticket-check-result" style="margin-top:var(--space-4);"></div>
            </div>

            <div class="card" style="margin-top:var(--space-6);" id="ticket-escalate-section">
              <h3 style="margin-bottom:var(--space-4);">👨‍💼 Escalate to Human Support</h3>
              <p class="text-secondary text-sm" style="margin-bottom:var(--space-4);">If AI cannot resolve your issue, escalate to a Tier 2 human support agent.</p>
              <div class="flex gap-3" style="flex-wrap:wrap;">
                <input type="text" id="escalate-ticket-id" class="form-input" placeholder="Ticket ID e.g. TKT9001" style="max-width:250px;">
                <button class="btn btn-danger" id="escalate-btn">Escalate Ticket</button>
              </div>
              <div id="escalate-result" style="margin-top:var(--space-4);"></div>
            </div>
          </div>
        </div>
      </div>
    </div>`,(i=e.querySelector("#scroll-to-ticket"))==null||i.addEventListener("click",()=>{var o;(o=e.querySelector("#ticket-create-section"))==null||o.scrollIntoView({behavior:"smooth"})}),(t=e.querySelector("#scroll-to-check"))==null||t.addEventListener("click",()=>{var o;(o=e.querySelector("#ticket-check-section"))==null||o.scrollIntoView({behavior:"smooth"})}),(s=e.querySelector("#open-ai-support"))==null||s.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),e.querySelector("#create-ticket-btn").addEventListener("click",async()=>{const o=e.querySelector("#ticket-customer-id").value.trim(),d=e.querySelector("#ticket-category").value,r=e.querySelector("#ticket-order-id").value.trim(),c=e.querySelector("#ticket-description").value.trim(),p=e.querySelector("#ticket-priority").value,l=e.querySelector("#ticket-create-result");if(!o||!c){g("Please fill Customer ID and Description","warning");return}l.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Creating ticket...</span></div>';try{const m=await ka({customerId:o,description:c,category:d||void 0,priority:p,orderId:r||void 0});e.querySelector("#ticket-description").value="";const k=e.querySelector("#ticket-order-id");k&&(k.value=""),l.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>✅ Ticket Created</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket ID</span><strong>${m.ticket_id}</strong></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${m.priority}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${m.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${m.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${m.message}</p>
        </div>`,g("Support ticket created!","success")}catch(m){l.innerHTML=`<div class="eligibility-card ineligible"><p>${m.message}</p></div>`,g(m.message||"Failed to create ticket","error")}}),e.querySelector("#check-ticket-btn").addEventListener("click",async()=>{const o=e.querySelector("#check-ticket-id").value.trim();if(!o){g("Please enter a Ticket ID","warning");return}const d=e.querySelector("#ticket-check-result");d.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Loading ticket...</span></div>';try{const r=await wa(o),c=r.status==="Escalated"?"badge-warning":r.status==="Resolved"?"badge-success":"badge-primary";d.innerHTML=`
        <div class="card card-elevated">
          <div class="detail-rows">
            <div class="detail-row"><span>Ticket</span><strong>${r.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge ${c}">${r.status}</span></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${r.priority}</span></div>
            <div class="detail-row"><span>Category</span><span>${r.category}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${r.assigned_to}</span></div>
            <div class="detail-row"><span>Description</span><span class="text-sm">${r.description}</span></div>
            ${r.reason_for_escalation?`<div class="detail-row"><span>Escalation Reason</span><span class="text-sm">${r.reason_for_escalation}</span></div>`:""}
          </div>
        </div>`}catch(r){d.innerHTML=`<div class="eligibility-card ineligible"><p>${r.message}</p></div>`}}),e.querySelector("#escalate-btn").addEventListener("click",async()=>{const o=e.querySelector("#escalate-ticket-id").value.trim();if(!o){g("Please enter a Ticket ID","warning");return}if(!await Lt({title:"Escalate to Human Support?",message:`This will escalate ticket ${o} to a Tier 2 Human Support Agent. Continue?`,confirmText:"Yes, Escalate",type:"primary"}))return;const r=e.querySelector("#escalate-result");r.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Escalating...</span></div>';try{const c=await Sa(o);r.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>👨‍💼 Ticket Escalated</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket</span><strong>${c.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-warning">${c.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${c.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${c.message}</p>
        </div>`,g("Ticket escalated to human support","success")}catch(c){r.innerHTML=`<div class="eligibility-card ineligible"><p>${c.message}</p></div>`,g(c.message||"Failed to escalate","error")}})}async function ki(e){const a=ue();if(!ge()||!a){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your account profile and saved addresses.</p>
            <a href="#/login?redirect=/profile" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}const i=!!we();let t=a,s=[],o=0,d=null;if(e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:880px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading profile...</p></div>
      </div>
    </div>`,i)try{const[c,p,l,m]=await Promise.all([es(),at().catch(()=>[]),kt().catch(()=>[]),Ts().catch(()=>null)]);t=c,jt(c),s=p||[],o=Array.isArray(l)?l.length:0,d=m}catch{}else try{const c=await kt();o=Array.isArray(c)?c.length:0}catch{o=0}function r(){var k,y,_,A,w,F;const c=(t.role||"customer").toLowerCase(),p=!!(t.employee_id||t.staff_id||c==="staff"||c==="admin"),l=t.position||t.staff_role_name||(c==="admin"?"Super Admin":p?"Enterprise Staff":"Verified Customer");e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:900px;">
          <div class="page-header flex items-center justify-between" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h1>My Account</h1>
              <p class="text-secondary text-sm">Manage your profile details, saved delivery addresses, and orders.</p>
            </div>
            ${it()?'<a href="#/admin" class="btn btn-primary" id="profile-admin-btn">Open Admin Dashboard →</a>':""}
          </div>

          <div class="profile-grid">
            <!-- Account Overview + Edit Form -->
            <section class="card">
              <div class="profile-header">
                <div class="profile-avatar">
                  <span>${n((t.name||"?").charAt(0).toUpperCase())}</span>
                </div>
                <div>
                  <h2 id="profile-display-name">${n(t.name)}</h2>
                  <div class="flex items-center gap-2" style="margin-top:var(--space-1);flex-wrap:wrap;">
                    <span class="badge badge-primary">${n(t.employee_id||t.customer_id)}</span>
                    ${t.username?`<span class="badge badge-info">@${n(t.username)}</span>`:""}
                    <span class="badge ${it()?"badge-warning":"badge-accent"}">${n(l)}</span>
                    <span class="badge badge-neutral">${o} Orders</span>
                  </div>
                </div>
              </div>

              <div class="divider"></div>

              <form id="profile-update-form" style="margin-top:var(--space-4);">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label" for="prof-name">Full Name</label>
                    <input type="text" id="prof-name" class="form-input" value="${M(t.name)}" required minlength="2" ${i?"":"disabled"}>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="prof-phone">Mobile Number</label>
                    <input type="tel" id="prof-phone" class="form-input" value="${M(t.phone||"")}" required minlength="10" ${i?"":"disabled"}>
                  </div>
                </div>
                <div class="form-group" style="margin-top:var(--space-3);">
                  <label class="form-label">Email Address</label>
                  <input type="email" class="form-input" value="${M(t.email||"")}" disabled>
                </div>
                ${i?'<button type="submit" class="btn btn-primary" id="save-profile-btn" style="margin-top:var(--space-4);">Save Profile Changes</button>':'<p class="text-secondary text-sm" style="margin-top:var(--space-3);">Sign in via password to edit your profile and manage saved addresses.</p>'}
              </form>
            </section>

            <!-- Address Book -->
            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h3>Saved Delivery Addresses</h3>
                ${i?'<button type="button" class="btn btn-outline btn-sm" id="toggle-add-addr-btn">+ Add Address</button>':""}
              </div>

              ${i?`
                <form id="add-address-form" class="card" style="display:none;background:var(--color-bg);margin-bottom:var(--space-4);padding:var(--space-4);">
                  <div class="form-row">
                    <div class="form-group">
                      <label class="form-label">Label</label>
                      <select id="addr-label" class="form-input">
                        <option value="Home">Home</option>
                        <option value="Work">Work</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label">Recipient Name *</label>
                      <input type="text" id="addr-name" class="form-input" value="${M(t.name)}" required>
                    </div>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">Phone (10 digits) *</label>
                      <input type="tel" id="addr-phone" class="form-input" value="${M(t.phone||"")}" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label">PIN Code (6 digits) *</label>
                      <input type="text" id="addr-pin" class="form-input" maxlength="6" placeholder="342001" required>
                    </div>
                  </div>
                  <div class="form-group" style="margin-top:var(--space-3);">
                    <label class="form-label">Address Line 1 *</label>
                    <input type="text" id="addr-line1" class="form-input" placeholder="House/Flat No., Street" required>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">City *</label>
                      <input type="text" id="addr-city" class="form-input" placeholder="Jodhpur" required>
                    </div>
                    <div class="form-group">
                      <label class="form-label">State *</label>
                      <input type="text" id="addr-state" class="form-input" value="Rajasthan" required>
                    </div>
                  </div>
                  <label class="flex items-center gap-2 text-sm" style="margin-top:var(--space-3);cursor:pointer;">
                    <input type="checkbox" id="addr-default" checked> Set as default address
                  </label>
                  <div class="flex gap-2" style="margin-top:var(--space-4);">
                    <button type="submit" class="btn btn-primary btn-sm" id="save-address-btn">Save Address</button>
                    <button type="button" class="btn btn-ghost btn-sm" id="cancel-add-addr-btn">Cancel</button>
                  </div>
                </form>

                <div id="addresses-list" class="addresses-list">
                  ${s.length===0?'<p class="text-secondary text-sm">No saved addresses yet. Add one above for faster checkout.</p>':s.map(b=>`
                      <div class="address-card ${b.is_default?"default":""}" data-addr-id="${b.address_id}">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="badge badge-neutral">${n(b.label)}</span>
                            <strong>${n(b.full_name)}</strong>
                            ${b.is_default?'<span class="badge badge-success">Default</span>':""}
                          </div>
                          <div class="flex gap-2">
                            ${b.is_default?"":`<button type="button" class="btn btn-ghost btn-sm set-default-addr" data-id="${b.address_id}">Make Default</button>`}
                            <button type="button" class="btn btn-ghost btn-sm delete-addr-btn" style="color:var(--color-error);" data-id="${b.address_id}">Delete</button>
                          </div>
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:6px;">
                          ${n(b.address_line1)}${b.address_line2?`, ${n(b.address_line2)}`:""},
                          ${n(b.city)}, ${n(b.state)} — <strong>${n(b.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Phone: ${n(b.phone)}</p>
                      </div>
                    `).join("")}
                </div>
              `:'<p class="text-secondary text-sm">Address book requires a signed-in JWT session.</p>'}
            </section>
          </div>

          ${i&&d?`
            <section class="card" style="margin-top:var(--space-6);" id="profile-whatsapp-card">
              <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
                <div>
                  <h3>WhatsApp Order Alerts &amp; Support Verification</h3>
                  <p class="text-secondary text-sm">Registered Mobile: <strong>${n(d.phone_number)}</strong> — Manage verified WhatsApp order updates &amp; opt-out preferences.</p>
                </div>
                <span class="badge ${d.verified_identity?"badge-success":"badge-neutral"}">
                  ${d.verified_identity?"Phone Verified":"Unverified for Orders"}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="wa-optin-toggle" ${d.opted_in?"checked":""}>
                  Receive automated order, COD collection, return &amp; refund updates on WhatsApp
                </label>
                ${d.verified_identity?`<span class="text-success text-xs" style="font-weight:600;">✓ Linked securely to ${n(t.customer_id)}</span>`:'<button type="button" class="btn btn-outline btn-sm" id="wa-verify-phone-btn">Verify My Phone for WhatsApp Support</button>'}
              </div>
            </section>
          `:""}

          <!-- Quick Links -->
          <div class="profile-links-grid" style="margin-top:var(--space-6);">
            <a href="#/orders" class="card card-hover profile-link">
              <span>📦</span>
              <strong>My Orders (${o})</strong>
            </a>
            <a href="#/returns" class="card card-hover profile-link">
              <span>↩️</span>
              <strong>Returns &amp; Refunds</strong>
            </a>
            <a href="#/wishlist" class="card card-hover profile-link">
              <span>❤️</span>
              <strong>My Wishlist</strong>
            </a>
            <a href="#/support" class="card card-hover profile-link">
              <span>🎫</span>
              <strong>Customer Support</strong>
            </a>
          </div>

          <button type="button" class="btn btn-outline" style="margin-top:var(--space-6);width:100%;" id="logout-btn">
            Log Out
          </button>
        </div>
      </div>`,(k=e.querySelector("#profile-update-form"))==null||k.addEventListener("submit",async b=>{if(b.preventDefault(),!i)return;const q=e.querySelector("#prof-name").value.trim(),R=e.querySelector("#prof-phone").value.trim(),E=e.querySelector("#save-profile-btn");E.disabled=!0;try{const v=await ts({name:q,phone:R});t=v,jt(v),g("Profile updated successfully","success"),r()}catch(v){g(v.message||"Failed to update profile","error"),E.disabled=!1}});const m=e.querySelector("#add-address-form");(y=e.querySelector("#toggle-add-addr-btn"))==null||y.addEventListener("click",()=>{m.style.display=m.style.display==="none"?"block":"none"}),(_=e.querySelector("#cancel-add-addr-btn"))==null||_.addEventListener("click",()=>{m.style.display="none"}),m==null||m.addEventListener("submit",async b=>{b.preventDefault();const q=e.querySelector("#save-address-btn");q.disabled=!0;try{await ga({label:e.querySelector("#addr-label").value,full_name:e.querySelector("#addr-name").value.trim(),phone:e.querySelector("#addr-phone").value.trim(),address_line1:e.querySelector("#addr-line1").value.trim(),city:e.querySelector("#addr-city").value.trim(),state:e.querySelector("#addr-state").value.trim(),pincode:e.querySelector("#addr-pin").value.trim(),is_default:e.querySelector("#addr-default").checked}),s=await at(),g("Delivery address saved","success"),r()}catch(R){g(R.message||"Invalid address details","error"),q.disabled=!1}}),e.querySelectorAll(".set-default-addr").forEach(b=>{b.addEventListener("click",async()=>{try{await as(b.dataset.id,{is_default:!0}),s=await at(),g("Default delivery address updated","success"),r()}catch(q){g(q.message||"Failed to update default address","error")}})}),(A=e.querySelector("#wa-optin-toggle"))==null||A.addEventListener("change",async b=>{try{d=await Ds({opted_in:b.target.checked}),g(d.opted_in?"WhatsApp notifications enabled":"Opted out of WhatsApp notifications","info")}catch(q){g(q.message||"Could not update WhatsApp preference","error")}}),(w=e.querySelector("#wa-verify-phone-btn"))==null||w.addEventListener("click",async()=>{try{d=await Is(),g("WhatsApp phone verified for your orders","success"),r()}catch(b){g(b.message||"Verification failed","error")}}),e.querySelectorAll(".delete-addr-btn").forEach(b=>{b.addEventListener("click",async()=>{try{await ss(b.dataset.id),s=await at(),g("Address removed","info"),r()}catch(q){g(q.message||"Failed to delete address","error")}})}),(F=e.querySelector("#logout-btn"))==null||F.addEventListener("click",async()=>{if(i)try{await va()}catch{}oa(),_t(),g("Logged out successfully","info"),window.location.hash="/login"})}r()}async function wi(e){var _;const a=window.location.hash,i=a.indexOf("?"),t=i!==-1?new URLSearchParams(a.slice(i)):new URLSearchParams,s=t.get("redirect")||null,o=t.get("mode")==="register"?"register":"login";e.innerHTML=`
    <div class="page-content">
      <div class="login-page">
        <div class="login-card card card-elevated">
          <div class="text-center" style="margin-bottom:var(--space-5);">
            ${It(170)}
            <p class="text-secondary text-sm" style="margin-top:var(--space-2);">Smart Shopping. Better Choices.</p>
          </div>

          <!-- Auth Tabs -->
          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${o==="login"?"active":""}" data-tab="login" id="tab-login">Sign In</button>
            <button type="button" class="auth-tab ${o==="register"?"active":""}" data-tab="register" id="tab-register">Create Account</button>
          </div>

          <!-- Sign In Form -->
          <form id="login-form" style="display:${o==="login"?"block":"none"};">
            <div class="form-group">
              <label class="form-label" for="login-identifier">Username, Email, or Employee/Customer ID</label>
              <input type="text" id="login-identifier" class="form-input" placeholder="e.g. superadmin101, SA101, or mahendra.gurjar@shopsathi.ai" required autocomplete="username">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="login-password">Password</label>
              <input type="password" id="login-password" class="form-input" placeholder="Enter your password" required autocomplete="current-password">
            </div>
            <div id="login-error" class="auth-error-msg" style="display:none;"></div>
            <button type="submit" class="btn btn-primary btn-lg" id="login-submit-btn" style="width:100%;margin-top:var(--space-5);">
              Sign In
            </button>
          </form>

          <!-- Registration Form -->
          <form id="register-form" style="display:${o==="register"?"block":"none"};">
            <div class="form-group">
              <label class="form-label" for="reg-name">Full Name *</label>
              <input type="text" id="reg-name" class="form-input" placeholder="e.g. Priya Sharma" required minlength="2">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-email">Email Address *</label>
              <input type="email" id="reg-email" class="form-input" placeholder="priya@example.com" required autocomplete="email">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-phone">10-Digit Mobile Number *</label>
              <input type="tel" id="reg-phone" class="form-input" placeholder="9876543210" required minlength="10">
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label" for="reg-password">Password (min 6 characters) *</label>
              <input type="password" id="reg-password" class="form-input" placeholder="Create a strong password" required minlength="6" autocomplete="new-password">
            </div>
            <div id="register-error" class="auth-error-msg" style="display:none;"></div>
            <button type="submit" class="btn btn-primary btn-lg" id="register-submit-btn" style="width:100%;margin-top:var(--space-5);">
              Create Account
            </button>
          </form>

          <div class="divider" style="margin:var(--space-6) 0;"></div>

          <div>
            <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
              <span class="text-secondary text-sm">Customers, enterprise employees, and admins sign in using their assigned credentials above.</span>
              <button type="button" class="btn btn-ghost btn-sm" id="guest-browse-btn">Browse as Guest</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;const d=e.querySelector("#tab-login"),r=e.querySelector("#tab-register"),c=e.querySelector("#login-form"),p=e.querySelector("#register-form"),l=e.querySelector("#login-error"),m=e.querySelector("#register-error");function k(A){d.classList.toggle("active",A==="login"),r.classList.toggle("active",A==="register"),c.style.display=A==="login"?"block":"none",p.style.display=A==="register"?"block":"none",l.style.display="none",m.style.display="none"}d==null||d.addEventListener("click",()=>k("login")),r==null||r.addEventListener("click",()=>k("register"));async function y(A,w="Welcome back"){const F=$e();if(Ua(A.access_token,A.customer),F.length>0)try{const R=await Nt(F.map(E=>({product_id:E.product_id,quantity:E.quantity})));Me(R)}catch{}g(`${w}, ${A.customer.name}!`,"success");const b=(A.customer.role||"").toLowerCase(),q=b==="admin"||b==="staff"||Array.isArray(A.customer.permissions)&&A.customer.permissions.length>0;s?window.location.hash=s:q?window.location.hash="/admin":window.location.hash="/"}c==null||c.addEventListener("submit",async A=>{A.preventDefault(),l.style.display="none";const w=e.querySelector("#login-identifier").value.trim(),F=e.querySelector("#login-password").value,b=e.querySelector("#login-submit-btn");b.disabled=!0,b.textContent="Signing in...";try{const q=await Za({identifier:w,password:F});await y(q,"Welcome back")}catch(q){l.textContent=q.message||"Invalid credentials.",l.style.display="block"}finally{b.disabled=!1,b.textContent="Sign In"}}),p==null||p.addEventListener("submit",async A=>{A.preventDefault(),m.style.display="none";const w=e.querySelector("#reg-name").value.trim(),F=e.querySelector("#reg-email").value.trim(),b=e.querySelector("#reg-phone").value.trim(),q=e.querySelector("#reg-password").value,R=e.querySelector("#register-submit-btn");R.disabled=!0,R.textContent="Creating account...";try{const E=await Ya({name:w,email:F,phone:b,password:q});await y(E,"Account created")}catch(E){m.textContent=E.message||"Could not create account.",m.style.display="block"}finally{R.disabled=!1,R.textContent="Create Account"}}),(_=e.querySelector("#guest-browse-btn"))==null||_.addEventListener("click",()=>{ra({customer_id:"CUST105",name:"Guest",role:"Guest User",email:"guest@shopsathi.ai",isGuest:!0}),g("Browsing as Guest","info"),window.location.hash="/products"})}const Zt={about:{title:"About ShopSathi AI",subtitle:"Smart Shopping. Better Choices.",body:`
      <p><strong>ShopSathi AI</strong> is a full-stack Indian e-commerce and AI customer support platform developed as a B.Tech CSE Minor Project at <strong>MBM University, Jodhpur</strong> by Mahendra Gurjar (24UCSE4018) and Kailash (24UCSE4014).</p>
      <p style="margin-top:var(--space-4);">The platform pairs a 100-product catalog across six everyday departments (Electronics, Fashion, Footwear, Home &amp; Kitchen, Beauty &amp; Personal Care, and Sports &amp; Fitness) with a deterministic multilingual Chat &amp; Voice assistant supporting English, Hindi, and Hinglish.</p>
    `},contact:{title:"Contact Us",subtitle:"We are here to help 24/7",body:`
      <p><strong>Customer Support Email:</strong> support@shopsathi.ai</p>
      <p style="margin-top:var(--space-3);"><strong>Academic Institution:</strong> Department of Computer Science &amp; Engineering, MBM University, Jodhpur, Rajasthan</p>
      <p style="margin-top:var(--space-3);">Need instant help with an order, return, or refund? Open the <a href="#/support">Support Center</a> or click <strong>Ask ShopSathi AI</strong>.</p>
    `},"return-policy":{title:"Return & Refund Policy",subtitle:"Transparent 7-day customer protection",body:`
      <ul class="policy-list">
        <li>Returns are accepted within <strong>7 calendar days</strong> of delivery on eligible products.</li>
        <li>Items must be unused, in original packaging, with tags and invoice intact.</li>
        <li>Personal hygiene, oral care, skincare, bottles, and innerwear items are marked <strong>Non-Returnable (Final Sale)</strong>.</li>
        <li>Refunds are processed within <strong>3–5 business days</strong> to the original payment method upon quality check.</li>
      </ul>
      <div style="margin-top:var(--space-6);">
        <a href="#/returns" class="btn btn-primary">Go to Returns &amp; Refunds</a>
      </div>
    `},privacy:{title:"Privacy Policy",subtitle:"Customer data isolation & privacy commitment",body:`
      <p>ShopSathi AI enforces strict server-side customer data isolation using authenticated session headers (<code>X-Customer-ID</code>). Customers can only view or modify orders, returns, refunds, and support tickets belonging to their own account.</p>
      <p style="margin-top:var(--space-4);">Cart and wishlist preferences are stored locally in your browser via <code>localStorage</code>. Never share passwords, OTPs, card CVVs, or UPI PINs in chat.</p>
    `},terms:{title:"Terms of Service",subtitle:"Platform usage & demo terms",body:`
      <p>ShopSathi AI currently operates as an academic and demonstration storefront showcasing catalog discovery, order tracking, 7-day return eligibility verification, refund status lookup, and support ticket escalation.</p>
      <p style="margin-top:var(--space-4);">Product prices, MRP discounts, catalog ratings, and delivery pincode estimates displayed on this site are seeded demonstration records.</p>
    `}};async function Si(e,a){const i=(a.slug||"about").toLowerCase(),t=Zt[i]||Zt.about;e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:820px;">
        <nav class="breadcrumb">
          <a href="#/">Home</a> <span>/</span> <span>${t.title}</span>
        </nav>
        <div class="card" style="padding:var(--space-8);">
          <h1>${t.title}</h1>
          <p class="text-secondary" style="margin-top:var(--space-2);margin-bottom:var(--space-6);">${t.subtitle}</p>
          <div class="divider"></div>
          <div style="line-height:1.8;color:var(--color-text);">${t.body}</div>
        </div>
      </div>
    </div>
  `}function pe(e){return`₹${Number(e||0).toLocaleString("en-IN",{maximumFractionDigits:2})}`}function Ct(e="No records in selected date window"){return`<div style="padding:28px 12px;text-align:center;color:var(--ea-muted);font-size:0.84rem;border:1px dashed var(--ea-border);border-radius:8px;">${n(e)}</div>`}function tt(e,{labelKey:a,valueKey:i,formatVal:t=d=>d,color:s="#4f46e5",maxBars:o=10}={}){const d=(e||[]).slice(0,o);if(!d.length)return Ct();const r=Math.max(...d.map(w=>Number(w[i]||0)),1),c=420,p=210,l=42,m=16,k=p-l-m,y=c/d.length,_=Math.max(12,Math.min(34,y*.62)),A=d.map((w,F)=>{const b=Number(w[i]||0),q=Math.max(2,b/r*k),R=F*y+(y-_)/2,E=m+k-q,v=String(w[a]||""),O=v.length>9?`${v.slice(0,8)}..`:v;return`
      <g>
        <title>${n(v)}: ${n(String(t(b)))}</title>
        <rect x="${R.toFixed(1)}" y="${E.toFixed(1)}" width="${_.toFixed(1)}" height="${q.toFixed(1)}" rx="4" fill="${s}" opacity="0.9"></rect>
        <text x="${(R+_/2).toFixed(1)}" y="${p-22}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.72">${n(O)}</text>
      </g>`}).join("");return`
    <svg viewBox="0 0 ${c} ${p}" style="width:100%;height:auto;max-height:220px;display:block;color:var(--ea-text);">
      <line x1="8" y1="${m+k}" x2="${c-8}" y2="${m+k}" stroke="var(--ea-border)" stroke-width="1"></line>
      ${A}
    </svg>`}function Pt(e,{labelKey:a,valueKey:i,secondaryKey:t=null,formatVal:s=r=>r,color:o="#059669",secondaryColor:d="#d97706"}={}){const r=e||[];if(!r.length)return Ct();const c=420,p=200,l=24,m=16,k=34,y=c-l*2,_=p-m-k,A=r.map(S=>Number(S[i]||0)),w=t?r.map(S=>Number(S[t]||0)):[],F=Math.max(...A,...w,1),b=S=>S.map((z,G)=>{const L=r.length===1?c/2:l+G/(r.length-1)*y,N=m+_-z/F*_;return{x:L,y:N,v:z}}),q=b(A),R=q.map(S=>`${S.x.toFixed(1)},${S.y.toFixed(1)}`).join(" "),E=q.map((S,z)=>`<circle cx="${S.x.toFixed(1)}" cy="${S.y.toFixed(1)}" r="3.5" fill="${o}"><title>${n(String(r[z][a]))}: ${n(String(s(S.v)))}</title></circle>`).join("");let v="";if(t&&w.length){const z=b(w).map(G=>`${G.x.toFixed(1)},${G.y.toFixed(1)}`).join(" ");v=`<polyline fill="none" stroke="${d}" stroke-width="2" stroke-dasharray="4 3" points="${z}"></polyline>`}const O=String(r[0][a]||""),B=String(r[r.length-1][a]||"");return`
    <svg viewBox="0 0 ${c} ${p}" style="width:100%;height:auto;max-height:210px;display:block;color:var(--ea-text);">
      <line x1="${l}" y1="${m+_}" x2="${c-l}" y2="${m+_}" stroke="var(--ea-border)" stroke-width="1"></line>
      ${q.length>1?`<polyline fill="none" stroke="${o}" stroke-width="2.5" points="${R}"></polyline>`:""}
      ${v}
      ${E}
      <text x="${l}" y="${p-10}" font-size="9" fill="currentColor" opacity="0.7">${n(O)}</text>
      <text x="${c-l}" y="${p-10}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.7">${n(B)}</text>
    </svg>`}function pt(e,{labelKey:a,valueKey:i,formatVal:t=d=>d,color:s="#4f46e5",maxItems:o=8}={}){const d=(e||[]).slice(0,o);if(!d.length)return Ct();const r=Math.max(...d.map(c=>Number(c[i]||0)),1);return d.map(c=>{const p=Number(c[i]||0),l=Math.min(100,Math.round(p/r*100));return`
        <div style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;font-size:0.79rem;margin-bottom:3px;gap:8px;">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(String(c[a]||""))}</span>
            <strong>${n(String(t(p)))}</strong>
          </div>
          <div style="height:7px;background:var(--ea-surface-alt);border-radius:999px;overflow:hidden;border:1px solid var(--ea-border);">
            <div style="width:${l}%;height:100%;background:${s};border-radius:999px;"></div>
          </div>
        </div>`}).join("")}const ut=["#4f46e5","#059669","#d97706","#dc2626","#0ea5e9","#8b5cf6","#ec4899"];function mt(e,{labelKey:a,valueKey:i,formatVal:t=s=>s}={}){const s=(e||[]).filter(m=>Number(m[i]||0)>0);if(!s.length)return Ct();const o=s.reduce((m,k)=>m+Number(k[i]||0),0)||1,d=52,r=2*Math.PI*d;let c=0;const p=s.map((m,k)=>{const y=Number(m[i]||0),_=y/o*r,A=ut[k%ut.length],w=`
      <circle cx="72" cy="72" r="${d}" fill="transparent"
        stroke="${A}" stroke-width="18"
        stroke-dasharray="${_.toFixed(2)} ${r.toFixed(2)}"
        stroke-dashoffset="${(-c).toFixed(2)}"
        transform="rotate(-90 72 72)">
        <title>${n(String(m[a]))}: ${n(String(t(y)))}</title>
      </circle>`;return c+=_,w}).join(""),l=s.map((m,k)=>`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.78rem;">
          <span style="display:flex;align-items:center;gap:6px;"><span style="width:9px;height:9px;border-radius:2px;background:${ut[k%ut.length]};display:inline-block;"></span>${n(String(m[a]))}</span>
          <strong>${n(String(t(Number(m[i]||0))))}</strong>
        </div>`).join("");return`
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
      <svg width="144" height="144" viewBox="0 0 144 144" style="flex-shrink:0;">
        ${p}
        <text x="72" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ea-text)">${n(String(s.length))} grp</text>
      </svg>
      <div style="flex:1;min-width:140px;display:flex;flex-direction:column;gap:5px;">
        ${l}
      </div>
    </div>`}async function Pa(e,a){var i;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading 16 live analytics charts...</p></div>';try{const t=await zs(a),s=t.charts||{};e.innerHTML=`
      <div class="ea-card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <h3 style="margin:0;">Analytics &amp; Business Intelligence (${n(t.window_label||"")})</h3>
          <p style="margin:2px 0 0;color:var(--ea-muted);font-size:0.82rem;">All 16 visualizations computed live from SQLAlchemy database records. No fabricated figures.</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <label for="ea-granularity" style="font-size:0.8rem;font-weight:600;">Granularity:</label>
          <select id="ea-granularity" class="ea-select">
            <option value="daily" ${a.granularity==="daily"?"selected":""}>Daily</option>
            <option value="weekly" ${a.granularity==="weekly"?"selected":""}>Weekly</option>
            <option value="monthly" ${a.granularity==="monthly"?"selected":""}>Monthly</option>
            <option value="yearly" ${a.granularity==="yearly"?"selected":""}>Yearly</option>
          </select>
        </div>
      </div>

      <div class="ea-charts-grid">
        <div class="ea-chart-card">
          <div class="ea-chart-title">1. Sales Revenue Trend</div>
          <div class="ea-chart-sub">Active gross revenue across selected ${n(t.granularity)} buckets</div>
          ${Pt(s.sales_trend,{labelKey:"period",valueKey:"revenue",formatVal:pe,color:"#4f46e5"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">2. Revenue vs COGS &amp; Expenses</div>
          <div class="ea-chart-sub">Solid green: revenue · Dashed amber: recorded cost &amp; expenses</div>
          ${Pt(s.sales_trend,{labelKey:"period",valueKey:"revenue",secondaryKey:"cost_and_expense",formatVal:pe,color:"#059669",secondaryColor:"#d97706"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">3. Category-Wise Sales Revenue</div>
          <div class="ea-chart-sub">Gross sales grouped by catalog category</div>
          ${mt(s.category_sales,{labelKey:"category",valueKey:"revenue",formatVal:pe})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">4. Top Selling Products</div>
          <div class="ea-chart-sub">Highest revenue-generating active SKUs</div>
          ${pt(s.top_products,{labelKey:"name",valueKey:"revenue",formatVal:pe,color:"#059669"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">5. Lowest Performing SKUs (by Stock Left vs Units Sold)</div>
          <div class="ea-chart-sub">Slow-moving inventory candidates</div>
          ${pt(s.least_products,{labelKey:"name",valueKey:"stock",formatVal:o=>`${o} in stock`,color:"#d97706"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">6. Real COD vs Online Demo Simulations</div>
          <div class="ea-chart-sub">Demo attempts never contribute to real revenue</div>
          ${tt(s.payment_mix,{labelKey:"label",valueKey:"count",formatVal:o=>`${o} tx`,color:"#0ea5e9"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">7. Order Status Distribution</div>
          <div class="ea-chart-sub">Fulfillment lifecycle mix</div>
          ${mt(s.order_status_dist,{labelKey:"status",valueKey:"count",formatVal:o=>`${o} orders`})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">8. New vs Returning Customer Orders</div>
          <div class="ea-chart-sub">Solid: Returning buyers · Dashed: First-time buyers</div>
          ${Pt(s.customer_retention_trend,{labelKey:"period",valueKey:"returning",secondaryKey:"new",formatVal:o=>`${o} orders`,color:"#6366f1",secondaryColor:"#10b981"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">9. Customer Lifetime Value Segments</div>
          <div class="ea-chart-sub">VIP (&ge; ₹5,000), Repeat, and Starter cohorts</div>
          ${mt(s.customer_segments,{labelKey:"segment",valueKey:"count",formatVal:o=>`${o} customers`})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">10. Returns Status Breakdown</div>
          <div class="ea-chart-sub">Requested vs Approved vs Completed returns</div>
          ${tt(s.returns_breakdown,{labelKey:"status",valueKey:"count",formatVal:o=>`${o} returns`,color:"#dc2626"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">11. Inventory Stock Health</div>
          <div class="ea-chart-sub">Active SKU counts per stock threshold band</div>
          ${tt(s.stock_health,{labelKey:"bucket",valueKey:"count",formatVal:o=>`${o} SKUs`,color:"#8b5cf6"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">12. AI Resolution vs Human Escalation</div>
          <div class="ea-chart-sub">Automated AI audit logs vs Tier-2 escalations</div>
          ${mt(s.support_ai_split,{labelKey:"label",valueKey:"count",formatVal:o=>`${o} calls`})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">13. Support Tickets by Category</div>
          <div class="ea-chart-sub">Customer issue concentration</div>
          ${tt(s.ticket_categories,{labelKey:"category",valueKey:"count",formatVal:o=>`${o} tickets`,color:"#f59e0b"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">14. Weekday Order Velocity</div>
          <div class="ea-chart-sub">Order volume across Monday-Sunday</div>
          ${tt(s.weekday_activity,{labelKey:"day",valueKey:"orders",formatVal:o=>`${o} orders`,color:"#4f46e5"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">15. Department Headcount</div>
          <div class="ea-chart-sub">Staff allocation across enterprise departments</div>
          ${pt(s.department_headcount,{labelKey:"department",valueKey:"staff_count",formatVal:o=>`${o} staff`,color:"#0ea5e9"})}
        </div>

        <div class="ea-chart-card">
          <div class="ea-chart-title">16. Revenue Realization &amp; Operational Expenses</div>
          <div class="ea-chart-sub">Gross active orders vs COD collected vs pending vs refunds</div>
          ${pt(s.revenue_funnel,{labelKey:"stage",valueKey:"amount",formatVal:pe,color:"#059669"})}
        </div>
      </div>`,(i=document.getElementById("ea-granularity"))==null||i.addEventListener("change",o=>{a.granularity=o.target.value,Pa(e,a)})}catch(t){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(t.message)}</p></div>`}}async function Ve(e){var a,i,t;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Inventory, Suppliers &amp; Purchase Orders...</p></div>';try{const[s,o,d]=await Promise.all([Ks(),Js().catch(()=>[]),Ys().catch(()=>[])]),r=be("inventory.adjust");e.innerHTML=`
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Active SKUs</span><div class="ea-kpi-value">${s.active_skus} / ${s.total_skus}</div><span class="ea-kpi-sub">Total units: ${s.total_units}</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Low / Out of Stock</span><div class="ea-kpi-value">${s.low_stock_count} (${s.out_of_stock_count} OOS)</div><span class="ea-kpi-sub">Below reorder threshold</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Retail Stock Value</span><div class="ea-kpi-value">${pe(s.retail_inventory_value)}</div><span class="ea-kpi-sub">Selling price valuation</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Verified Cost Value</span><div class="ea-kpi-value">${s.verified_cost_value!==null?pe(s.verified_cost_value):"N/A"}</div><span class="ea-kpi-sub">SKUs w/ cost: ${n(s.cost_sku_coverage)}</span></div>
      </div>

      ${r?`
      <div class="ea-card">
        <h3 style="margin-top:0;">Stock Adjustment Ledger &amp; Purchase Orders</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;">
          <form id="ea-inv-adjust-form" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
            <strong style="font-size:0.88rem;">Quick Stock Adjustment (+/-)</strong>
            <div class="ea-form-grid" style="margin-top:8px;">
              <input class="ea-search-input" name="product_id" placeholder="Product ID (e.g. PRD101)" required>
              <input class="ea-search-input" name="change_qty" type="number" placeholder="Change (+/- e.g. 10 or -2)" required>
              <select class="ea-select" name="reason">
                <option value="manual_adjustment">Manual Adjustment</option>
                <option value="cycle_count">Cycle Count</option>
                <option value="damaged">Damaged / Shrinkage</option>
              </select>
              <input class="ea-search-input" name="note" placeholder="Audit note">
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top:10px;" type="submit">Record Adjustment</button>
          </form>

          <form id="ea-po-form" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
            <strong style="font-size:0.88rem;">Create Purchase Order</strong>
            <div class="ea-form-grid" style="margin-top:8px;">
              <select class="ea-select" name="supplier_id" required>
                <option value="">Select Supplier...</option>
                ${o.map(c=>`<option value="${M(c.supplier_id)}">${n(c.name)} (${n(c.supplier_id)})</option>`).join("")}
              </select>
              <input class="ea-search-input" name="product_id" placeholder="Product ID (e.g. PRD101)" required>
              <input class="ea-search-input" name="quantity" type="number" min="1" placeholder="Quantity" required>
              <input class="ea-search-input" name="unit_cost" type="number" min="1" step="0.01" placeholder="Unit Cost (₹)" required>
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top:10px;" type="submit">Submit Purchase Order</button>
          </form>
        </div>
      </div>`:""}

      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">Purchase Orders (${d.length})</h3>
        </div>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>PO ID</th><th>Supplier</th><th>Product</th><th>Qty</th><th>Total Cost</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${d.length?d.map(c=>`
                <tr>
                  <td><strong>${n(c.po_id)}</strong></td>
                  <td>${n(c.supplier_name)}</td>
                  <td>${n(c.product_name)} (${n(c.product_id)})</td>
                  <td>${c.quantity}</td>
                  <td>${pe(c.total_cost)}</td>
                  <td><span class="badge ${c.status==="Received"?"badge-success":"badge-warning"}">${n(c.status)}</span></td>
                  <td>${c.status==="Ordered"&&r?`<button type="button" class="btn btn-primary btn-sm ea-receive-po" data-po="${M(c.po_id)}">Mark Received</button>`:"—"}</td>
                </tr>`).join(""):'<tr><td colspan="7">No purchase orders created yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">Suppliers (${o.length})</h3>
        </div>
        ${r?`
          <form id="ea-supplier-form" class="ea-form-grid" style="margin-bottom:12px;">
            <input class="ea-search-input" name="name" placeholder="Supplier Name" required>
            <input class="ea-search-input" name="contact_person" placeholder="Contact Person">
            <input class="ea-search-input" name="phone" placeholder="Phone">
            <input class="ea-search-input" name="city" placeholder="City">
            <button type="submit" class="btn btn-secondary btn-sm">+ Add Supplier</button>
          </form>`:""}
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Supplier</th><th>Contact</th><th>Phone</th><th>City</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${o.map(c=>`
                <tr>
                  <td>${n(c.supplier_id)}</td>
                  <td><strong>${n(c.name)}</strong></td>
                  <td>${n(c.contact_person||"—")}</td>
                  <td>${n(c.phone||"—")}</td>
                  <td>${n(c.city||"—")}</td>
                  <td><span class="badge ${c.status==="active"?"badge-success":"badge-danger"}">${n(c.status||"active")}</span></td>
                  <td>${r?`<button type="button" class="btn btn-secondary btn-sm ea-toggle-sup-status" data-sup="${M(c.supplier_id)}" data-status="${M(c.status||"active")}">${c.status==="active"?"Disable":"Activate"}</button>`:"—"}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Recent Stock Movement Ledger</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Movement</th><th>Product</th><th>Delta</th><th>Before &rarr; After</th><th>Reason</th><th>Actor</th></tr></thead>
            <tbody>
              ${s.recent_movements.length?s.recent_movements.map(c=>`
                <tr>
                  <td><code>${n(c.movement_id)}</code></td>
                  <td>${n(c.product_name)} (${n(c.product_id)})</td>
                  <td><strong style="color:${c.change_qty>=0?"var(--ea-success)":"var(--ea-danger)"};">${c.change_qty>=0?"+":""}${c.change_qty}</strong></td>
                  <td>${c.previous_stock} &rarr; ${c.new_stock}</td>
                  <td>${n(c.reason)} ${c.note?`— <small>${n(c.note)}</small>`:""}</td>
                  <td>${n(c.actor_id||"System")}</td>
                </tr>`).join(""):'<tr><td colspan="6">No stock movements logged yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(a=document.getElementById("ea-inv-adjust-form"))==null||a.addEventListener("submit",async c=>{c.preventDefault();const p=new FormData(c.target);try{await Ws({product_id:String(p.get("product_id")||""),change_qty:Number(p.get("change_qty")),reason:String(p.get("reason")||"manual_adjustment"),note:String(p.get("note")||"")||void 0}),g("Inventory adjusted & logged.","success"),await Ve(e)}catch(l){g(l.message,"error")}}),(i=document.getElementById("ea-po-form"))==null||i.addEventListener("submit",async c=>{c.preventDefault();const p=new FormData(c.target);try{await Zs({supplier_id:String(p.get("supplier_id")||""),product_id:String(p.get("product_id")||""),quantity:Number(p.get("quantity")),unit_cost:Number(p.get("unit_cost"))}),g("Purchase Order created.","success"),await Ve(e)}catch(l){g(l.message,"error")}}),(t=document.getElementById("ea-supplier-form"))==null||t.addEventListener("submit",async c=>{c.preventDefault();const p=new FormData(c.target);try{await Qs({name:String(p.get("name")||""),contact_person:String(p.get("contact_person")||"")||void 0,phone:String(p.get("phone")||"")||void 0,city:String(p.get("city")||"")||void 0}),g("Supplier added.","success"),await Ve(e)}catch(l){g(l.message,"error")}}),e.querySelectorAll(".ea-receive-po").forEach(c=>{c.addEventListener("click",async()=>{try{await en(c.dataset.po),g(`Purchase Order ${c.dataset.po} received & stock updated.`,"success"),await Ve(e)}catch(p){g(p.message,"error")}})}),e.querySelectorAll(".ea-toggle-sup-status").forEach(c=>{c.addEventListener("click",async()=>{const p=c.dataset.status==="active"?"inactive":"active";try{await Xs(c.dataset.sup,{status:p}),g(`Supplier ${c.dataset.sup} marked ${p}.`,"success"),await Ve(e)}catch(l){g(l.message,"error")}})})}catch(s){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(s.message)}</p></div>`}}async function ft(e){var a;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Returns &amp; Refunds...</p></div>';try{const[i,t]=await Promise.all([an().catch(()=>[]),nn().catch(()=>[])]),s=be("returns.manage"),o=be("orders.refund");e.innerHTML=`
      <div class="ea-card">
        <h3 style="margin-top:0;">Return Requests (${i.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Return ID</th><th>Order ID</th><th>Customer</th><th>Amount</th><th>Reason</th><th>Status</th><th>Review Action</th></tr></thead>
            <tbody>
              ${i.map(d=>`
                <tr>
                  <td><strong>${n(d.return_id)}</strong></td>
                  <td>${n(d.order_id)}</td>
                  <td>${n(d.customer_id||"—")}</td>
                  <td>${pe(d.order_amount)}</td>
                  <td>${n(d.reason)}</td>
                  <td><span class="badge ${d.status==="Completed"?"badge-success":d.status==="Rejected"?"badge-danger":"badge-warning"}">${n(d.status)}</span></td>
                  <td>
                    ${s?`
                      <div style="display:flex;gap:4px;flex-wrap:wrap;">
                        <button class="btn btn-secondary btn-sm ea-ret-btn" data-id="${M(d.return_id)}" data-status="Approved">Approve</button>
                        <button class="btn btn-primary btn-sm ea-ret-btn" data-id="${M(d.return_id)}" data-status="Completed">Complete &amp; Restock</button>
                        <button class="btn btn-danger btn-sm ea-ret-btn" data-id="${M(d.return_id)}" data-status="Rejected">Reject</button>
                      </div>`:"—"}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Refunds Ledger (${t.length})</h3>
        ${o?`
          <form id="ea-create-refund-form" class="ea-form-grid" style="margin-bottom:12px;">
            <input class="ea-search-input" name="order_id" placeholder="Order ID (duplicate-protected)" required>
            <input class="ea-search-input" name="amount" type="number" step="0.01" placeholder="Amount (optional, defaults to order total)">
            <input class="ea-search-input" name="admin_notes" placeholder="Reason / Notes">
            <button class="btn btn-primary btn-sm" type="submit">Initiate Refund</button>
          </form>`:""}
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Refund ID</th><th>Order</th><th>Customer</th><th>Method</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              ${t.map(d=>`
                <tr>
                  <td><strong>${n(d.refund_id)}</strong></td>
                  <td>${n(d.order_id)}</td>
                  <td>${n(d.customer_id||"—")}</td>
                  <td>${n((d.payment_method||"cod").toUpperCase())}</td>
                  <td><strong>${pe(d.amount)}</strong></td>
                  <td><span class="badge ${d.status==="Completed"?"badge-success":"badge-warning"}">${n(d.status)}</span></td>
                  <td>
                    ${o&&d.status!=="Completed"?`<button class="btn btn-primary btn-sm ea-ref-complete" data-id="${M(d.refund_id)}">Mark Completed</button>`:"Done"}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`,e.querySelectorAll(".ea-ret-btn").forEach(d=>{d.addEventListener("click",async()=>{try{await sn(d.dataset.id,{status:d.dataset.status,restock_product:d.dataset.status==="Completed"}),g(`Return ${d.dataset.id} -> ${d.dataset.status}`,"success"),await ft(e)}catch(r){g(r.message,"error")}})}),(a=document.getElementById("ea-create-refund-form"))==null||a.addEventListener("submit",async d=>{d.preventDefault();const r=new FormData(d.target),c=String(r.get("amount")||"").trim();try{await rn({order_id:String(r.get("order_id")||""),amount:c?Number(c):void 0,admin_notes:String(r.get("admin_notes")||"")||void 0}),g("Refund initiated.","success"),await ft(e)}catch(p){g(p.message,"error")}}),e.querySelectorAll(".ea-ref-complete").forEach(d=>{d.addEventListener("click",async()=>{try{await on(d.dataset.id,{status:"Completed"}),g(`Refund ${d.dataset.id} completed.`,"success"),await ft(e)}catch(r){g(r.message,"error")}})})}catch(i){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(i.message)}</p></div>`}}async function Ra(e){var a,i;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Financial Summary...</p></div>';try{const t=await pn(),s=be("finance.manage"),o=be("reports.export"),d=t.verified_profit||{};e.innerHTML=`
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Gross Active Revenue</span><div class="ea-kpi-value">${pe(t.gross_revenue)}</div><span class="ea-kpi-sub">Excludes Cancelled &amp; Returned</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">COD Collected (Paid)</span><div class="ea-kpi-value" style="color:var(--ea-success);">${pe(t.cod_collected)}</div><span class="ea-kpi-sub">Real settled cash</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">COD Pending Collection</span><div class="ea-kpi-value" style="color:var(--ea-warning);">${pe(t.cod_pending)}</div><span class="ea-kpi-sub">Awaiting delivery/collection</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Operational Expenses</span><div class="ea-kpi-value">${pe(t.expenses_total)}</div><span class="ea-kpi-sub">Refunds: ${pe(t.refunds_total)}</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Verified Net Profit</span><div class="ea-kpi-value">${d.available?pe(d.value):"N/A"}</div><span class="ea-kpi-sub">${n(d.note||"")}</span></div>
      </div>

      <div class="ea-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <span class="badge badge-warning">DEMO_ONLY Online Simulations Isolated</span>
          <p style="margin:6px 0 0;font-size:0.84rem;color:var(--ea-muted);">Demo attempts (${t.demo_online.attempts_total} total, ${t.demo_online.success_count} simulated success) are strictly excluded from revenue &amp; accounting.</p>
        </div>
        ${o?'<button id="ea-export-finance-csv" class="btn btn-primary btn-sm">Export Finance CSV</button>':""}
      </div>

      ${s?`
      <div class="ea-card">
        <h3 style="margin-top:0;">Record Operational Expense</h3>
        <form id="ea-expense-form" class="ea-form-grid">
          <select class="ea-select" name="category">
            <option value="Logistics">Logistics</option>
            <option value="Packaging">Packaging</option>
            <option value="Marketing">Marketing</option>
            <option value="Infrastructure">Infrastructure</option>
            <option value="Salaries">Salaries</option>
            <option value="Other">Other</option>
          </select>
          <input class="ea-search-input" name="title" placeholder="Expense Title" required>
          <input class="ea-search-input" name="amount" type="number" step="0.01" min="1" placeholder="Amount (₹)" required>
          <input class="ea-date-input" name="expense_date" type="date">
          <button type="submit" class="btn btn-primary btn-sm">+ Add Expense</button>
        </form>
      </div>`:""}

      <div class="ea-card">
        <h3 style="margin-top:0;">Recent Expenses</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Category</th><th>Title</th><th>Amount</th><th>Date</th><th>Recorded By</th></tr></thead>
            <tbody>
              ${t.recent_expenses.length?t.recent_expenses.map(r=>`
                <tr>
                  <td><code>${n(r.expense_id)}</code></td>
                  <td>${n(r.category)}</td>
                  <td>${n(r.title)}</td>
                  <td><strong>${pe(r.amount)}</strong></td>
                  <td>${r.expense_date?new Date(r.expense_date).toLocaleDateString("en-IN"):"—"}</td>
                  <td>${n(r.recorded_by||"—")}</td>
                </tr>`).join(""):'<tr><td colspan="6">No operational expenses recorded yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(a=document.getElementById("ea-export-finance-csv"))==null||a.addEventListener("click",async()=>{try{await Dt("/admin/finance/export.csv","shopsathi_finance_ledger.csv"),g("Finance CSV exported.","success")}catch(r){g(r.message,"error")}}),(i=document.getElementById("ea-expense-form"))==null||i.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.target);try{await un({category:String(c.get("category")||"Other"),title:String(c.get("title")||""),amount:Number(c.get("amount")),expense_date:String(c.get("expense_date")||"")||void 0}),g("Expense recorded.","success"),await Ra(e)}catch(p){g(p.message,"error")}})}catch(t){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(t.message)}</p></div>`}}async function Ke(e){e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Staff Directory &amp; RBAC Matrix...</p></div>';try{let F=function(){const R=_.trim().toLowerCase();return s.filter(E=>{if(A!=="ALL"&&E.role_id!==A)return!1;if(w!=="ALL"){const v=E.account_active&&E.status!=="inactive";if(w==="active"&&!v||w==="inactive"&&v)return!1}return R?[E.name,E.username,E.employee_code,E.position,E.email,E.role_name].some(v=>String(v||"").toLowerCase().includes(R)):!0})},b=function(R=[]){return!Array.isArray(R)||R.length===0?"—":R.length<=3?R.join(", "):`${R.slice(0,3).join(", ")} +${R.length-3}`},q=function(R=y==null?void 0:y.role_id){var S,z,G,L,N,W;y=o.find(h=>h.role_id===R)||o[0]||null;const E=new Set((y==null?void 0:y.permissions)||[]),v={};d.forEach(h=>{v[h.module]||(v[h.module]=[]),v[h.module].push(h)});const O=F(),B=s.filter(h=>String(h.notes||"").includes("DEMO EMPLOYEE ACCOUNT")||["SA101","ADM102","GM103","SM104","SE105","IM106","IE107","CSM108","CSA109","FM110","FE111","HRM112","HRE113","MKT114","BA115"].includes(h.employee_code));e.innerHTML=`
        <div class="ea-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">Enterprise Staff Directory (${O.length} / ${s.length})</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">15 enterprise roles · 31 granular permissions · Passwords are bcrypt-hashed and never exposed in API responses.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="search" id="ea-staff-search" class="ea-search-input" value="${M(_)}" placeholder="Search name, @username, ID...">
              <select id="ea-staff-role-filter" class="ea-select">
                <option value="ALL">All Positions/Roles</option>
                ${o.map(h=>`<option value="${M(h.role_id)}" ${A===h.role_id?"selected":""}>${n(h.name)}</option>`).join("")}
              </select>
              <select id="ea-staff-status-filter" class="ea-select">
                <option value="ALL" ${w==="ALL"?"selected":""}>All Status</option>
                <option value="active" ${w==="active"?"selected":""}>Active</option>
                <option value="inactive" ${w==="inactive"?"selected":""}>Inactive</option>
              </select>
            </div>
          </div>

          ${c?`
            <form id="ea-create-staff-form" class="ea-form-grid" style="margin-bottom:14px;padding:12px;border:1px solid var(--ea-border);border-radius:10px;">
              <input class="ea-search-input" name="name" placeholder="Full Name" required>
              <input class="ea-search-input" name="username" placeholder="Username (e.g. opslead116)">
              <input class="ea-search-input" name="email" type="email" placeholder="Staff Email" required>
              <input class="ea-search-input" name="phone" placeholder="10-digit Phone" required>
              <input class="ea-search-input" name="password" type="password" placeholder="Initial Password (min 6)" required>
              <select class="ea-select" name="role_id" required>
                ${k.map(h=>`<option value="${M(h.role_id)}">${n(h.name)}</option>`).join("")}
              </select>
              <select class="ea-select" name="department_id">
                <option value="">Department (Optional)</option>
                ${r.map(h=>`<option value="${M(h.department_id)}">${n(h.name)}</option>`).join("")}
              </select>
              <input class="ea-search-input" name="position" placeholder="Position Title">
              <button type="submit" class="btn btn-primary btn-sm">+ Create Staff User</button>
            </form>`:""}

          <div class="ea-table-wrap">
            <table class="ea-table">
              <thead><tr><th>Employee ID</th><th>Username &amp; Name</th><th>Position / Assigned Role</th><th>Department</th><th>Allowed Modules</th><th>Last Login</th><th>Status</th><th>Manage</th></tr></thead>
              <tbody>
                ${O.map(h=>`
                  <tr>
                    <td><strong>${n(h.employee_code)}</strong><br><small style="color:var(--ea-muted);">${n(h.staff_id)}</small></td>
                    <td>
                      <strong>${n(h.name)}</strong><br>
                      <small style="color:var(--ea-muted);">${h.username?`<code>@${n(h.username)}</code> · `:""}${n(h.email)}</small>
                    </td>
                    <td>
                      <div style="font-size:0.82rem;font-weight:600;margin-bottom:3px;">${n(h.position||h.role_name)}</div>
                      ${c&&(m||h.role_slug!=="super_admin")?`
                        <select class="ea-select ea-staff-role-select" data-staff="${M(h.staff_id)}">
                          ${k.map(D=>`<option value="${M(D.role_id)}" ${h.role_id===D.role_id?"selected":""}>${n(D.name)}</option>`).join("")}
                        </select>`:n(h.role_name)}
                    </td>
                    <td>${n(h.department_name||"—")}</td>
                    <td>
                      <span title="${M((h.allowed_modules||[]).join(", "))}" style="font-size:0.78rem;">
                        ${n(b(h.allowed_modules))} (${h.effective_permissions.length} perms)
                      </span>
                    </td>
                    <td><small style="color:var(--ea-muted);">${h.last_login_at?n(String(h.last_login_at).slice(0,16).replace("T"," ")):"Never"}</small></td>
                    <td><span class="badge ${h.account_active&&h.status!=="inactive"?"badge-success":"badge-danger"}">${n(h.status)}</span></td>
                    <td>
                      ${c&&(m||h.role_slug!=="super_admin")?`
                        <button type="button" class="btn btn-secondary btn-sm ea-toggle-staff-active" data-staff="${M(h.staff_id)}" data-active="${h.account_active}">
                          ${h.account_active?"Deactivate":"Activate"}
                        </button>`:`<span class="badge badge-neutral">${h.role_slug==="super_admin"?"Protected":"View Only"}</span>`}
                    </td>
                  </tr>`).join("")||'<tr><td colspan="8" style="text-align:center;color:var(--ea-muted);">No matching staff accounts found.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        ${m?`
          <div class="ea-card" id="ea-demo-employee-accounts">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <h3 style="margin:0;">DEMO EMPLOYEE ACCOUNTS <span class="badge badge-warning" style="margin-left:6px;">DEMO ONLY · SUPER ADMIN</span></h3>
                <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">Predefined 15 enterprise positions for demonstrations and viva review. Stored passwords and hashes are never displayed.</p>
              </div>
            </div>
            <div class="ea-table-wrap">
              <table class="ea-table">
                <thead><tr><th>Position</th><th>Username</th><th>Employee ID</th><th>Status</th><th>Allowed Modules</th></tr></thead>
                <tbody>
                  ${B.map(h=>`
                    <tr>
                      <td><strong>${n(h.position||h.role_name)}</strong></td>
                      <td><code>${n(h.username||"—")}</code></td>
                      <td><span class="badge badge-info">${n(h.employee_code)}</span></td>
                      <td><span class="badge ${h.account_active&&h.status!=="inactive"?"badge-success":"badge-danger"}">${n(h.status)}</span></td>
                      <td style="font-size:0.78rem;">${n((h.allowed_modules||[]).join(", ")||"—")}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>`:""}

        <div class="ea-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">Role Permissions Matrix (15 Roles · 31 Permissions)</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--ea-muted);">Inspect or customize module permissions per role. Super Admin retains full governance.</p>
            </div>
            <select id="ea-rbac-role-picker" class="ea-select">
              ${o.map(h=>`<option value="${M(h.role_id)}" ${y&&h.role_id===y.role_id?"selected":""}>${n(h.name)} (${h.permissions.length} perms)</option>`).join("")}
            </select>
          </div>

          ${y?`
            <p style="margin:0 0 10px;font-size:0.82rem;color:var(--ea-muted);">${n(y.description||"")}</p>
            <form id="ea-role-perms-form">
              <div class="ea-perm-grid">
                ${Object.entries(v).map(([h,D])=>`
                  <div style="border:1px solid var(--ea-border);border-radius:10px;padding:10px;background:var(--ea-surface-alt);">
                    <strong style="font-size:0.8rem;display:block;margin-bottom:6px;">${n(h)}</strong>
                    ${D.map(u=>`
                      <label style="display:flex;align-items:center;gap:6px;font-size:0.78rem;margin-bottom:4px;cursor:pointer;">
                        <input type="checkbox" name="perm" value="${M(u.permission_code)}"
                          ${E.has(u.permission_code)?"checked":""}
                          ${!p||y.slug==="super_admin"?"disabled":""}>
                        <span>${n(u.label)}</span>
                      </label>`).join("")}
                  </div>`).join("")}
              </div>
              ${p&&y.slug!=="super_admin"?`
                <div style="margin-top:12px;">
                  <button type="submit" class="btn btn-primary btn-sm">Save Permissions for ${n(y.name)}</button>
                </div>`:""}
            </form>`:""}
        </div>`,(S=document.getElementById("ea-staff-search"))==null||S.addEventListener("input",h=>{const D=h.target.selectionStart||0;_=h.target.value,q(y==null?void 0:y.role_id);const u=document.getElementById("ea-staff-search");if(u){u.focus();try{u.setSelectionRange(D,D)}catch{}}}),(z=document.getElementById("ea-staff-role-filter"))==null||z.addEventListener("change",h=>{A=h.target.value,q(y==null?void 0:y.role_id)}),(G=document.getElementById("ea-staff-status-filter"))==null||G.addEventListener("change",h=>{w=h.target.value,q(y==null?void 0:y.role_id)}),(L=document.getElementById("ea-rbac-role-picker"))==null||L.addEventListener("change",h=>{q(h.target.value)}),(N=document.getElementById("ea-role-perms-form"))==null||N.addEventListener("submit",async h=>{if(h.preventDefault(),!y)return;const D=Array.from(h.target.querySelectorAll('input[name="perm"]:checked')).map(u=>u.value);try{await Bs(y.role_id,D),g(`Updated permissions for ${y.name}.`,"success"),await Ke(e)}catch(u){g(u.message,"error")}}),(W=document.getElementById("ea-create-staff-form"))==null||W.addEventListener("submit",async h=>{h.preventDefault();const D=new FormData(h.target);try{await Us({name:String(D.get("name")||""),username:String(D.get("username")||"").trim()||void 0,email:String(D.get("email")||""),phone:String(D.get("phone")||""),password:String(D.get("password")||""),role_id:String(D.get("role_id")||""),department_id:String(D.get("department_id")||"")||void 0,position:String(D.get("position")||"").trim()||void 0}),g("Staff account created.","success"),await Ke(e)}catch(u){g(u.message,"error")}}),e.querySelectorAll(".ea-staff-role-select").forEach(h=>{h.addEventListener("change",async()=>{try{await Kt(h.dataset.staff,{role_id:h.value}),g("Staff role updated.","success"),await Ke(e)}catch(D){g(D.message,"error"),await Ke(e)}})}),e.querySelectorAll(".ea-toggle-staff-active").forEach(h=>{h.addEventListener("click",async()=>{const D=h.dataset.active==="true";try{await Kt(h.dataset.staff,{is_active:!D}),g(`Staff account ${D?"deactivated":"activated"}.`,"success"),await Ke(e)}catch(u){g(u.message,"error")}})})};var a=F,i=b,t=q;const[s,o,d,r]=await Promise.all([La(),js(),Fs().catch(()=>[]),Ca().catch(()=>[])]),c=be("staff.manage"),p=be("roles.manage"),l=ue(),m=!!(l&&(l.is_super_admin||(l.role||"").toLowerCase()==="admin"||l.staff_role==="super_admin")),k=m?o:o.filter(R=>R.slug!=="super_admin");let y=o.find(R=>R.slug!=="super_admin")||o[0]||null,_="",A="ALL",w="ALL";q()}catch(s){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(s.message)}</p></div>`}}async function st(e){var a,i,t;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading HRMS...</p></div>';try{const s=new Date().toISOString().slice(0,10),[o,d,r,c]=await Promise.all([Ca(),vn().catch(()=>[]),hn().catch(()=>[]),La().catch(()=>[])]),p=be("hr.manage");e.innerHTML=`
      <div class="ea-kpi-grid">
        <div class="ea-kpi-card"><span class="ea-kpi-label">Departments</span><div class="ea-kpi-value">${o.length}</div><span class="ea-kpi-sub">Active org units</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Staff Headcount</span><div class="ea-kpi-value">${c.length}</div><span class="ea-kpi-sub">Employee profiles linked</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Attendance Logs</span><div class="ea-kpi-value">${d.length}</div><span class="ea-kpi-sub">Recorded check-ins</span></div>
        <div class="ea-kpi-card"><span class="ea-kpi-label">Pending Leaves</span><div class="ea-kpi-value">${r.filter(l=>l.status==="Pending").length}</div><span class="ea-kpi-sub">Awaiting HR review</span></div>
      </div>

      ${p?`
        <div class="ea-card">
          <h3 style="margin-top:0;">Mark Daily Attendance &amp; Manage Departments</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;">
            <form id="ea-attendance-form" class="ea-form-grid" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
              <select class="ea-select" name="staff_id" required>
                ${c.map(l=>`<option value="${M(l.staff_id)}">${n(l.name)} (${n(l.employee_code)})</option>`).join("")}
              </select>
              <input class="ea-date-input" name="work_date" type="date" value="${s}" required>
              <select class="ea-select" name="status">
                <option value="Present">Present</option>
                <option value="Remote">Remote</option>
                <option value="Half Day">Half Day</option>
                <option value="On Leave">On Leave</option>
                <option value="Absent">Absent</option>
              </select>
              <button type="submit" class="btn btn-primary btn-sm">Save Attendance</button>
            </form>

            <form id="ea-dept-form" class="ea-form-grid" style="border:1px solid var(--ea-border);padding:12px;border-radius:10px;">
              <input class="ea-search-input" name="name" placeholder="Department Name" required>
              <input class="ea-search-input" name="code" placeholder="Code (e.g. MKT)" required>
              <input class="ea-search-input" name="description" placeholder="Description">
              <button type="submit" class="btn btn-secondary btn-sm">+ Create Department</button>
            </form>
          </div>
        </div>`:""}

      <div class="ea-card">
        <h3 style="margin-top:0;">Departments</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Code</th><th>Department</th><th>Description</th><th>Staff</th></tr></thead>
            <tbody>
              ${o.map(l=>`<tr><td><strong>${n(l.code)}</strong></td><td>${n(l.name)}</td><td>${n(l.description||"—")}</td><td>${l.staff_count}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Leave Requests</h3>
        <form id="ea-leave-form" class="ea-form-grid" style="margin-bottom:12px;">
          <select class="ea-select" name="staff_id" required>
            ${c.map(l=>`<option value="${M(l.staff_id)}">${n(l.name)}</option>`).join("")}
          </select>
          <select class="ea-select" name="leave_type">
            <option value="Casual">Casual</option>
            <option value="Sick">Sick</option>
            <option value="Earned">Earned</option>
          </select>
          <input class="ea-date-input" name="start_date" type="date" value="${s}" required>
          <input class="ea-date-input" name="end_date" type="date" value="${s}" required>
          <input class="ea-search-input" name="days" type="number" min="1" value="1" required>
          <input class="ea-search-input" name="reason" placeholder="Leave reason" required>
          <button type="submit" class="btn btn-primary btn-sm">Submit Leave</button>
        </form>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Staff</th><th>Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th><th>Decision</th></tr></thead>
            <tbody>
              ${r.length?r.map(l=>`
                <tr>
                  <td><code>${n(l.leave_id)}</code></td>
                  <td>${n(l.staff_name)}</td>
                  <td>${n(l.leave_type)}</td>
                  <td>${n(l.start_date)} &rarr; ${n(l.end_date)}</td>
                  <td>${l.days}</td>
                  <td>${n(l.reason)}</td>
                  <td><span class="badge ${l.status==="Approved"?"badge-success":l.status==="Rejected"?"badge-danger":"badge-warning"}">${n(l.status)}</span></td>
                  <td>${p&&l.status==="Pending"?`
                    <button class="btn btn-primary btn-sm ea-leave-act" data-id="${M(l.leave_id)}" data-st="Approved">Approve</button>
                    <button class="btn btn-danger btn-sm ea-leave-act" data-id="${M(l.leave_id)}" data-st="Rejected">Reject</button>`:"—"}
                  </td>
                </tr>`).join(""):'<tr><td colspan="8">No leave requests recorded.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Attendance Register</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Date</th><th>Employee</th><th>Status</th><th>Marked By</th></tr></thead>
            <tbody>
              ${d.length?d.map(l=>`<tr><td>${n(l.work_date)}</td><td>${n(l.staff_name)} (${n(l.employee_code)})</td><td><span class="badge badge-accent">${n(l.status)}</span></td><td>${n(l.marked_by||"—")}</td></tr>`).join(""):'<tr><td colspan="4">No attendance marked yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(a=document.getElementById("ea-attendance-form"))==null||a.addEventListener("submit",async l=>{l.preventDefault();const m=new FormData(l.target);try{await gn({staff_id:String(m.get("staff_id")||""),work_date:String(m.get("work_date")||""),status:String(m.get("status")||"Present")}),g("Attendance saved.","success"),await st(e)}catch(k){g(k.message,"error")}}),(i=document.getElementById("ea-dept-form"))==null||i.addEventListener("submit",async l=>{l.preventDefault();const m=new FormData(l.target);try{await mn({name:String(m.get("name")||""),code:String(m.get("code")||""),description:String(m.get("description")||"")}),g("Department created.","success"),await st(e)}catch(k){g(k.message,"error")}}),(t=document.getElementById("ea-leave-form"))==null||t.addEventListener("submit",async l=>{l.preventDefault();const m=new FormData(l.target);try{await yn({staff_id:String(m.get("staff_id")||""),leave_type:String(m.get("leave_type")||"Casual"),start_date:String(m.get("start_date")||""),end_date:String(m.get("end_date")||""),days:Number(m.get("days")||1),reason:String(m.get("reason")||"")}),g("Leave request submitted.","success"),await st(e)}catch(k){g(k.message,"error")}}),e.querySelectorAll(".ea-leave-act").forEach(l=>{l.addEventListener("click",async()=>{try{await bn(l.dataset.id,l.dataset.st),g(`Leave ${l.dataset.id} -> ${l.dataset.st}`,"success"),await st(e)}catch(m){g(m.message,"error")}})})}catch(s){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(s.message)}</p></div>`}}async function Oa(e){e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Support Tickets Queue...</p></div>';try{const a=await cn(),i=be("support.manage");e.innerHTML=`
      <div class="ea-card">
        <h3 style="margin-top:0;">Support Tickets &amp; Escalations (${a.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Ticket</th><th>Customer</th><th>Category / Priority</th><th>Description</th><th>Assigned To</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${a.map(t=>`
                <tr>
                  <td><strong>${n(t.ticket_id)}</strong><br><small>${n(t.order_id||"General")}</small></td>
                  <td>${n(t.customer_name)}<br><small>${n(t.customer_id)}</small></td>
                  <td>${n(t.category)}<br><span class="badge ${t.priority==="High"||t.priority==="Critical"?"badge-danger":"badge-accent"}">${n(t.priority)}</span></td>
                  <td style="max-width:260px;">${n(t.description)}</td>
                  <td>
                    ${i?`<input class="ea-search-input ea-tkt-assignee" data-id="${M(t.ticket_id)}" value="${M(t.assigned_to)}" style="width:130px;">`:n(t.assigned_to)}
                  </td>
                  <td>
                    ${i?`
                      <select class="ea-select ea-tkt-status" data-id="${M(t.ticket_id)}">
                        ${["Open","In Progress","Escalated","Resolved"].map(s=>`<option value="${s}" ${t.status===s?"selected":""}>${s}</option>`).join("")}
                      </select>`:n(t.status)}
                  </td>
                  <td>
                    ${i?`<button class="btn btn-primary btn-sm ea-tkt-save" data-id="${M(t.ticket_id)}">Save</button>`:"—"}
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`,e.querySelectorAll(".ea-tkt-save").forEach(t=>{t.addEventListener("click",async()=>{var r,c;const s=t.dataset.id,o=((r=e.querySelector(`.ea-tkt-assignee[data-id="${s}"]`))==null?void 0:r.value)||"",d=((c=e.querySelector(`.ea-tkt-status[data-id="${s}"]`))==null?void 0:c.value)||"Open";try{await dn(s,{assigned_to:o,status:d}),g(`Ticket ${s} updated.`,"success"),await Oa(e)}catch(p){g(p.message,"error")}})})}catch(a){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(a.message)}</p></div>`}}async function $t(e){var a;e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Alerts &amp; Approvals...</p></div>';try{const[i,t]=await Promise.all([bt(),be("notifications.manage")?$n().catch(()=>[]):Promise.resolve([])]);e.innerHTML=`
      <div class="ea-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;">Internal Notifications (${i.unread_count} unread)</h3>
          <button id="ea-mark-all-read" class="btn btn-secondary btn-sm">Mark All Read</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${i.items.length?i.items.map(s=>`
            <div style="border:1px solid var(--ea-border);padding:10px 12px;border-radius:10px;background:${s.is_read?"var(--ea-surface)":"var(--ea-primary-soft)"};display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <div>
                <strong>${n(s.title)}</strong> <span class="badge badge-accent">${n(s.category)}</span>
                <p style="margin:4px 0 0;font-size:0.83rem;color:var(--ea-muted);">${n(s.message)}</p>
              </div>
              ${s.is_read?"<small>Read</small>":`<button class="btn btn-secondary btn-sm ea-notif-read" data-id="${M(s.notification_id)}">Mark Read</button>`}
            </div>`).join(""):"<p>No alerts.</p>"}
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">Operational Approval Queue (${t.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>ID</th><th>Type</th><th>Target</th><th>Summary</th><th>Status</th><th>Decision</th></tr></thead>
            <tbody>
              ${t.length?t.map(s=>`
                <tr>
                  <td><code>${n(s.approval_id)}</code></td>
                  <td>${n(s.request_type)}</td>
                  <td>${n(s.target_id)}</td>
                  <td>${n(s.summary)}</td>
                  <td><span class="badge ${s.status==="Approved"?"badge-success":s.status==="Rejected"?"badge-danger":"badge-warning"}">${n(s.status)}</span></td>
                  <td>
                    ${s.status==="Pending"?`
                      <button class="btn btn-primary btn-sm ea-apr-btn" data-id="${M(s.approval_id)}" data-st="Approved">Approve</button>
                      <button class="btn btn-danger btn-sm ea-apr-btn" data-id="${M(s.approval_id)}" data-st="Rejected">Reject</button>`:n(s.reviewed_by||"Decided")}
                  </td>
                </tr>`).join(""):'<tr><td colspan="6">No pending approvals.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`,(a=document.getElementById("ea-mark-all-read"))==null||a.addEventListener("click",async()=>{await Aa(),g("All notifications marked read.","success"),await $t(e)}),e.querySelectorAll(".ea-notif-read").forEach(s=>{s.addEventListener("click",async()=>{await fn(s.dataset.id),await $t(e)})}),e.querySelectorAll(".ea-apr-btn").forEach(s=>{s.addEventListener("click",async()=>{try{await kn(s.dataset.id,s.dataset.st),g(`Approval ${s.dataset.id} -> ${s.dataset.st}`,"success"),await $t(e)}catch(o){g(o.message,"error")}})})}catch(i){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(i.message)}</p></div>`}}async function xi(e,a="audit-logs"){e.innerHTML='<div class="loading-container"><div class="spinner"></div><p>Loading Security &amp; Governance...</p></div>';try{if(a==="settings"){const t=await Sn();e.innerHTML=`
        <div class="ea-card">
          <h3 style="margin-top:0;">Platform Security &amp; Runtime Posture</h3>
          <p style="font-size:0.84rem;color:var(--ea-muted);">Secrets, JWT keys, API keys, and DB connection strings are never displayed.</p>
          <div class="ea-kpi-grid" style="margin-top:12px;">
            <div class="ea-kpi-card"><span class="ea-kpi-label">Environment Mode</span><div class="ea-kpi-value">${n(t.environment)}</div><span class="ea-kpi-sub">Legacy header auth: ${t.legacy_header_auth_allowed?"Dev Compat":"Blocked"}</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Database Dialect</span><div class="ea-kpi-value">${n(t.database_dialect)}</div><span class="ea-kpi-sub">SQLAlchemy ORM + Pooling</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Gemini AI Model</span><div class="ea-kpi-value">${n(t.gemini_model)}</div><span class="ea-kpi-sub">Configured: ${t.gemini_configured?"Yes":"Fallback only"}</span></div>
            <div class="ea-kpi-card"><span class="ea-kpi-label">Payment &amp; WhatsApp</span><div class="ea-kpi-value">COD + Demo</div><span class="ea-kpi-sub">WhatsApp live: ${t.kipps_whatsapp_enabled?"Enabled":"Disabled (Future)"}</span></div>
          </div>
        </div>`;return}const i=await wn();e.innerHTML=`
      <div class="ea-card">
        <h3 style="margin-top:0;">Centralized Security Audit Trail (${i.security_events.length})</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Time</th><th>Actor</th><th>Module</th><th>Action</th><th>Target</th><th>Detail</th></tr></thead>
            <tbody>
              ${i.security_events.length?i.security_events.map(t=>`
                <tr>
                  <td>${t.created_at?new Date(t.created_at).toLocaleString("en-IN"):"—"}</td>
                  <td><strong>${n(t.actor_customer_id||"System")}</strong><br><small>${n(t.actor_email||"")}</small></td>
                  <td><span class="badge badge-accent">${n(t.module)}</span></td>
                  <td><code>${n(t.action)}</code></td>
                  <td>${n(t.target_type||"")} ${n(t.target_id||"")}</td>
                  <td style="max-width:260px;"><small>${n(t.detail||"—")}</small></td>
                </tr>`).join(""):'<tr><td colspan="6">No security events logged yet.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ea-card">
        <h3 style="margin-top:0;">AI &amp; API Observability Logs</h3>
        <div class="ea-table-wrap">
          <table class="ea-table">
            <thead><tr><th>Function / Intent</th><th>Success</th><th>Escalation</th><th>Latency</th><th>Timestamp</th></tr></thead>
            <tbody>
              ${i.api_audit_events.map(t=>`
                <tr>
                  <td><strong>${n(t.intent||t.function_called)}</strong><br><small>${n(t.function_called)}</small></td>
                  <td><span class="badge ${t.success?"badge-success":"badge-danger"}">${t.success?"OK":"Error"}</span></td>
                  <td>${t.escalation?"Human":"AI"}</td>
                  <td>${n(String(t.response_time_ms))} ms</td>
                  <td>${t.timestamp?new Date(t.timestamp).toLocaleString("en-IN"):"—"}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`}catch(i){e.innerHTML=`<div class="ea-card"><p style="color:var(--ea-danger);">${n(i.message)}</p></div>`}}const ea=[{group:"Executive & BI",items:[{id:"overview",label:"Overview",icon:"📊",perms:["dashboard.view"]},{id:"analytics",label:"Analytics & 16 Charts",icon:"📈",perms:["analytics.view"]}]},{group:"Commerce & ERP",items:[{id:"products",label:"Products & Pricing",icon:"📦",perms:["products.view"]},{id:"inventory",label:"Inventory & Suppliers",icon:"🏭",perms:["inventory.view"]},{id:"orders",label:"Sales & Orders",icon:"🛒",perms:["orders.view"]},{id:"payments",label:"Payments & Demo",icon:"💳",perms:["finance.view","orders.refund"]},{id:"returns",label:"Returns & Refunds",icon:"↩️",perms:["returns.manage","finance.view"]}]},{group:"CRM, Support & AI",items:[{id:"customers",label:"Customer CRM",icon:"👥",perms:["customers.view"]},{id:"support",label:"Support Queue",icon:"🎧",perms:["support.view"]},{id:"whatsapp",label:"WhatsApp Support",icon:"💬",perms:["support.manage","support.view"]},{id:"ai-insights",label:"AI Insights & Ops",icon:"🤖",perms:["ai_ops.view"]}]},{group:"Finance, People & Security",items:[{id:"finance",label:"Finance & Expenses",icon:"💰",perms:["finance.view"]},{id:"staff",label:"Staff & RBAC Roles",icon:"🛡️",perms:["staff.view","roles.manage"]},{id:"hr",label:"HRMS & Attendance",icon:"🗓️",perms:["hr.view"]},{id:"notifications",label:"Alerts & Approvals",icon:"🔔",perms:["dashboard.view","notifications.manage"]},{id:"audit-logs",label:"Security Audit Logs",icon:"📜",perms:["audit_logs.view"]},{id:"settings",label:"Security Posture",icon:"⚙️",perms:["settings.manage"]}]}];function vt(e){if(e==null)return"";const a=Number(e);return`<span class="${a>=0?"ea-delta-up":"ea-delta-down"}">${a>=0?"▲":"▼"} ${Math.abs(a).toFixed(1)}% vs prev</span>`}const ta=["Pending","Confirmed","Processing","Packed","Shipped","Out for Delivery","Delivered","Cancelled"];async function _i(e){if(!ge()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Administrator Sign-In Required</h3>
            <p>Please sign in with an administrator account to access the ShopSathi Admin Portal.</p>
            <a href="#/login?redirect=/admin" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}if(!it()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;" id="admin-forbidden-state">
            <div class="empty-state-icon">⛔</div>
            <h3>403 — Access Denied</h3>
            <p>Your account does not have administrator privileges. Admin actions are protected on the backend.</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Return to Storefront</a>
          </div>
        </div>
      </div>`;return}let a="overview",i=null,t=null,s=null,o={unread_count:0,items:[]},d=[];const r={preset:"30d",dateFrom:"",dateTo:"",granularity:"daily"};let c=typeof localStorage<"u"&&localStorage.getItem("shopsathi_admin_theme")||"light",p=!1,l=!1,m=!1,k="";const y={query:"",category:"",lowStockOnly:!1,page:1},_={query:"",status:"ALL",paymentMethod:"ALL",paymentStatus:"ALL",dateFrom:"",dateTo:"",page:1};let A="",w=null,F=!1,b=null,q=null,R=null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading Enterprise Admin Control Center...</p></div>
      </div>
    </div>`;try{if([i,t,d,s,o]=await Promise.all([ke(10),Wt(r).catch(()=>null),ms().catch(()=>[]),Hs().catch(()=>null),bt().catch(()=>({unread_count:0,items:[]}))]),s!=null&&s.customer_id){const u=ue(),P=u&&u.customer_id===s.customer_id;ra({...P?u:{},customer_id:s.customer_id,name:s.name,email:s.email,role:s.is_super_admin?"admin":"staff",is_active:!0,staff_id:s.staff_id,username:s.username,employee_id:s.employee_id,position:s.position,staff_role:s.role_slug,staff_role_name:s.role_name,is_super_admin:!!s.is_super_admin,last_login_at:s.last_login_at,permissions:Array.isArray(s.permissions)?s.permissions:[]})}}catch(u){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load Admin Dashboard</h3>
            <p>${n(u.message)}</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Back Home</a>
          </div>
        </div>
      </div>`;return}function E(){return ea.map(u=>({group:u.group,items:u.items.filter(P=>Ba(P.perms))})).filter(u=>u.items.length>0)}function v(){for(const u of ea){const P=u.items.find(x=>x.id===a);if(P)return`${u.group} / ${P.label}`}return"Executive Overview"}async function O(){[i,t,o]=await Promise.all([ke(10),Wt(r).catch(()=>null),bt().catch(()=>({unread_count:0,items:[]}))])}async function B(){var _e,ie,re,ye,de,me,Ae,Ne,Oe,ae,ve,Se,Ee,qe,Te,T,le,De,Ie,He,Ye;const u=E(),P=u.flatMap(X=>X.items.map(f=>f.id));P.length&&!P.includes(a)&&(a=P[0]);const x=ue(),J=(s==null?void 0:s.name)||(x==null?void 0:x.name)||"Enterprise Staff",K=(s==null?void 0:s.position)||(x==null?void 0:x.position)||(s==null?void 0:s.role_name)||(x==null?void 0:x.staff_role_name)||((x==null?void 0:x.role)==="admin"?"Super Admin":"Staff"),Z=(s==null?void 0:s.role_name)||(x==null?void 0:x.staff_role_name)||K,Q=(s==null?void 0:s.employee_id)||(x==null?void 0:x.employee_id)||"",ne=(s==null?void 0:s.username)||(x==null?void 0:x.username)||"",j=((s==null?void 0:s.permissions)||(x==null?void 0:x.permissions)||[]).length,V=!!((s==null?void 0:s.is_super_admin)??(x==null?void 0:x.is_super_admin)),se=V?"Full Super Admin Governance":"Role-Scoped Access (Super Admin Governance Restricted)",te=(t==null?void 0:t.kpis)||{},H=v(),oe=H.split(" / ").pop()||"Overview";e.innerHTML=`
      <div class="ea-shell ${p?"sidebar-collapsed":""} ${l?"mobile-nav-open":""}" data-admin-theme="${M(c)}">
        <div class="ea-drawer-backdrop" id="ea-drawer-backdrop"></div>

        <aside class="ea-sidebar" aria-label="Enterprise Admin Navigation">
          <div class="ea-sidebar-header">
            <div class="ea-brand-text">
              <div class="ea-brand-title">ShopSathi Enterprise</div>
              <div class="ea-brand-sub">${n(K)}${Q?` · ${n(Q)}`:""}</div>
              <div style="font-size:0.72rem;opacity:0.84;margin-top:2px;">${n(J)}${ne?` (@${n(ne)})`:""}</div>
            </div>
            <button type="button" class="ea-icon-btn" id="ea-collapse-sidebar" title="Toggle sidebar" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(255,255,255,0.12);">☰</button>
          </div>
          <nav class="ea-sidebar-nav" role="tablist">
            ${u.map(X=>`
              <div class="ea-nav-group-title">${n(X.group)}</div>
              ${X.items.map(f=>`
                <button type="button"
                  class="ea-nav-btn admin-tab ${a===f.id?"active":""}"
                  data-tab="${M(f.id)}">
                  <span class="ea-nav-icon">${f.icon}</span>
                  <span class="ea-nav-label">${n(f.label)}${f.id==="orders"?` (${i.total_orders})`:f.id==="customers"?` (${i.total_customers})`:""}</span>
                </button>`).join("")}
            `).join("")}
          </nav>
        </aside>

        <div class="ea-main">
          <header class="ea-topbar">
            <div class="ea-topbar-left">
              <button type="button" class="ea-icon-btn ea-mobile-only" id="ea-mobile-menu-btn" aria-label="Open navigation">☰</button>
              <div class="ea-breadcrumb">
                <span class="ea-breadcrumb-trail">Admin Control Center / ${n(H)}</span>
                <span class="ea-breadcrumb-title">${n(oe)}</span>
              </div>
              <div id="ea-topbar-identity" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid var(--ea-border);background:var(--ea-surface-alt);font-size:0.78rem;font-weight:600;">
                <span>${n(J)}</span>
                ${Q?`<span class="badge badge-info">${n(Q)}</span>`:""}
                ${ne?`<code>@${n(ne)}</code>`:""}
              </div>
            </div>

            <div class="ea-topbar-right">
              <input type="search" id="ea-global-search" class="ea-search-input" value="${M(k)}" placeholder="Quick search SKU / Order / Customer..." style="min-width:190px;">
              <select id="ea-date-preset" class="ea-select" title="Date Window">
                <option value="today" ${r.preset==="today"?"selected":""}>Today</option>
                <option value="7d" ${r.preset==="7d"?"selected":""}>Last 7 Days</option>
                <option value="30d" ${r.preset==="30d"?"selected":""}>Last 30 Days</option>
                <option value="90d" ${r.preset==="90d"?"selected":""}>Last 90 Days</option>
                <option value="all" ${r.preset==="all"?"selected":""}>All Time</option>
              </select>
              <input type="date" id="ea-date-from" class="ea-date-input" value="${M(r.dateFrom)}" title="Custom Start Date">
              <input type="date" id="ea-date-to" class="ea-date-input" value="${M(r.dateTo)}" title="Custom End Date">
              <button type="button" class="ea-icon-btn" id="ea-notif-btn" title="Notifications">
                🔔 ${o.unread_count>0?`<span class="ea-badge-count">${o.unread_count}</span>`:""}
              </button>
              <button type="button" class="ea-icon-btn" id="ea-theme-toggle" title="Toggle Dark/Light Theme">
                ${c==="dark"?"☀️ Light":"🌙 Dark"}
              </button>
              <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn">Refresh</button>
              <a href="#/products" class="btn btn-ghost btn-sm">Storefront →</a>
              <button type="button" class="btn btn-ghost btn-sm" id="ea-logout-btn">Logout</button>
            </div>
          </header>

          ${m?`
            <div class="ea-notif-popover" id="ea-notif-popover">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <strong style="font-size:0.88rem;">Notifications (${o.unread_count})</strong>
                <button type="button" class="btn btn-ghost btn-sm" id="ea-popover-read-all">Mark read</button>
              </div>
              ${(o.items||[]).slice(0,6).map(X=>`
                <div style="padding:8px 0;border-bottom:1px solid var(--ea-border);font-size:0.8rem;">
                  <strong>${n(X.title)}</strong>
                  <div style="color:var(--ea-muted);margin-top:2px;">${n(X.message)}</div>
                </div>`).join("")||'<p style="font-size:0.8rem;color:var(--ea-muted);">No alerts.</p>'}
              <button type="button" class="btn btn-primary btn-sm" id="ea-open-notif-tab" style="width:100%;margin-top:10px;">Open Alerts &amp; Approvals</button>
            </div>`:""}

          <div class="ea-content">
            <div id="ea-employee-identity-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 14px;margin-bottom:14px;border:1px solid var(--ea-border);border-radius:10px;background:var(--ea-surface-alt);font-size:0.84rem;">
              <div>
                <strong>${n(J)}</strong>
                ${Q?` · <span class="badge badge-info">${n(Q)}</span>`:""}
                ${ne?` · <code>@${n(ne)}</code>`:""}
                · Position: <strong>${n(K)}</strong>
              </div>
              <div style="color:var(--ea-muted);font-size:0.8rem;">
                Role: <strong>${n(Z)}</strong> · ${j} Active Permissions · <span class="badge ${V?"badge-warning":"badge-neutral"}">${n(se)}</span>
              </div>
            </div>

            <!-- Executive KPI Strip (Preserves legacy #admin-kpi-grid IDs + delta comparison) -->
            <section class="ea-kpi-grid" id="admin-kpi-grid">
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Total Revenue (${n((t==null?void 0:t.window_label)||"All")})</span>
                <strong class="ea-kpi-value">₹${Number(i.total_revenue||0).toLocaleString("en-IN")}</strong>
                <span class="ea-kpi-sub">
                  <span>Window: ₹${Number(((_e=te.gross_revenue)==null?void 0:_e.value)??i.total_revenue??0).toLocaleString("en-IN")}</span>
                  ${vt((ie=te.gross_revenue)==null?void 0:ie.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Total Orders</span>
                <strong class="ea-kpi-value">${i.total_orders}</strong>
                <span class="ea-kpi-sub">
                  <span>${i.pending_orders} pending • ${i.delivered_orders} delivered</span>
                  ${vt((re=te.orders)==null?void 0:re.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Avg Order Value &amp; Net</span>
                <strong class="ea-kpi-value">₹${Number(((ye=te.aov)==null?void 0:ye.value)||0).toLocaleString("en-IN")}</strong>
                <span class="ea-kpi-sub">
                  <span>Net: ₹${Number(((de=te.net_revenue)==null?void 0:de.value)||0).toLocaleString("en-IN")}</span>
                  ${vt((me=te.aov)==null?void 0:me.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card">
                <span class="ea-kpi-label">Registered Customers</span>
                <strong class="ea-kpi-value">${i.total_customers}</strong>
                <span class="ea-kpi-sub">
                  <span>${i.active_customers} active accounts</span>
                  ${vt((Ae=te.new_customers)==null?void 0:Ae.delta_pct)}
                </span>
              </div>
              <div class="ea-kpi-card ${i.low_stock_count>0?"kpi-alert":""}">
                <span class="ea-kpi-label">Low-Stock Alerts (&le;${i.low_stock_threshold})</span>
                <strong class="ea-kpi-value">${i.low_stock_count}</strong>
                <span class="ea-kpi-sub">
                  <span>${i.active_products}/${i.total_products} active SKUs</span>
                  <span>Conv: ${(Ne=te.conversion_rate)!=null&&Ne.available?`${te.conversion_rate.value}%`:"N/A"}</span>
                </span>
              </div>
            </section>

            <div id="admin-tab-body"></div>
          </div>
        </div>
      </div>`,(Oe=e.querySelector("#ea-collapse-sidebar"))==null||Oe.addEventListener("click",()=>{var X;p=!p,(X=e.querySelector(".ea-shell"))==null||X.classList.toggle("sidebar-collapsed",p)}),(ae=e.querySelector("#ea-mobile-menu-btn"))==null||ae.addEventListener("click",()=>{var X;l=!l,(X=e.querySelector(".ea-shell"))==null||X.classList.toggle("mobile-nav-open",l)}),(ve=e.querySelector("#ea-drawer-backdrop"))==null||ve.addEventListener("click",()=>{var X;l=!1,(X=e.querySelector(".ea-shell"))==null||X.classList.remove("mobile-nav-open")}),(Se=e.querySelector("#ea-theme-toggle"))==null||Se.addEventListener("click",()=>{c=c==="dark"?"light":"dark";try{localStorage.setItem("shopsathi_admin_theme",c)}catch{}B()}),(Ee=e.querySelector("#ea-notif-btn"))==null||Ee.addEventListener("click",()=>{m=!m,B()}),(qe=e.querySelector("#ea-popover-read-all"))==null||qe.addEventListener("click",async()=>{await Aa().catch(()=>{}),o=await bt().catch(()=>({unread_count:0,items:[]})),m=!1,B()}),(Te=e.querySelector("#ea-open-notif-tab"))==null||Te.addEventListener("click",async()=>{m=!1,a="notifications",await B()}),(T=e.querySelector("#ea-date-preset"))==null||T.addEventListener("change",async X=>{r.preset=X.target.value,r.dateFrom="",r.dateTo="",await O(),await B()});const ce=async()=>{var C,U;const X=((C=e.querySelector("#ea-date-from"))==null?void 0:C.value)||"",f=((U=e.querySelector("#ea-date-to"))==null?void 0:U.value)||"";if(r.dateFrom=X,r.dateTo=f,X&&f){if(f<X){g("End date must be on or after start date.","warning");return}await O(),await B()}};(le=e.querySelector("#ea-date-from"))==null||le.addEventListener("change",ce),(De=e.querySelector("#ea-date-to"))==null||De.addEventListener("change",ce),(Ie=e.querySelector("#ea-global-search"))==null||Ie.addEventListener("keydown",async X=>{if(X.key!=="Enter")return;const f=X.target.value.trim();k=f,f.toUpperCase().startsWith("ORD")?(_.query=f,_.page=1,a="orders"):f.toUpperCase().startsWith("CUST")?(A=f,a="customers"):(y.query=f,y.page=1,a="products"),await B()}),(He=e.querySelector("#ea-logout-btn"))==null||He.addEventListener("click",async()=>{if(we())try{await va()}catch{}oa(),_t(),window.location.hash="#/login"}),(Ye=e.querySelector("#admin-refresh-btn"))==null||Ye.addEventListener("click",async()=>{await O(),await B(),g("Dashboard metrics refreshed","info")}),e.querySelectorAll(".admin-tab").forEach(X=>{X.addEventListener("click",async()=>{a=X.dataset.tab,l=!1,m=!1,await B()})}),await S()}async function S(){const u=e.querySelector("#admin-tab-body");u&&(u.innerHTML='<div class="loading-container" style="padding:var(--space-8);"><div class="spinner"></div></div>',a==="overview"?await z(u):a==="analytics"?await Pa(u,r):a==="products"?await G(u):a==="inventory"?await Ve(u):a==="orders"?await L(u):a==="payments"?await N(u):a==="returns"?await ft(u):a==="customers"?await W(u):a==="support"?await Oa(u):a==="whatsapp"?await D(u):a==="ai-insights"?await h(u):a==="finance"?await Ra(u):a==="staff"?await Ke(u):a==="hr"?await st(u):a==="notifications"?await $t(u):(a==="audit-logs"||a==="settings")&&await xi(u,a))}async function z(u){const P=Object.entries(i.status_breakdown||{});u.innerHTML=`
      <div class="admin-kpi-grid admin-kpi-grid-3" style="margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Collected (Real)</span>
          <strong class="kpi-value" style="color:#059669;">₹${Number(i.cod_collected_amount||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${i.cod_collected_count||0} COD order(s) marked Collected</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Payment Pending</span>
          <strong class="kpi-value" style="color:#D97706;">₹${Number(i.cod_pending_amount||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${i.cod_pending_count||0} active COD order(s) awaiting collection</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">Demo Online Attempts (Non-Revenue)</span>
          <strong class="kpi-value">${i.demo_attempts_total||0}</strong>
          <span class="kpi-sub">${i.demo_success_count||0} demo ok • ${i.demo_failed_count||0} demo failed (₹0 real revenue)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Order Status Breakdown</h3>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${P.map(([x,J])=>`
              <div class="status-stat-pill">
                <span>${n(x)}</span>
                <strong>${J}</strong>
              </div>
            `).join("")}
          </div>

          <div class="divider"></div>
          <h3 style="margin-bottom:var(--space-3);">Recent Orders</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${(i.recent_orders||[]).map(x=>`
                  <tr>
                    <td><strong>${n(x.order_id)}</strong></td>
                    <td>${n(x.customer_id)}</td>
                    <td>₹${Number(x.amount).toLocaleString("en-IN")}</td>
                    <td><span class="badge badge-neutral">${n(x.status)}</span></td>
                    <td><button type="button" class="btn btn-ghost btn-sm quick-manage-order" data-id="${x.order_id}">Manage</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Low-Stock Inventory (&le; ${i.low_stock_threshold} units)</h3>
          ${i.low_stock_products.length===0?'<p class="text-secondary text-sm">All active products are well stocked.</p>':`<div class="admin-table-wrap">
                <table class="admin-table">
                  <thead><tr><th>Product</th><th>Stock</th><th>Quick Restock</th></tr></thead>
                  <tbody>
                    ${i.low_stock_products.map(x=>`
                      <tr>
                        <td>
                          <strong>${n(x.name)}</strong>
                          <div class="text-secondary" style="font-size:0.75rem;">${x.product_id} • ${n(xe(x.category))}</div>
                        </td>
                        <td><span class="badge ${x.stock<=0?"badge-error":"badge-warning"}">${x.stock}</span></td>
                        <td>
                          <div class="flex gap-1">
                            <input type="number" min="0" value="${x.stock}" class="form-input admin-stock-input" data-pid="${x.product_id}" style="width:70px;padding:4px 8px;">
                            <button type="button" class="btn btn-primary btn-sm save-quick-stock" data-pid="${x.product_id}">Save</button>
                          </div>
                        </td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`,u.querySelectorAll(".quick-manage-order").forEach(x=>{x.addEventListener("click",async()=>{_.query=x.dataset.id,a="orders",await B()})}),u.querySelectorAll(".save-quick-stock").forEach(x=>{x.addEventListener("click",async()=>{const J=x.dataset.pid,K=u.querySelector(`.admin-stock-input[data-pid="${J}"]`),Z=parseInt(K==null?void 0:K.value,10);if(isNaN(Z)||Z<0){g("Stock must be >= 0","warning");return}try{await Vt(J,Z),i=await ke(10),g(`Stock for ${J} updated to ${Z}`,"success"),await B()}catch(Q){g(Q.message||"Failed to update stock","error")}})})}async function G(u){var K,Z,Q,ne,j,V,se,te;let P;try{P=await vs(y)}catch(H){u.innerHTML=`<div class="card"><p class="text-secondary">${n(H.message)}</p></div>`;return}const x=d.length>0?d:[{name:"Electronics",display_name:"Electronics"},{name:"Fashion",display_name:"Fashion"},{name:"Footwear",display_name:"Footwear"},{name:"Home",display_name:"Home & Kitchen"},{name:"Beauty & Personal Care",display_name:"Beauty & Personal Care"},{name:"Sports & Fitness",display_name:"Sports & Fitness"}];u.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-prod-search" class="form-input" value="${M(y.query)}" placeholder="Search product ID, name, brand..." style="max-width:260px;">
            <select id="admin-prod-cat" class="form-input" style="max-width:200px;">
              <option value="">All Categories</option>
              ${x.map(H=>`<option value="${M(H.name)}" ${y.category===H.name?"selected":""}>${n(H.display_name)}</option>`).join("")}
            </select>
            <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
              <input type="checkbox" id="admin-prod-lowstock" ${y.lowStockOnly?"checked":""}> Low Stock (&le;10)
            </label>
          </div>
          <button type="button" class="btn btn-primary" id="admin-toggle-add-prod">${F?"Close Form":"+ Add Product"}</button>
        </div>

        <!-- Add or Edit Product Form -->
        ${F||w?`
          <form id="admin-product-form" class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <h3 style="margin-bottom:var(--space-4);">${w?`Edit Product (${w.product_id})`:"Add New Catalog Product"}</h3>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" id="ap-name" class="form-input" value="${M((w==null?void 0:w.name)||"")}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select id="ap-category" class="form-input" required>
                  ${x.map(H=>`<option value="${M(H.name)}" ${((w==null?void 0:w.category)||"Electronics")===H.name?"selected":""}>${n(H.display_name)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Brand</label>
                <input type="text" id="ap-brand" class="form-input" value="${M((w==null?void 0:w.brand)||"ShopSathi")}">
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <input type="text" id="ap-subcat" class="form-input" value="${M((w==null?void 0:w.subcategory)||"")}" placeholder="e.g. Headphones">
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Selling Price (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-price" class="form-input" value="${(w==null?void 0:w.price)||""}" required>
              </div>
              <div class="form-group">
                <label class="form-label">MRP (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-mrp" class="form-input" value="${(w==null?void 0:w.mrp)||""}" required>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Stock Quantity *</label>
                <input type="number" min="0" id="ap-stock" class="form-input" value="${(w==null?void 0:w.stock)??25}" required>
              </div>
              <div class="form-group" style="display:flex;align-items:flex-end;gap:16px;padding-bottom:8px;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-returnable" ${(w==null?void 0:w.returnable)??!0?"checked":""}> 7-Day Returnable
                </label>
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-featured" ${w!=null&&w.is_featured?"checked":""}> Featured
                </label>
              </div>
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label">Description</label>
              <textarea id="ap-desc" class="form-input" rows="2">${n((w==null?void 0:w.description)||"")}</textarea>
            </div>
            <div class="flex gap-2" style="margin-top:var(--space-4);">
              <button type="submit" class="btn btn-primary" id="ap-submit-btn">${w?"Save Changes":"Create Product"}</button>
              <button type="button" class="btn btn-ghost" id="ap-cancel-btn">Cancel</button>
            </div>
          </form>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${P.items.length} of ${P.total} products (Page ${P.page}/${P.total_pages})
        </p>

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price / MRP</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${P.items.map(H=>`
                <tr class="${H.is_active?"":"row-inactive"}">
                  <td><strong>${n(H.product_id)}</strong></td>
                  <td>
                    <strong>${n(H.name)}</strong>
                    <div class="text-secondary" style="font-size:0.75rem;">${n(H.brand||"")}</div>
                  </td>
                  <td>${n(xe(H.category))}</td>
                  <td>
                    <strong>₹${Number(H.price).toLocaleString("en-IN")}</strong>
                    ${H.mrp&&H.mrp>H.price?`<span class="text-secondary text-sm" style="text-decoration:line-through;margin-left:4px;">₹${Number(H.mrp).toLocaleString("en-IN")}</span>`:""}
                  </td>
                  <td>
                    <div class="flex items-center gap-1">
                      <input type="number" min="0" value="${H.stock}" class="form-input admin-row-stock" data-pid="${H.product_id}" style="width:70px;padding:4px 6px;">
                      <button type="button" class="btn btn-outline btn-sm update-stock-btn" data-pid="${H.product_id}">✓</button>
                    </div>
                  </td>
                  <td><span class="badge ${H.is_active?"badge-success":"badge-error"}">${H.is_active?"Active":"Inactive"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-ghost btn-sm edit-prod-btn" data-prod='${M(JSON.stringify(H))}'>Edit</button>
                      ${H.is_active?`<button type="button" class="btn btn-ghost btn-sm deactivate-prod-btn" style="color:var(--color-error);" data-pid="${H.product_id}">Deactivate</button>`:`<button type="button" class="btn btn-ghost btn-sm reactivate-prod-btn" style="color:var(--color-success);" data-pid="${H.product_id}">Activate</button>`}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${P.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ap-prev-page" ${P.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${P.page} of ${P.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ap-next-page" ${P.page>=P.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let J=null;(K=u.querySelector("#admin-prod-search"))==null||K.addEventListener("input",H=>{clearTimeout(J),J=setTimeout(async()=>{y.query=H.target.value.trim(),y.page=1,await G(u)},250)}),(Z=u.querySelector("#admin-prod-cat"))==null||Z.addEventListener("change",async H=>{y.category=H.target.value,y.page=1,await G(u)}),(Q=u.querySelector("#admin-prod-lowstock"))==null||Q.addEventListener("change",async H=>{y.lowStockOnly=H.target.checked,y.page=1,await G(u)}),(ne=u.querySelector("#admin-toggle-add-prod"))==null||ne.addEventListener("click",async()=>{w=null,F=!F,await G(u)}),(j=u.querySelector("#ap-cancel-btn"))==null||j.addEventListener("click",async()=>{w=null,F=!1,await G(u)}),(V=u.querySelector("#admin-product-form"))==null||V.addEventListener("submit",async H=>{H.preventDefault();const oe={name:u.querySelector("#ap-name").value.trim(),category:u.querySelector("#ap-category").value,brand:u.querySelector("#ap-brand").value.trim()||"ShopSathi",subcategory:u.querySelector("#ap-subcat").value.trim()||null,price:parseFloat(u.querySelector("#ap-price").value),mrp:parseFloat(u.querySelector("#ap-mrp").value),stock:parseInt(u.querySelector("#ap-stock").value,10),returnable:u.querySelector("#ap-returnable").checked,is_featured:u.querySelector("#ap-featured").checked,description:u.querySelector("#ap-desc").value.trim()};try{if(w)await Gt(w.product_id,oe),g(`Updated ${w.product_id}`,"success");else{const ce=await gs(oe);g(`Created product ${ce.product_id}`,"success")}w=null,F=!1,i=await ke(10),await B()}catch(ce){g(ce.message||"Product save failed","error")}}),u.querySelectorAll(".update-stock-btn").forEach(H=>{H.addEventListener("click",async()=>{var _e;const oe=H.dataset.pid,ce=parseInt((_e=u.querySelector(`.admin-row-stock[data-pid="${oe}"]`))==null?void 0:_e.value,10);if(isNaN(ce)||ce<0){g("Invalid stock quantity","warning");return}try{await Vt(oe,ce),i=await ke(10),g(`Stock for ${oe} set to ${ce}`,"success"),await G(u)}catch(ie){g(ie.message||"Stock update failed","error")}})}),u.querySelectorAll(".edit-prod-btn").forEach(H=>{H.addEventListener("click",async()=>{w=JSON.parse(H.dataset.prod),F=!1,await G(u)})}),u.querySelectorAll(".deactivate-prod-btn").forEach(H=>{H.addEventListener("click",async()=>{const oe=H.dataset.pid;try{await hs(oe,!1),i=await ke(10),g(`Product ${oe} deactivated`,"info"),await G(u)}catch(ce){g(ce.message||"Deactivation failed","error")}})}),u.querySelectorAll(".reactivate-prod-btn").forEach(H=>{H.addEventListener("click",async()=>{const oe=H.dataset.pid;try{await Gt(oe,{is_active:!0}),i=await ke(10),g(`Product ${oe} activated`,"success"),await G(u)}catch(ce){g(ce.message||"Activation failed","error")}})}),(se=u.querySelector("#ap-prev-page"))==null||se.addEventListener("click",async()=>{y.page=Math.max(1,y.page-1),await G(u)}),(te=u.querySelector("#ap-next-page"))==null||te.addEventListener("click",async()=>{y.page++,await G(u)})}async function L(u){var J,K,Z,Q,ne,j,V,se,te,H,oe,ce,_e,ie,re,ye,de,me,Ae,Ne,Oe,ae,ve,Se,Ee,qe,Te;let P;try{P=await ys(_)}catch(T){u.innerHTML=`<div class="card"><p class="text-secondary">${n(T.message)}</p></div>`;return}u.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-ord-search" class="form-input" value="${M(_.query)}" placeholder="Search Order ID, customer, tracking..." style="max-width:240px;">
            <select id="admin-ord-status" class="form-input" style="max-width:170px;">
              <option value="ALL">All Statuses</option>
              ${ta.map(T=>`<option value="${T}" ${_.status===T?"selected":""}>${T}</option>`).join("")}
            </select>
            <select id="admin-ord-pay-method" class="form-input" style="max-width:150px;">
              <option value="ALL" ${_.paymentMethod==="ALL"?"selected":""}>All Methods</option>
              <option value="cod" ${_.paymentMethod==="cod"?"selected":""}>COD Only</option>
            </select>
            <select id="admin-ord-pay-status" class="form-input" style="max-width:175px;">
              <option value="ALL" ${_.paymentStatus==="ALL"?"selected":""}>All Pay States</option>
              <option value="Pending" ${_.paymentStatus==="Pending"?"selected":""}>Pending Collection</option>
              <option value="Paid" ${_.paymentStatus==="Paid"?"selected":""}>Collected (Paid)</option>
              <option value="Cancelled" ${_.paymentStatus==="Cancelled"?"selected":""}>Cancelled</option>
              <option value="Refunded" ${_.paymentStatus==="Refunded"?"selected":""}>Refunded</option>
            </select>
            <input type="date" id="admin-ord-from" class="form-input" value="${M(_.dateFrom)}" title="From Date" style="max-width:145px;">
            <input type="date" id="admin-ord-to" class="form-input" value="${M(_.dateTo)}" title="To Date" style="max-width:145px;">
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="admin-ord-reset">Reset</button>
          ${be("reports.export")?'<button type="button" class="btn btn-primary btn-sm" id="admin-ord-export-csv">Export CSV</button>':""}
        </div>

        ${q?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-invoice-modal">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Tax Invoice ${n(q.invoice_number)}</h3>
              <div class="flex gap-2">
                <button type="button" class="btn btn-primary btn-sm" id="ao-print-invoice">Print Invoice</button>
                <button type="button" class="btn btn-ghost btn-sm" id="close-invoice-modal">Close</button>
              </div>
            </div>
            <p class="text-sm"><strong>Seller:</strong> ${n(((J=q.seller)==null?void 0:J.name)||"ShopSathi AI Retail")} (${n(((K=q.seller)==null?void 0:K.city)||"")})</p>
            <p class="text-sm"><strong>Billed To:</strong> ${n(((Z=q.customer)==null?void 0:Z.name)||"")} (${n(((Q=q.customer)==null?void 0:Q.customer_id)||"")}) · ${n(((ne=q.customer)==null?void 0:ne.email)||"")}</p>
            <p class="text-sm" style="margin-top:6px;"><strong>Total:</strong> ₹${Number(((j=q.order)==null?void 0:j.amount)||0).toLocaleString("en-IN")} (${n(q.payment_disclaimer||"")})</p>
            <div class="text-xs text-secondary" style="margin-top:6px;">Items: ${(((V=q.order)==null?void 0:V.items)||[]).map(T=>`${n(T.product_name)} ×${T.quantity} (₹${T.line_total})`).join(", ")||`${n(((se=q.order)==null?void 0:se.product_name)||"")} ×${((te=q.order)==null?void 0:te.quantity)||1}`}</div>
          </div>
        `:""}

        ${b?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-order-inspector">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Manage Order ${n(b.order_id)}</h3>
              <div class="flex gap-2">
                <button type="button" class="btn btn-secondary btn-sm" id="ao-view-invoice-btn">View Invoice</button>
                <button type="button" class="btn btn-ghost btn-sm" id="close-ord-inspector">Close</button>
              </div>
            </div>
            <div class="order-detail-grid">
              <div>
                <p class="text-sm"><strong>Customer:</strong> ${n(b.customer_id)} • <strong>Total:</strong> ₹${Number(b.amount).toLocaleString("en-IN")} (${n((b.payment_method||"cod").toUpperCase())} / ${b.payment_status==="Paid"?"Collected":n(b.payment_status||"Pending")})</p>
                ${b.shipping_address?`
                  <p class="text-secondary text-sm" style="margin-top:4px;">
                    <strong>Shipping:</strong> ${n(b.shipping_address.full_name||"")},
                    ${n(b.shipping_address.address_line1||"")},
                    ${n(b.shipping_address.city||"")} ${n(b.shipping_address.pincode||"")}
                  </p>
                `:""}
                ${(b.payment_method||"cod").toLowerCase()==="cod"&&!["Cancelled","Returned","Return Requested"].includes(b.status)?`
                  <div class="flex gap-2" style="margin-top:var(--space-3);flex-wrap:wrap;align-items:center;">
                    <span class="text-xs text-secondary">COD Collection:</span>
                    ${b.payment_status!=="Paid"?'<button type="button" class="btn btn-primary btn-sm" id="ao-mark-cod-paid-btn">Mark COD Collected (Paid)</button>':'<button type="button" class="btn btn-outline btn-sm" id="ao-mark-cod-pending-btn">Reset COD to Pending</button>'}
                  </div>
                `:""}
              </div>
              <form id="admin-update-order-form" class="flex gap-2" style="flex-wrap:wrap;align-items:flex-end;">
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">New Status</label>
                  <select id="ao-status" class="form-input">
                    ${ta.map(T=>`<option value="${T}" ${b.status===T?"selected":""}>${T}</option>`).join("")}
                  </select>
                </div>
                <div class="form-group" style="min-width:150px;">
                  <label class="form-label">Courier</label>
                  <input type="text" id="ao-courier" class="form-input" value="${M(b.courier_name||"")}" placeholder="e.g. Delhivery">
                </div>
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">Tracking #</label>
                  <input type="text" id="ao-tracking" class="form-input" value="${M(b.tracking_number||"")}" placeholder="e.g. DL892101">
                </div>
                <button type="submit" class="btn btn-primary" id="ao-save-btn">Update Order</button>
              </form>
              <form id="ao-note-form" class="flex gap-2" style="margin-top:var(--space-3);flex-wrap:wrap;width:100%;">
                <input type="text" id="ao-note-input" class="form-input" placeholder="Add internal admin note..." style="flex:1;min-width:220px;" required>
                <button type="submit" class="btn btn-outline btn-sm">Add Internal Note</button>
              </form>
            </div>
          </div>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${P.items.length} of ${P.total} orders (Page ${P.page}/${P.total_pages})
        </p>

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Tracking</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${P.items.map(T=>`
                <tr>
                  <td><strong>${n(T.order_id)}</strong><div class="text-secondary" style="font-size:0.72rem;">${new Date(T.order_date).toLocaleDateString("en-IN")}</div></td>
                  <td>${n(T.customer_id)}</td>
                  <td>${n(T.product_name)} <span class="text-secondary text-sm">(×${T.quantity})</span></td>
                  <td><strong>₹${Number(T.amount).toLocaleString("en-IN")}</strong></td>
                  <td><span class="text-sm">${n((T.payment_method||"cod").toUpperCase())}</span> <span class="badge ${T.payment_status==="Paid"?"badge-success":"badge-neutral"}">${n(T.payment_status||"Pending")}</span></td>
                  <td><span class="badge badge-primary">${n(T.status)}</span></td>
                  <td class="text-sm">${T.tracking_number?`${n(T.courier_name||"")} #${n(T.tracking_number)}`:'<span class="text-secondary">—</span>'}</td>
                  <td><button type="button" class="btn btn-outline btn-sm manage-ord-btn" data-order='${M(JSON.stringify(T))}'>Manage</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${P.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ao-prev-page" ${P.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${P.page} of ${P.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ao-next-page" ${P.page>=P.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let x=null;(H=u.querySelector("#admin-ord-search"))==null||H.addEventListener("input",T=>{clearTimeout(x),x=setTimeout(async()=>{_.query=T.target.value.trim(),_.page=1,await L(u)},250)}),(oe=u.querySelector("#admin-ord-status"))==null||oe.addEventListener("change",async T=>{_.status=T.target.value,_.page=1,await L(u)}),(ce=u.querySelector("#admin-ord-pay-method"))==null||ce.addEventListener("change",async T=>{_.paymentMethod=T.target.value,_.page=1,await L(u)}),(_e=u.querySelector("#admin-ord-pay-status"))==null||_e.addEventListener("change",async T=>{_.paymentStatus=T.target.value,_.page=1,await L(u)}),(ie=u.querySelector("#admin-ord-from"))==null||ie.addEventListener("change",async T=>{_.dateFrom=T.target.value,_.page=1,await L(u)}),(re=u.querySelector("#admin-ord-to"))==null||re.addEventListener("change",async T=>{_.dateTo=T.target.value,_.page=1,await L(u)}),(ye=u.querySelector("#admin-ord-reset"))==null||ye.addEventListener("click",async()=>{_.query="",_.status="ALL",_.paymentMethod="ALL",_.paymentStatus="ALL",_.dateFrom="",_.dateTo="",_.page=1,b=null,q=null,await L(u)}),(de=u.querySelector("#admin-ord-export-csv"))==null||de.addEventListener("click",async()=>{try{await Dt("/admin/orders/export.csv","shopsathi_orders_report.csv"),g("Orders CSV downloaded.","success")}catch(T){g(T.message,"error")}}),(me=u.querySelector("#ao-view-invoice-btn"))==null||me.addEventListener("click",async()=>{if(b)try{q=await Gs(b.order_id),await L(u)}catch(T){g(T.message,"error")}}),(Ae=u.querySelector("#close-invoice-modal"))==null||Ae.addEventListener("click",async()=>{q=null,await L(u)}),(Ne=u.querySelector("#ao-print-invoice"))==null||Ne.addEventListener("click",()=>{typeof window<"u"&&window.print&&window.print()}),(Oe=u.querySelector("#ao-note-form"))==null||Oe.addEventListener("submit",async T=>{var De,Ie;if(T.preventDefault(),!b)return;const le=(Ie=(De=u.querySelector("#ao-note-input"))==null?void 0:De.value)==null?void 0:Ie.trim();if(le)try{await Vs(b.order_id,le),g("Internal order note saved.","success"),u.querySelector("#ao-note-input").value=""}catch(He){g(He.message,"error")}}),(ae=u.querySelector("#ao-mark-cod-paid-btn"))==null||ae.addEventListener("click",async()=>{if(b)try{const T=await Et(b.order_id,"Paid","Marked collected in Admin Portal");b=T,i=await ke(10),g(`Order ${T.order_id} COD marked Collected`,"success"),await L(u)}catch(T){g(T.message||"Unable to mark COD collected","error")}}),(ve=u.querySelector("#ao-mark-cod-pending-btn"))==null||ve.addEventListener("click",async()=>{if(b)try{const T=await Et(b.order_id,"Pending","Reset to Pending in Admin Portal");b=T,i=await ke(10),g(`Order ${T.order_id} COD reset to Pending`,"info"),await L(u)}catch(T){g(T.message||"Unable to reset COD status","error")}}),u.querySelectorAll(".manage-ord-btn").forEach(T=>{T.addEventListener("click",async()=>{b=JSON.parse(T.dataset.order),await L(u)})}),(Se=u.querySelector("#close-ord-inspector"))==null||Se.addEventListener("click",async()=>{b=null,await L(u)}),(Ee=u.querySelector("#admin-update-order-form"))==null||Ee.addEventListener("submit",async T=>{if(T.preventDefault(),!!b)try{const le=await bs(b.order_id,{status:u.querySelector("#ao-status").value,courier_name:u.querySelector("#ao-courier").value.trim(),tracking_number:u.querySelector("#ao-tracking").value.trim()});b=le,i=await ke(10),g(`Order ${le.order_id} updated to ${le.status}`,"success"),await L(u)}catch(le){g(le.message||"Status update rejected","error")}}),(qe=u.querySelector("#ao-prev-page"))==null||qe.addEventListener("click",async()=>{_.page=Math.max(1,_.page-1),await L(u)}),(Te=u.querySelector("#ao-next-page"))==null||Te.addEventListener("click",async()=>{_.page++,await L(u)})}async function N(u){let P;try{P=await fs()}catch(K){u.innerHTML=`<div class="card"><p class="text-secondary">${n(K.message||"Unable to load payment overview")}</p></div>`;return}const x=P.real_cod||{},J=P.demo_online||{};u.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
          <div>
            <h3>Real Cash on Delivery (COD) Collections</h3>
            <p class="text-secondary text-sm">Only active real payment method. Pending COD orders turn Collected (Paid) upon delivery or authorized collection.</p>
          </div>
          <span class="badge badge-success">Active Payment Method: COD</span>
        </div>

        <div class="admin-kpi-grid admin-kpi-grid-4" style="margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Orders Total</span>
            <strong class="kpi-value">${x.cod_orders_count||0}</strong>
            <span class="kpi-sub">${x.cod_cancelled_returned_count||0} cancelled / returned</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Pending</span>
            <strong class="kpi-value" style="color:#D97706;">${x.cod_pending_count||0}</strong>
            <span class="kpi-sub">₹${Number(x.cod_pending_amount||0).toLocaleString("en-IN")} awaiting collection</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Collected (Paid)</span>
            <strong class="kpi-value" style="color:#059669;">${x.cod_collected_count||0}</strong>
            <span class="kpi-sub">₹${Number(x.cod_collected_amount||0).toLocaleString("en-IN")} real collected revenue</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Gateway Integration</span>
            <strong class="kpi-value" style="font-size:1.1rem;">Deferred</strong>
            <span class="kpi-sub">No external payment gateway connected</span>
          </div>
        </div>

        <h4 style="margin-bottom:var(--space-3);">Recent COD Orders</h4>
        <div class="admin-table-wrap">
          <table class="admin-table" id="admin-cod-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Order Status</th><th>Amount</th><th>COD Payment</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${(x.recent_cod_orders||[]).map(K=>`
                <tr>
                  <td><strong>${n(K.order_id)}</strong></td>
                  <td>${n(K.customer_id)}</td>
                  <td><span class="badge badge-neutral">${n(K.status)}</span></td>
                  <td><strong>₹${Number(K.amount).toLocaleString("en-IN")}</strong></td>
                  <td>
                    <span class="badge ${K.payment_status==="Paid"?"badge-success":"badge-warning"}">
                      ${K.payment_status==="Paid"?"Collected (Paid)":n(K.payment_status||"Pending")}
                    </span>
                  </td>
                  <td>
                    ${K.payment_status!=="Paid"?`<button type="button" class="btn btn-primary btn-sm quick-collect-cod-btn" data-oid="${M(K.order_id)}">Mark Collected</button>`:'<span class="text-secondary text-xs">Collected</span>'}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card" style="border-color:#F59E0B;" id="admin-demo-telemetry-card">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
          <div>
            <div class="flex items-center gap-2" style="flex-wrap:wrap;">
              <h3>Online Payment Simulation Telemetry</h3>
              <span class="demo-mode-pill">DEMO MODE ONLY • EXCLUDED FROM REVENUE</span>
            </div>
            <p class="text-secondary text-sm" style="margin-top:4px;">Educational checkout simulations logged separately in <code>demo_payment_attempts</code>. Zero real money charged; never counted toward COD revenue.</p>
          </div>
        </div>

        <div class="admin-kpi-grid admin-kpi-grid-3" style="margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Online Attempts</span>
            <strong class="kpi-value">${J.total_attempts||0}</strong>
            <span class="kpi-sub">Isolated educational simulations</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Success</span>
            <strong class="kpi-value" style="color:#2563EB;">${J.success_count||0}</strong>
            <span class="kpi-sub">₹0 real revenue credited</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Failures</span>
            <strong class="kpi-value" style="color:#DC2626;">${J.failed_count||0}</strong>
            <span class="kpi-sub">UI error-handling demos</span>
          </div>
        </div>

        <h4 style="margin-bottom:var(--space-3);">Recent Demo Simulation Attempts</h4>
        ${(J.recent_attempts||[]).length===0?'<p class="text-secondary text-sm">No demo payment simulations logged yet.</p>':`<div class="admin-table-wrap">
              <table class="admin-table" id="admin-demo-table">
                <thead>
                  <tr><th>Attempt ID</th><th>Customer</th><th>Channel</th><th>Demo Outcome</th><th>Simulated Amount</th><th>Real Payment?</th></tr>
                </thead>
                <tbody>
                  ${J.recent_attempts.map(K=>`
                    <tr>
                      <td><code>${n(K.attempt_id)}</code></td>
                      <td>${n(K.customer_id)}</td>
                      <td>${n(K.channel)}</td>
                      <td><span class="badge ${K.simulated_outcome==="DEMO_SUCCESS"?"badge-primary":"badge-error"}">${n(K.simulated_outcome)}</span></td>
                      <td>₹${Number(K.amount).toLocaleString("en-IN")}</td>
                      <td><span class="badge badge-neutral">No (Demo Only)</span></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>`}
      </div>`,u.querySelectorAll(".quick-collect-cod-btn").forEach(K=>{K.addEventListener("click",async()=>{const Z=K.dataset.oid;try{await Et(Z,"Paid","Collected from Payments & Demo tab"),i=await ke(10),g(`COD payment marked Collected for ${Z}`,"success"),await N(u)}catch(Q){g(Q.message||"Collection failed","error")}})})}async function W(u){var Z,Q,ne;let P=[],x=[];try{[P,x]=await Promise.all([ks(A),tn(A,"ALL").catch(()=>[])])}catch(j){u.innerHTML=`<div class="card"><p class="text-secondary">${n(j.message)}</p></div>`;return}const J=new Map(x.map(j=>[j.customer_id,j.segment]));u.innerHTML=`
      <div class="card">
        <div class="admin-toolbar" style="justify-content:space-between;">
          <input type="search" id="admin-cust-search" class="form-input" value="${M(A)}" placeholder="Search customer name, email, phone, ID..." style="max-width:320px;">
          ${be("customers.export")?'<button type="button" class="btn btn-primary btn-sm" id="admin-cust-export-csv">Export CRM CSV</button>':""}
        </div>

        ${R?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Order History for ${n(R.customerId)} (${R.orders.length})</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-cust-orders">Close</button>
            </div>
            ${R.orders.length===0?'<p class="text-secondary text-sm">This customer has not placed any orders yet.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead><tr><th>Order ID</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      ${R.orders.map(j=>`
                        <tr>
                          <td><strong>${n(j.order_id)}</strong></td>
                          <td>${n(j.product_name)}</td>
                          <td>₹${Number(j.amount).toLocaleString("en-IN")}</td>
                          <td><span class="badge badge-primary">${n(j.status)}</span></td>
                          <td>${new Date(j.order_date).toLocaleDateString("en-IN")}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
          </div>
        `:""}

        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Account</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${P.map(j=>`
                <tr class="${j.is_active?"":"row-inactive"}">
                  <td><strong>${n(j.customer_id)}</strong></td>
                  <td><strong>${n(j.name)}</strong></td>
                  <td>
                    <div class="text-sm">${n(j.email)}</div>
                    <div class="text-secondary" style="font-size:0.75rem;">${n(j.phone)}</div>
                  </td>
                  <td>
                    <span class="badge ${j.role==="admin"?"badge-warning":"badge-neutral"}">${n(j.role)}</span>
                    ${J.get(j.customer_id)?`<span class="badge badge-primary" style="margin-left:4px;">${n(J.get(j.customer_id))}</span>`:""}
                  </td>
                  <td>${j.order_count}</td>
                  <td>₹${Number(j.total_spent).toLocaleString("en-IN")}</td>
                  <td><span class="badge ${j.is_active?"badge-success":"badge-error"}">${j.is_active?"Active":"Disabled"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-outline btn-sm view-cust-orders-btn" data-cid="${j.customer_id}">Orders</button>
                      ${j.customer_id!=="CUST102"&&be("customers.edit")?`<button type="button" class="btn btn-ghost btn-sm toggle-cust-status-btn" data-cid="${j.customer_id}" data-next="${!j.is_active}">${j.is_active?"Disable":"Activate"}</button>`:""}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`,(Z=u.querySelector("#admin-cust-export-csv"))==null||Z.addEventListener("click",async()=>{try{await Dt("/admin/crm/export.csv","shopsathi_customers_crm.csv"),g("Customer CRM CSV downloaded.","success")}catch(j){g(j.message,"error")}});let K=null;(Q=u.querySelector("#admin-cust-search"))==null||Q.addEventListener("input",j=>{clearTimeout(K),K=setTimeout(async()=>{A=j.target.value.trim(),await W(u)},250)}),u.querySelectorAll(".view-cust-orders-btn").forEach(j=>{j.addEventListener("click",async()=>{const V=j.dataset.cid;try{const se=await ws(V);R={customerId:V,orders:se},await W(u)}catch(se){g(se.message||"Failed to fetch customer orders","error")}})}),(ne=u.querySelector("#close-cust-orders"))==null||ne.addEventListener("click",async()=>{R=null,await W(u)}),u.querySelectorAll(".toggle-cust-status-btn").forEach(j=>{j.addEventListener("click",async()=>{const V=j.dataset.cid,se=j.dataset.next==="true";try{await Ss(V,se),i=await ke(10),g(`Customer ${V} ${se?"activated":"disabled"}`,"info"),await W(u)}catch(te){g(te.message||"Failed to update customer status","error")}})})}async function h(u){var K,Z;let P,x=null;try{[P,x]=await Promise.all([Os(!0),ln().catch(()=>null)])}catch(Q){u.innerHTML=`<div class="card"><p class="text-secondary">${n(Q.message||"Unable to load AI Insights")}</p></div>`;return}const J=P.sales_trend||{};u.innerHTML=`
      ${x?`
        <div class="ea-kpi-grid" style="margin-bottom:var(--space-5);">
          <div class="ea-kpi-card"><span class="ea-kpi-label">Gemini Model</span><div class="ea-kpi-value" style="font-size:1.1rem;">${n(((K=x.ai_config)==null?void 0:K.model)||"N/A")}</div><span class="ea-kpi-sub">Configured: ${(Z=x.ai_config)!=null&&Z.gemini_configured?"Yes":"Fallback"}</span></div>
          <div class="ea-kpi-card"><span class="ea-kpi-label">AI Conversations</span><div class="ea-kpi-value">${x.conversations_total}</div><span class="ea-kpi-sub">${x.messages_total} total messages</span></div>
          <div class="ea-kpi-card"><span class="ea-kpi-label">AI Resolved Logs</span><div class="ea-kpi-value">${x.ai_resolved_calls} / ${x.audit_calls_total}</div><span class="ea-kpi-sub">${x.escalated_calls} escalated to human</span></div>
        </div>`:""}
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-ai-summary-card">
        <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);flex-wrap:wrap;gap:8px;">
          <h3>AI Executive Store Summary</h3>
          <span class="badge ${P.used_gemini?"badge-primary":"badge-neutral"}">
            ${P.used_gemini?"Gemini Summarized":"Grounded DB Analytics"}
          </span>
        </div>
        <div class="text-sm" style="line-height:1.7;">${n(P.executive_summary).replace(/\n/g,"<br>")}</div>
      </div>

      <div class="admin-kpi-grid admin-kpi-grid-2" style="margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">7-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(J.revenue_7d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${J.orders_7d||0} non-cancelled order(s)</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">30-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(J.revenue_30d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${J.orders_30d||0} non-cancelled order(s)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Most Purchased Products (Real Orders)</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(P.most_purchased||[]).map(Q=>`
                  <tr>
                    <td><strong>${n(Q.name)}</strong><div class="text-secondary text-xs">${n(Q.product_id)} • ${n(xe(Q.category))}</div></td>
                    <td><strong>${Q.units_sold}</strong></td>
                    <td>₹${Number(Q.revenue).toLocaleString("en-IN")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Category Demand &amp; Most Viewed</h3>
          <div class="admin-table-wrap" style="margin-bottom:var(--space-4);">
            <table class="admin-table">
              <thead><tr><th>Category</th><th>Units Sold</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(P.category_demand||[]).map(Q=>`
                  <tr>
                    <td><strong>${n(xe(Q.category))}</strong></td>
                    <td>${Q.units_sold}</td>
                    <td>₹${Number(Q.revenue).toLocaleString("en-IN")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <h4 style="margin-bottom:var(--space-2);">Most Viewed Products</h4>
          ${(P.most_viewed||[]).length===0?'<p class="text-secondary text-sm">No product detail views recorded yet.</p>':`<ul style="padding-left:18px;font-size:0.85rem;line-height:1.7;">
                ${P.most_viewed.map(Q=>`<li><strong>${n(Q.name)}</strong> (${n(Q.product_id)}) — ${Q.views} view(s)</li>`).join("")}
              </ul>`}
        </div>
      </div>`}async function D(u){let P;try{P=await Ms()}catch(V){u.innerHTML=`<div class="card"><p class="text-secondary">${n(V.message||"Unable to load WhatsApp overview")}</p></div>`;return}const x=P.connection||{},J=P.metrics||{},K=P.recent_messages||[],Z=P.notifications||[],Q=P.escalations||[],ne=P.conversations||[],j=P.approved_templates||[];u.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-whatsapp-status-card">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-3);flex-wrap:wrap;">
          <div>
            <h3>Kipps.AI &amp; WhatsApp Integration Status</h3>
            <p class="text-secondary text-sm">${n(x.note||"")}</p>
          </div>
          <span class="badge ${x.live_configured?"badge-success":"badge-warning"}">
            ${x.live_configured?"Live Kipps Connected":"Adapter Foundation (Credentials Pending)"}
          </span>
        </div>

        <div class="admin-kpi-grid admin-kpi-grid-5" style="margin-top:var(--space-4);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Inbound Messages</span>
            <strong class="kpi-value">${J.inbound_count||0}</strong>
            <span class="kpi-sub">${ne.length} phone thread(s)</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Outbound Messages</span>
            <strong class="kpi-value">${J.outbound_count||0}</strong>
            <span class="kpi-sub">${J.sent_count||0} delivered live</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Failed / Mocked Outbound</span>
            <strong class="kpi-value" style="color:#D97706;">${J.failed_or_mocked_count||0}</strong>
            <span class="kpi-sub">Retryable from log below</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Human Escalations</span>
            <strong class="kpi-value">${J.escalations_count||0}</strong>
            <span class="kpi-sub">WhatsApp support tickets</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Order Notifications</span>
            <strong class="kpi-value">${J.notifications_count||0}</strong>
            <span class="kpi-sub">${j.length} approved templates</span>
          </div>
        </div>

        ${(x.missing_credentials||[]).length>0?`
          <p class="text-xs text-secondary" style="margin-top:var(--space-3);">
            <strong>Required env keys for live Kipps delivery:</strong> ${x.missing_credentials.map(V=>`<code>${n(V)}</code>`).join(", ")}
          </p>
        `:""}
      </div>

      <div class="admin-overview-grid" style="margin-bottom:var(--space-6);">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Incoming &amp; Outgoing Message Logs</h3>
          ${K.length===0?'<p class="text-secondary text-sm">No WhatsApp webhook messages or outbound notifications recorded yet.</p>':`<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-messages-table">
                  <thead>
                    <tr><th>Dir</th><th>Phone / Customer</th><th>Intent / Event</th><th>Message</th><th>Delivery</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    ${K.map(V=>`
                      <tr>
                        <td><span class="badge ${V.direction==="inbound"?"badge-primary":"badge-neutral"}">${n(V.direction)}</span></td>
                        <td>
                          <div class="text-sm"><strong>${n(V.phone_number)}</strong></div>
                          <div class="text-xs text-secondary">${n(V.customer_id||"Unlinked")}</div>
                        </td>
                        <td class="text-xs">${n(V.intent||V.event_type||"-")}</td>
                        <td class="text-xs" style="max-width:240px;">${n(String(V.body||"").slice(0,120))}</td>
                        <td>
                          <span class="badge ${V.delivery_status==="sent"?"badge-success":V.delivery_status==="failed"?"badge-error":"badge-neutral"}">
                            ${n(V.delivery_status)}
                          </span>
                          ${V.retry_count>0?`<div class="text-xs text-secondary">Retries: ${V.retry_count}</div>`:""}
                        </td>
                        <td>
                          ${V.direction==="outbound"&&["failed","mocked_not_configured"].includes(V.delivery_status)?`<button type="button" class="btn btn-outline btn-sm wa-retry-btn" data-mid="${V.id}">Retry</button>`:'<span class="text-xs text-secondary">—</span>'}
                        </td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Support Conversations &amp; Escalations</h3>
          ${Q.length===0?'<p class="text-secondary text-sm" style="margin-bottom:var(--space-4);">No WhatsApp human escalations open.</p>':`<div class="admin-table-wrap" style="margin-bottom:var(--space-4);">
                <table class="admin-table">
                  <thead><tr><th>Ticket</th><th>Customer</th><th>Order</th><th>Status</th></tr></thead>
                  <tbody>
                    ${Q.map(V=>`
                      <tr>
                        <td><strong>${n(V.ticket_id)}</strong></td>
                        <td>${n(V.customer_id)}</td>
                        <td>${n(V.order_id||"General")}</td>
                        <td><span class="badge badge-warning">${n(V.status)}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}

          <h4 style="margin-bottom:var(--space-2);">Notification Delivery Log &amp; Templates</h4>
          ${Z.length===0?'<p class="text-secondary text-sm">No automated state notifications triggered yet.</p>':`<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-notifs-table">
                  <thead><tr><th>Order</th><th>Event</th><th>Template</th><th>Status</th></tr></thead>
                  <tbody>
                    ${Z.map(V=>`
                      <tr>
                        <td><strong>${n(V.order_id||"-")}</strong></td>
                        <td>${n(V.event_type)}</td>
                        <td><code style="font-size:0.72rem;">${n(V.template_name)}</code></td>
                        <td><span class="badge badge-neutral">${n(V.status)}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`,u.querySelectorAll(".wa-retry-btn").forEach(V=>{V.addEventListener("click",async()=>{const se=parseInt(V.dataset.mid,10);try{const te=await Ns(se);g(`Retry #${te.retry_count} completed (${te.delivery_status})`,"info"),await D(u)}catch(te){g(te.message||"Retry failed","error")}})})}await B()}he("/",ei);he("/products",ai);he("/products/:id",si);he("/cart",ni);he("/wishlist",ii);he("/checkout",oi);he("/order-confirmation/:id",ci);he("/orders",li);he("/orders/:id",hi);he("/returns",fi);he("/support",$i);he("/profile",ki);he("/login",wi);he("/info/:slug",Si);he("/admin",_i);const Ht=document.getElementById("app"),Li=Wa();Ht.appendChild(Li);const At=document.createElement("main");At.id="main-content";At.setAttribute("role","main");Ht.appendChild(At);const Ci=Ja();Ht.appendChild(Ci);const Ai=Yn();document.body.appendChild(Ai);Fa(At);
