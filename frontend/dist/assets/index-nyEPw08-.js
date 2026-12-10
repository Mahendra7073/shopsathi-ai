(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&t(c)}).observe(document,{childList:!0,subtree:!0});function r(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function t(s){if(s.ep)return;s.ep=!0;const n=r(s);fetch(s.href,n)}})();const ze={};let Ue=null;function K(e,a){ze[e]=a}function wa(){return(window.location.hash.slice(1)||"/").split("?")[0]}function Sa(e){if(ze[e])return{handler:ze[e],params:{}};for(const[a,r]of Object.entries(ze)){const t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)continue;const n={};let c=!0;for(let i=0;i<t.length;i++)if(t[i].startsWith(":"))n[t[i].slice(1)]=s[i];else if(t[i]!==s[i]){c=!1;break}if(c)return{handler:r,params:n}}return null}function $a(e){async function a(){const r=wa(),t=Sa(r);if(Ue&&(Ue(),Ue=null),t){const s=await t.handler(e,t.params);typeof s=="function"&&(Ue=s)}else e.innerHTML=`
        <div class="container page-content">
          <div class="empty-state" style="min-height: 60vh;">
            <div class="empty-state-icon">🔍</div>
            <h3>Page Not Found</h3>
            <p>The page you're looking for doesn't exist.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: var(--space-4);">Go Home</a>
          </div>
        </div>`;window.scrollTo({top:0,behavior:"instant"})}return window.addEventListener("hashchange",a),a(),()=>window.removeEventListener("hashchange",a)}function mt(e=140,a="dark"){const r=a==="light"?"#FFFFFF":"#0F172A",t=a==="light"?"#60A5FA":"#2563EB",s=a==="light"?"#60A5FA":"#2563EB";return`<svg width="${e}" height="${Math.round(e*.3)}" viewBox="0 0 480 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi AI logo">
    <g>
      <rect x="10" y="35" width="50" height="55" rx="8" stroke="${t}" stroke-width="4" fill="none"/>
      <path d="M22 35 C22 20, 48 20, 48 35" stroke="${t}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="58" r="6" fill="#06B6D4"/>
      <path d="M35 48 L35 44" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M35 72 L35 68" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M25 58 L21 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M49 58 L45 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <text x="75" y="82" font-family="Inter, sans-serif" font-weight="800" font-size="46" fill="${r}">Shop<tspan fill="${s}">Sathi</tspan> <tspan fill="#06B6D4">AI</tspan></text>
  </svg>`}function xa(e=44){return`<svg width="${e}" height="${e}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi icon">
    <rect x="8" y="18" width="48" height="38" rx="10" fill="#2563EB"/>
    <path d="M20 18 C20 6, 44 6, 44 18" stroke="#2563EB" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="7" fill="white"/>
    <path d="M32 24 L32 20" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M32 50 L32 46" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M21 35 L17 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M47 35 L43 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24 27 L21.5 24.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 43 L42.5 45.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
  </svg>`}function ye(e=32){return`<svg width="${e}" height="${e}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="9" width="24" height="19" rx="5" fill="#2563EB"/>
    <path d="M10 9 C10 3, 22 3, 22 9" stroke="#2563EB" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="17.5" r="3.5" fill="white"/>
    <line x1="16" y1="12" x2="16" y2="10.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="16" y1="24.5" x2="16" y2="23" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="10.5" y1="17.5" x2="9" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="23" y1="17.5" x2="21.5" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`}function zt(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none"/>
  </svg>`}function Ve(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>`}const Vt="shopsathi_cart",Jt="shopsathi_wishlist",le="shopsathi_current_customer",Oe="shopsathi_auth_token",we="shopsathi_user",dt=new Set;function Me(e){try{return typeof localStorage<"u"?localStorage.getItem(e):null}catch{return null}}function Se(e,a){try{typeof localStorage<"u"&&localStorage.setItem(e,a)}catch{}}function Z(e){try{typeof localStorage<"u"&&localStorage.removeItem(e)}catch{}}function Wt(e){return dt.add(e),()=>dt.delete(e)}function xe(e,a){dt.forEach(r=>r(e,a))}function oe(){return Me(Oe)||null}function te(){try{const e=Me(le)||Me(we);if(!e)return null;const a=JSON.parse(e);if(!a||!a.customer_id)return Z(le),Z(we),null;const r=String(a.customer_id).trim().toUpperCase();return{...a,customer_id:r}}catch{return Z(le),Z(we),null}}function W(){const e=te();return!(!e||e.customer_id==="CUST105"||e.isGuest)}function Je(){const e=te();return!W()||!e?!1:(e.role||"").toLowerCase()==="admin"&&!!oe()}function La(e,a){Z(we),e?Se(Oe,e):Z(Oe),a?Se(le,JSON.stringify(a)):Z(le),xe("user-changed",a)}function Ca(e){Z(we),e?Se(le,JSON.stringify(e)):(Z(le),Z(Oe)),xe("user-changed",e)}function At(e){if(!e)return;const r={...te()||{},...e};Se(le,JSON.stringify(r)),xe("user-changed",r)}function _a(){Z(Oe),Z(le),Z(we),xe("user-changed",null)}function ee(){try{return JSON.parse(Me(Vt))||[]}catch{return[]}}function De(e){Se(Vt,JSON.stringify(e)),xe("cart-changed",e)}function me(e){const r=(Array.isArray(e==null?void 0:e.items)?e.items:[]).map(t=>({product_id:t.product_id,name:t.name,price:t.unit_price,mrp:t.mrp||t.unit_price,brand:t.brand||"ShopSathi",category:t.category,image_url:t.image_url||null,stock:typeof t.available_stock=="number"?t.available_stock:99,quantity:t.quantity}));return De(r),r}function vt(e){const a=ee().find(r=>r.product_id===e);return a?a.quantity:0}function Kt(e,a=1){const r=ee(),t=r.find(n=>n.product_id===e.product_id),s=typeof e.stock=="number"?e.stock:1/0;if(s<=0)return r;if(t){const n=Math.min(t.quantity+a,s);t.quantity=n,t.stock=typeof e.stock=="number"?e.stock:t.stock,t.image_url=e.image_url||t.image_url,t.brand=e.brand||t.brand,t.mrp=e.mrp||t.mrp}else r.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,description:e.description,image_url:e.image_url||null,stock:typeof e.stock=="number"?e.stock:99,quantity:Math.min(a,s)});return De(r),r}function Tt(e,a){let r=ee();if(a<=0)r=r.filter(t=>t.product_id!==e);else{const t=r.find(s=>s.product_id===e);if(t){const s=typeof t.stock=="number"?t.stock:1/0;t.quantity=Math.min(a,s)}}return De(r),r}function Ea(e){const a=ee().filter(r=>r.product_id!==e);return De(a),a}function gt(){De([])}function qa(){return ee().reduce((e,a)=>e+a.quantity,0)}function Xt(){return ee().reduce((e,a)=>e+a.price*a.quantity,0)}function $e(){try{return JSON.parse(Me(Jt))||[]}catch{return[]}}function Qt(e){Se(Jt,JSON.stringify(e)),xe("wishlist-changed",e)}function Yt(e){return $e().some(a=>a.product_id===e)}function Zt(e){const a=$e(),r=a.findIndex(s=>s.product_id===e.product_id);let t=!1;return r>=0?a.splice(r,1):(a.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,rating:e.rating||4.4,review_count:e.review_count||0,stock:typeof e.stock=="number"?e.stock:0,returnable:e.returnable!==!1,image_url:e.image_url||null}),t=!0),Qt(a),{added:t,wishlist:a}}function Rt(e){const a=$e().filter(r=>r.product_id!==e);return Qt(a),a}function Aa(){return $e().length}const Ta=[{label:"All Products",href:"#/products"},{label:"Electronics",href:"#/products?category=Electronics"},{label:"Fashion",href:"#/products?category=Fashion"},{label:"Footwear",href:"#/products?category=Footwear"},{label:"Home & Kitchen",href:"#/products?category=Home"},{label:"Beauty & Personal Care",href:"#/products?category=Beauty+%26+Personal+Care"},{label:"Sports & Fitness",href:"#/products?category=Sports+%26+Fitness"},{label:"Deals",href:"#/products?sort=discount_desc"},{label:"Best Sellers",href:"#/products?sort=rating_desc"},{label:"Track Order",href:"#/orders"}];function Ra(){const e=document.createElement("div");e.className="header-shell";function a(){const n=W(),c=Je(),i=te(),o=n?`${c?'<a href="#/admin" class="btn btn-outline btn-sm header-admin-btn" title="Admin Dashboard">Admin</a>':""}<a href="#/profile" class="header-account-btn" title="Account (${it(i==null?void 0:i.name)})">
           <span class="account-avatar-sm">${((i==null?void 0:i.name)||"U").charAt(0).toUpperCase()}</span>
           <span class="account-label-text">${it(((i==null?void 0:i.name)||"Account").split(" ")[0])}</span>
         </a>`:'<a href="#/login" class="btn btn-outline btn-sm header-login-btn">Login</a>',p=n?`
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/orders" class="mobile-nav-link">My Orders</a>
        <a href="#/returns" class="mobile-nav-link">Returns &amp; Refunds</a>
        <a href="#/support" class="mobile-nav-link">Customer Support</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        ${c?'<a href="#/admin" class="mobile-nav-link" style="color:var(--color-primary);font-weight:700;">Admin Dashboard</a>':""}
        <a href="#/profile" class="mobile-nav-link">Account (${it((i==null?void 0:i.name)||"Profile")})</a>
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
            <span class="header-logo-full">${mt(150,"dark")}</span>
            <span class="header-logo-compact">${xa(34)}</span>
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

            ${o}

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
            ${Ta.map(u=>`
              <a href="${u.href}" class="subnav-link" data-href="${u.href}">${u.label}</a>
            `).join("")}
          </div>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-nav" id="mobile-nav">
          ${p}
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
    `,r()}function r(){var S,$,y;t(),s();const n=e.querySelector("#header-search-form"),c=e.querySelector("#header-search-input"),i=e.querySelector("#header-search-clear"),d=window.location.hash,o=d.indexOf("?");if(o!==-1&&c){const I=new URLSearchParams(d.slice(o)).get("query")||"";I&&(c.value=I,i&&(i.style.display="flex"))}c==null||c.addEventListener("input",()=>{i&&(i.style.display=c.value?"flex":"none")}),i==null||i.addEventListener("click",()=>{c.value="",i.style.display="none",window.location.hash.startsWith("#/products")?window.location.hash="/products":c.focus()}),n==null||n.addEventListener("submit",R=>{R.preventDefault();const I=c.value.trim();I?window.location.hash=`/products?query=${encodeURIComponent(I)}`:window.location.hash="/products"}),(S=e.querySelector("#header-ai-search-btn"))==null||S.addEventListener("click",()=>{const R=c==null?void 0:c.value.trim();window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:R?{mode:"chat",prefill:R}:{mode:"chat"}}))});const p=e.querySelector("#hamburger-btn"),u=e.querySelector("#mobile-nav");p==null||p.addEventListener("click",()=>{const R=p.getAttribute("aria-expanded")==="true";p.setAttribute("aria-expanded",String(!R)),p.classList.toggle("open"),u==null||u.classList.toggle("open")}),u==null||u.querySelectorAll("a").forEach(R=>{R.addEventListener("click",()=>{p==null||p.setAttribute("aria-expanded","false"),p==null||p.classList.remove("open"),u==null||u.classList.remove("open")})});const L=()=>{window.dispatchEvent(new CustomEvent("open-ai-panel")),p==null||p.setAttribute("aria-expanded","false"),p==null||p.classList.remove("open"),u==null||u.classList.remove("open")};($=e.querySelector("#header-ai-btn"))==null||$.addEventListener("click",L),(y=e.querySelector("#mobile-ai-btn"))==null||y.addEventListener("click",L)}function t(){const n=qa(),c=e.querySelector("#header-cart-badge");c&&(c.textContent=String(n),c.style.display=n>0?"flex":"none");const i=Aa(),d=e.querySelector("#header-wishlist-badge");d&&(d.textContent=String(i),d.style.display=i>0?"flex":"none")}function s(){const n=window.location.hash||"#/",c=n.slice(1).split("?")[0]||"/";e.querySelectorAll(".subnav-link").forEach(i=>{const d=i.getAttribute("data-href")||"";i.classList.toggle("active",n===d)}),e.querySelectorAll(".mb-nav-item").forEach(i=>{const d=i.getAttribute("data-mb");i.classList.toggle("active",c===d||d!=="/"&&c.startsWith(d))})}return a(),Wt(n=>{(n==="cart-changed"||n==="wishlist-changed")&&t(),n==="user-changed"&&a()}),window.addEventListener("hashchange",s),e}function it(e){return e?String(e).replace(/"/g,"&quot;").replace(/</g,"&lt;"):""}function Ia(){const e=document.createElement("footer");return e.className="site-footer",e.innerHTML=`
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${mt(152,"light")}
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
  `,e}const Pa=typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:typeof window<"u"&&window.location.port==="5173"?"/api":"";class nt extends Error{constructor(a,r,t){super(a),this.status=r,this.data=t}}const pt=new Map,Oa=6e4;function Le(){pt.clear()}let ut={endpoint:null,durationMs:0,backendProcessMs:0,fromCache:!1};function Ma(){return{...ut}}const de="/static/images/fallback-product.svg";function Ne(e){return e||de}function se(e){return e?e==="Home"?"Home & Kitchen":e:""}async function A(e,a={}){const t=(a.method||"GET").toUpperCase()==="GET"&&e.startsWith("/products");if(t&&!a.bypassCache){const p=typeof performance<"u"?performance.now():Date.now(),u=pt.get(e);if(u&&Date.now()-u.timestamp<Oa){const L=typeof performance<"u"?performance.now():Date.now(),S=parseFloat((L-p).toFixed(3));return ut={endpoint:e,durationMs:S,backendProcessMs:0,fromCache:!0},u.data}}const s=`${Pa}${e}`,n=te(),c=oe(),i={"Content-Type":"application/json",...a.headers};c&&!i.Authorization&&(i.Authorization=`Bearer ${c}`),W()&&n&&n.customer_id&&!i["X-Customer-ID"]&&(i["X-Customer-ID"]=n.customer_id);const d={...a,headers:i};delete d.bypassCache;const o=typeof performance<"u"?performance.now():Date.now();try{const p=await fetch(s,d),u=await p.json().catch(()=>null),L=typeof performance<"u"?performance.now():Date.now(),S=Math.round((L-o)*100)/100,$=p.headers?p.headers.get("X-Process-Time"):null,y=$?parseFloat($):0;if(ut={endpoint:e,durationMs:S,backendProcessMs:y,fromCache:!1},!p.ok){let R=(u==null?void 0:u.detail)||(u==null?void 0:u.message)||"Request failed";throw Array.isArray(u==null?void 0:u.detail)&&u.detail.length>0&&(R=u.detail.map(I=>I.msg||I.message).join("; ")),new nt(R,p.status,u)}return t&&u&&pt.set(e,{data:u,timestamp:Date.now()}),u}catch(p){throw p instanceof nt?p:new nt("Network error. Please check your connection and try again.",0,null)}}async function Da({name:e,email:a,phone:r,password:t}){return A("/auth/register",{method:"POST",body:JSON.stringify({name:e,email:a,phone:r,password:t})})}async function It({identifier:e,password:a}){return A("/auth/login",{method:"POST",body:JSON.stringify({identifier:e,password:a})})}async function Na(){return A("/auth/logout",{method:"POST"})}async function Ha(){return A("/auth/me")}async function Fa({name:e,phone:a}){return A("/auth/me",{method:"PATCH",body:JSON.stringify({name:e,phone:a})})}async function Pe(){return A("/auth/addresses")}async function ea(e){return A("/auth/addresses",{method:"POST",body:JSON.stringify(e)})}async function Ba(e,a){return A(`/auth/addresses/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function ja(e){return A(`/auth/addresses/${e}`,{method:"DELETE"})}async function ta(){return A("/cart")}async function Ua(e,a=1){return A("/cart/items",{method:"POST",body:JSON.stringify({product_id:e,quantity:a})})}async function Pt(e,a){return A(`/cart/items/${e}`,{method:"PUT",body:JSON.stringify({quantity:a})})}async function Ga(e){return A(`/cart/items/${e}`,{method:"DELETE"})}async function za(){return A("/cart",{method:"DELETE"})}async function ht(e){return A("/cart/sync",{method:"POST",body:JSON.stringify({items:e})})}async function Va(){return A("/products/categories")}async function ke(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.subcategory&&a.set("subcategory",e.subcategory),e.brand&&a.set("brand",e.brand),e.minPrice!==null&&e.minPrice!==void 0&&e.minPrice!==""&&a.set("min_price",String(e.minPrice)),e.maxPrice!==null&&e.maxPrice!==void 0&&e.maxPrice!==""&&a.set("max_price",String(e.maxPrice)),e.minRating&&a.set("min_rating",String(e.minRating)),e.inStock===!0&&a.set("in_stock","true"),e.returnable===!0&&a.set("returnable","true"),e.featured===!0&&a.set("featured","true"),e.sort&&a.set("sort",e.sort),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||16)),A(`/products/catalog?${a.toString()}`)}async function Ja(e="",a=null,r=null){const t=new URLSearchParams;return e&&t.set("query",e),a&&t.set("max_price",a),r&&t.set("category",r),A(`/products/search?${t.toString()}`)}async function Wa(e){return A(`/products/${e}`)}async function Ka(e,a=4){return A(`/products/${e}/related?limit=${a}`)}async function Xa(e){return Le(),A("/orders/checkout",{method:"POST",body:JSON.stringify(e)})}async function We(e=null){const a=e?`?customer_id=${e}`:"";return A(`/orders${a}`)}async function He(e){return A(`/orders/${e}`)}async function aa(e){return Le(),A(`/orders/${e}/cancel`,{method:"POST"})}async function Qa(e){return A(`/customers/${e}/orders`)}async function sa(e){return A(`/orders/${e}/return-eligibility`)}async function ra(e,a){return A("/returns",{method:"POST",body:JSON.stringify({order_id:e,reason:a})})}async function ia(e){return A(`/orders/${e}/refund`)}async function na({customerId:e,description:a,subject:r,category:t,priority:s,orderId:n}){return A("/support/tickets",{method:"POST",body:JSON.stringify({customer_id:e,description:a,subject:r||void 0,category:t||void 0,priority:s||"Medium",order_id:n||void 0})})}async function oa(e){return A(`/support/tickets/${e}`)}async function ca(e,a){return A(`/support/tickets/${e}/escalate`,{method:"POST",body:JSON.stringify({reason:a||void 0})})}async function ce(e=10){return A(`/admin/dashboard?low_stock_threshold=${e}`)}async function Ya(){return A("/admin/categories")}async function Za(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.lowStockOnly&&a.set("low_stock_only","true"),e.includeInactive!==void 0&&a.set("include_inactive",String(e.includeInactive)),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||20)),A(`/admin/products?${a.toString()}`)}async function es(e){return Le(),A("/admin/products",{method:"POST",body:JSON.stringify(e)})}async function Ot(e,a){return Le(),A(`/admin/products/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function Mt(e,a){return Le(),A(`/admin/products/${e}/stock`,{method:"PATCH",body:JSON.stringify({stock:Number(a)})})}async function ts(e,a=!1){return Le(),A(`/admin/products/${e}?hard_delete=${a}`,{method:"DELETE"})}async function as(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.status&&e.status!=="ALL"&&a.set("status",e.status),e.dateFrom&&a.set("date_from",e.dateFrom),e.dateTo&&a.set("date_to",e.dateTo),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||15)),A(`/admin/orders?${a.toString()}`)}async function ss(e,a){return A(`/admin/orders/${e}/status`,{method:"PATCH",body:JSON.stringify(a)})}async function rs(e=""){const a=e?`?query=${encodeURIComponent(e)}`:"";return A(`/admin/customers${a}`)}async function is(e){return A(`/admin/customers/${e}/orders`)}async function ns(e,a){return A(`/admin/customers/${e}/status`,{method:"PATCH",body:JSON.stringify({is_active:!!a})})}function la(){const e="shopsathi_ai_session_id";try{if(typeof localStorage<"u"){let a=localStorage.getItem(e);return a||(a=`anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,localStorage.setItem(e,a)),a}}catch{}return"anon-session"}function fe(){return{"X-AI-Session":la()}}async function os(){return A("/ai/status",{headers:fe()})}async function cs({message:e,conversationId:a=null,useGemini:r=!0}){return A("/ai/chat",{method:"POST",headers:fe(),body:JSON.stringify({message:e,conversation_id:a||void 0,session_id:la(),use_gemini:r})})}async function ls(e={}){return A("/ai/recommendations",{method:"POST",headers:fe(),body:JSON.stringify(e)})}async function ds({productIds:e,preference:a=null,language:r="en"}){return A("/ai/compare",{method:"POST",headers:fe(),body:JSON.stringify({product_ids:e,preference:a||void 0,language:r})})}async function ps(e,a=4){return A(`/ai/frequently-bought-together/${e}?limit=${a}`)}async function us(){return A("/ai/conversations",{headers:fe()})}async function ms(e){return A(`/ai/conversations/${e}`,{headers:fe()})}async function vs(e){return A(`/ai/conversations/${e}`,{method:"DELETE",headers:fe()})}async function gs(e){return A(`/products/${e}/view`,{method:"POST"})}async function hs(e=!0){return A(`/admin/ai/insights?use_gemini=${e}`)}let be=null;function ys(){return be||(be=document.createElement("div"),be.className="toast-container",be.setAttribute("role","alert"),be.setAttribute("aria-live","polite"),document.body.appendChild(be)),be}function C(e,a="info",r=4e3){const t=ys(),s=document.createElement("div");s.className=`toast toast-${a}`;const n={success:"✓",error:"✕",warning:"⚠",info:"ℹ"};s.innerHTML=`
    <span style="font-size: 1.1rem; flex-shrink: 0;">${n[a]||n.info}</span>
    <span style="flex: 1;">${e}</span>
    <button class="btn-ghost" style="padding: 2px 6px; font-size: 1.1rem; opacity: 0.6;" aria-label="Close">&times;</button>
  `,s.querySelector("button").addEventListener("click",()=>Dt(s)),t.appendChild(s);const c=setTimeout(()=>Dt(s),r);s._timer=c}function Dt(e){clearTimeout(e._timer),e.classList.add("toast-exit"),e.addEventListener("animationend",()=>e.remove())}function da(e,a){return!a||a<=e?0:Math.round((a-e)/a*100)}function Ke(e,a={}){const{badgeLabel:r=null}=a,t=e.stock>0,s=t&&e.stock<=10,n=da(e.price,e.mrp),c=Yt(e.product_id),i=Ne(e.image_url),d=e.rating?Number(e.rating).toFixed(1):"4.4",o=e.review_count||0,p=JSON.stringify(e).replace(/'/g,"&#39;");return`
    <article class="product-card card card-hover" data-id="${e.product_id}">
      <div class="product-image-wrap">
        <a href="#/products/${e.product_id}" class="product-image-link" aria-label="${qe(e.name)}">
          <img
            src="${i}"
            alt="${qe(e.name)}"
            class="product-img"
            onerror="this.onerror=null;this.src='${de}';"
          />
        </a>
        ${n>0?`<span class="product-discount-badge">${n}% OFF</span>`:""}
        ${r?`<span class="product-promo-tag">${qe(r)}</span>`:""}
        <button
          type="button"
          class="wishlist-heart-btn ${c?"active":""}"
          data-wishlist-id="${e.product_id}"
          data-product='${p}'
          aria-label="${c?"Remove from wishlist":"Add to wishlist"}"
          title="${c?"Saved in Wishlist":"Save to Wishlist"}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${c?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="product-info">
        <div class="product-brand-row">
          <span class="product-brand">${qe(e.brand||se(e.category))}</span>
          <span class="product-rating-pill" title="Demo catalog rating">
            <span class="star-icon">★</span> ${d}
            ${o?`<span class="review-count">(${o})</span>`:""}
          </span>
        </div>

        <h3 class="product-name">
          <a href="#/products/${e.product_id}">${qe(e.name)}</a>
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
            data-product='${p}'
          >
            ${t?"Add to Cart":"Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  `}async function Xe(e,a=1){const r=vt(e.product_id);if(typeof e.stock=="number"&&r+a>e.stock){const t=Math.max(0,e.stock-r);return C(t>0?`Only ${t} more unit(s) can be added (stock: ${e.stock})`:`Maximum available stock (${e.stock}) already in cart`,"warning"),!1}if(oe())try{const t=await Ua(e.product_id,a);return me(t),!0}catch(t){return C(t.message||"Unable to add item to cart","error"),!1}return Kt(e,a),!0}function Qe(e){e&&(e.querySelectorAll(".add-to-cart-btn").forEach(a=>{a.addEventListener("click",async r=>{r.preventDefault(),r.stopPropagation();const t=JSON.parse(a.dataset.product);a.disabled=!0;const s=await Xe(t,1);a.disabled=t.stock<=0,s&&C(`${t.name} added to cart`,"success")})}),e.querySelectorAll(".wishlist-heart-btn").forEach(a=>{a.addEventListener("click",r=>{r.preventDefault(),r.stopPropagation();const t=JSON.parse(a.dataset.product),{added:s}=Zt(t);a.classList.toggle("active",s);const n=a.querySelector("svg");n&&n.setAttribute("fill",s?"currentColor":"none"),C(s?`Saved ${t.name} to wishlist`:"Removed from wishlist","info")})}))}function qe(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"):""}const bs=/\bORD\s*(\d{4})\b/i,fs=/\bTKT\s*([A-Z0-9]{4,8})\b/i,ks=/^(hi|hello|hey|namaste|namaskar|pranam|hola|greetings)\b/i,ws=/^(नमस्ते|नमस्कार|सुप्रभात|प्रणाम)/u,Ss=/\b(thank\s*you|thanks|dhanyawad|dhanyavaad|shukriya|shukran)\b/i,$s=/(धन्यवाद|शुक्रिया)/u,xs=/\b(bye|goodbye|tata|see\s*you|alvida)\b/i,Ls=/(अलविदा|बाय)/u,Cs=/\b(help|madad|kya\s*kar\s*sakte|what\s*can\s*you\s*do|capabilities|who\s*are\s*you|kaun\s*ho)\b/i,_s=/\bnoise\s*[- ]?cancell?ing\b/i,Es=/\b(cancel|cancellation|cancelled|canceling|radd|band\s*karo|rokna)\b/i,qs=/(रद्द|कैंसिल|रोकना)/u,As=/\b(return|wapas|exchange|lautana|badalna)\b/i,Ts=/(वापस|लौटाना|रिटर्न|बदलना)/u,Rs=/\b(refund|paise|money\s*back|amount\s*back|paisa)\b/i,Is=/(रिफंड|पैसे|वापसी)/u,Ps=/\b(track|where|kaha|kahan|kidhar|status|delivery|kab\s*aayega|kab\s*deliver|kab\s*pahuchega)\b/i,Os=/(कहाँ|कहा|ट्रैक|स्थिति|पहुंचेगा|कब\s*आएगा|आर्डर)/u,Ms=/\b(human|agent|dispute|complain|complaint|shikayat|fraud|deduct|insan|madad|adhikari|baat\s*karni|customer\s*care|escalat)\b/i,Ds=/(शिकायत|मदद)/u,Ns=/\b(policy|rule|rules|shartein|terms|return\s*policy|refund\s*policy|cancellation\s*policy)\b/i,Hs=/(?:under|below|less\s*than|within|₹|rs\.?)\s*(\d+)/i,Fs=/(\d+)\s*(?:rs|rupees|tak|se\s*kam)/i,Bs=/\b(shoe|shoes|sneaker|footwear|running|headphone|headphones|earphone|earphones|shirt|shirts|cloth|clothes|fashion|watch|smartwatch|bottle|bottles|pillow|pillows|kettle|fryer|trimmer|serum|sunscreen|skincare|beauty|yoga|dumbbell|dumbbells|cricket|badminton|sports|fitness|keyboard|mouse|speaker|backpack|sunglasses|kurta|hoodie|jeans|product|products|item|items|find|search|under|below|budget|sasta|dikh|dikhao|batao|chahiye|joote|joota|kapde|kapda|botal|takiya|phone|phones|mobile|mobiles|best|available|popular)\b/i,js=/(जूते|कपड़े|कपड़े|बोतल|तकिया)/u,Us=/(?:show|me|find|search|please|give|under|below|less than|within|rs\.?|₹|\d+|tak|se kam|kuch|achha|achhe|ache|batao|dikhao|chahiye|product|saman|best|available|top|popular)/gi;function Gs(e){return e?e.replace(/\bORD\s*(\d)(\d)(\d)(\d)\b/gi,"O R D $1 $2 $3 $4").replace(/\bORD\s*(\d{4})\b/gi,(a,r)=>`O R D ${r.split("").join(" ")}`).replace(/\bTKT\s*([A-Z0-9]+)\b/gi,(a,r)=>`T K T ${r.split("").join(" ")}`).replace(/\bRET\s*(\d+)\b/gi,(a,r)=>`R E T ${r.split("").join(" ")}`).replace(/\bREF\s*(\d+)\b/gi,(a,r)=>`R E F ${r.split("").join(" ")}`).replace(/₹\s*([0-9,]+)/g,"$1 rupees").replace(/rs\.?\s*([0-9,]+)/gi,"$1 rupees").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_#•`~>]/g,"").replace(/\s+/g," ").trim():""}async function Nt(e){const a=typeof performance<"u"?performance.now():Date.now();if(!e||typeof e!="string"||!e.trim())return{text:"Kripya apna sawaal ya Order ID likhein (jaise: *'Where is my order ORD1001?'* ya *'Running shoes under 2000'*).",diagnostics:{intentDetectionMs:.1,apiLatencyMs:0,backendProcessMs:0,fromCache:!1,totalResponseMs:.2}};const r=e.trim(),t=r.toLowerCase(),s=r.match(bs),n=s?`ORD${s[1]}`:null,c=r.match(fs),i=c?`TKT${c[1].toUpperCase()}`:null,d=ks.test(t)||ws.test(t)||Cs.test(t),o=Ps.test(t)||Os.test(t),p=As.test(t)||Ts.test(t),u=Rs.test(t)||Is.test(t),S=!_s.test(t)&&(Es.test(t)||qs.test(t)),$=Ms.test(t)||Ds.test(t),y=Ss.test(t)||$s.test(t),R=xs.test(t)||Ls.test(t),I=Ns.test(t),l=Bs.test(t)||js.test(t),f=(typeof performance<"u"?performance.now():Date.now())-a,v=f<.001?.001:parseFloat(f.toFixed(3));function g(h,M=[]){const E=(typeof performance<"u"?performance.now():Date.now())-a,q=E<.001?.001:parseFloat(E.toFixed(3)),m=Ma();return{text:h,actions:M,diagnostics:{intentDetectionMs:v,apiLatencyMs:m.durationMs||0,backendProcessMs:m.backendProcessMs||0,fromCache:m.fromCache||!1,totalResponseMs:q}}}if(y&&!n&&!i&&!p&&!S&&!u)return g("Aapka swagat hai! (You're welcome!) 🙏 ShopSathi aapki sewa me hamesha hazir hai. Kya aapko kisi aur cheez me madad chahiye?",[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Shop Products",url:"#/products"}]);if(R&&!n&&!i)return g("Alvida! ShopSathi use karne ke liye dhanyawad. Have a wonderful day ahead! 🙏",[{label:"🛍️ Return to Store",url:"#/"}]);if(I&&!n&&!i)return g(`📜 **ShopSathi Store Policies**:

• **Return Window**: 7 days from the delivery date for eligible categories.
• **Condition**: Product must be unused with original packaging and tags intact.
• **Non-Returnable Items**: Water bottles, pillows, and personal hygiene items.
• **Refund Timeline**: 3-5 working days directly to source payment account upon QC verification.
• **Cancellation**: Orders in *Processing* or *Confirmed* state can be cancelled instantly with full refund.`,[{label:"↩️ Returns Page",url:"#/returns"},{label:"📦 View Orders",url:"#/orders"}]);if(d&&!n&&!i&&!p&&!S&&!u){const h=te(),M=W()&&h&&h.name?` **${h.name}**`:"";return g(`Namaste${M}! Main ShopSathi AI Assistant hoon. 🙏

Main aapki in sabhi cheezon me madad kar sakta hoon:
• **Order Track**: *'Where is my order ORD1001?'* ya *'ORD1001 kaha hai?'*
• **Return & Exchange**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Order Cancellation**: *'Cancel order ORD1005'*
• **Product Search**: *'Running shoes under 2000'* ya *'Noise cancelling headphones'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Escalation**: *'Payment issue, talk to human agent'*`,[{label:"📦 Track ORD1001",url:"#/orders/ORD1001"},{label:"👟 Shoes under ₹2000",url:"#/products?category=Footwear"},{label:"🎫 Support Center",url:"#/support"}])}const w=n||i||o||p||u||S||t.includes("ticket");if(!W()&&w&&!l)return g(`🔒 **Login Required**

Apne orders, returns, refunds ya support tickets access karne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/orders"}]);if(i&&(o||t.includes("ticket")||t.includes("check")||t.includes("status")||t.includes("kya hai")||t.includes("detail")))try{const h=await oa(i);return g(`🎫 **Support Ticket Details (${h.ticket_id})**

- **Category**: ${h.category||h.subject}
- **Priority**: ${h.priority}
- **Status**: **${h.status}**
- **Assigned To**: ${h.assigned_to||"AI Support"}
${h.order_id?`- **Linked Order**: ${h.order_id}
`:""}- **Description**: ${h.description}
${h.reason_for_escalation?`- **Escalation Reason**: ${h.reason_for_escalation}
`:""}
${h.message||""}`,[{label:"View in Support Center",url:"#/support"}])}catch(h){return h.status===401?g(`🔒 **Login Required**

Please log in to view ticket details.`,[{label:"Login to continue",url:"#/login?redirect=/support"}]):h.status===403?g(`🔒 **Ticket Access Restricted**

Aap sirf apne account ke create kiye hue support tickets dekh sakte hain.`):g(`Ticket **${i}** nahi mila. Kripya apna Ticket ID check karein ya [Support Center](#/support) me naya ticket banayein.`)}if(n&&o&&!p&&!u&&!S)try{const h=await He(n);return g(`Aapka order **${h.order_id}** (${h.product_name}) filhaal **${h.status}** hai.

📅 Expected Delivery: **${h.expected_delivery||"Soon"}**
💰 Amount: ₹${h.amount.toLocaleString("en-IN")}
📍 Shipping Partner: ${h.courier_name||"BlueDart Express"}`,[{label:`View Timeline for ${h.order_id}`,url:`#/orders/${h.order_id}`}])}catch(h){return h.status===401?g(`🔒 **Login Required**

Please log in to access your order information.`,[{label:"Login to continue",url:"#/login"}]):h.status===403?g(`🔒 **Order Access Restricted**

You can only view orders associated with your account.`):g(`Order **${n}** nahi mila. Kripya apna Order ID check karein.`)}if(n&&p)try{const h=await sa(n);if(h.eligible){const M=r.replace(new RegExp(`.*${n}`,"i"),"").replace(/(?:return|wapas|exchange|karna|hai|please|karo|chahiye|de do|reason|size)/gi,"").trim()||"Size issue / Not as expected",H=await ra(n,M);return g(`✅ Order **${n}** return ke liye eligible hai!

Maine aapka Return Request submit kar diya hai:
🆔 **Return ID: ${H.return_id}**
📝 **Reason**: ${M}
🚚 Pickup agle 24-48 ghanto me schedule ho jayega.`,[{label:"Check Returns & Refunds",url:`#/returns?order=${n}`}])}else return g(`⚠️ Order **${n}** return ke liye eligible nahi hai.

**Reason**: ${h.reason}`,[{label:"View Return Policy",url:"#/returns"}])}catch(h){return h.status===401?g(`🔒 **Login Required**

Please log in to request returns.`,[{label:"Login to continue",url:"#/login"}]):h.status===403?g(`🔒 **Order Access Restricted**

You can only return orders associated with your account.`):g(`Return check failed: ${h.message}`)}if(n&&u)try{const h=await ia(n);return g(`💰 **Refund Status for ${n}**

- Refund ID: **${h.refund_id}**
- Amount: **₹${h.amount.toLocaleString("en-IN")}**
- Status: **${h.refund_status}**
- Expected Date: **${h.expected_date||"N/A"}**

${h.message}`,[{label:"View Refund Details",url:`#/returns?order=${n}&action=refund`}])}catch(h){return h.status===401?g(`🔒 **Login Required**

Please log in to check refund status.`,[{label:"Login to continue",url:"#/login"}]):h.status===403?g(`🔒 **Order Access Restricted**

You can only check refunds for orders associated with your account.`):g(`Order **${n}** ke liye refund details: ${h.message}`)}if(n&&S)try{const h=await aa(n);return g(`❌ ${h.message}

Agar payment ho chuka tha toh 3-5 working days me aapke source account me refund aa jayega.`,[{label:"View Order Status",url:`#/orders/${n}`}])}catch(h){return h.status===401?g(`🔒 **Login Required**

Please log in to cancel orders.`,[{label:"Login to continue",url:"#/login"}]):h.status===403?g(`🔒 **Order Access Restricted**

You can only cancel orders associated with your account.`):g(`Order **${n}** cancel nahi ho saka: ${h.message}`)}if(!n&&!i){if(o&&(t.includes("order")||t.includes("parcel")||t.includes("package")||t.includes("saman")||t.includes("shipment")))return g("Aapko kaunsa order track karna hai? Kripya apna **Order ID** batayein (jaise **ORD1001**), ya [My Orders](#/orders) page par apna order select karein.",[{label:"📦 Open My Orders",url:"#/orders"}]);if(p)return g("Aapko kaunsa product return karna hai? Kripya apna **Order ID** batayein (jaise **ORD1003**), ya [Returns & Refunds](#/returns) page par return initiate karein.",[{label:"↩️ Open Returns Page",url:"#/returns"}]);if(S)return g("Aap kaunsa order cancel karna chahte hain? Kripya apna **Order ID** batayein (jaise **ORD1005**). Dhyan rahe sirf **Processing** aur **Confirmed** orders hi cancel ho sakte hain.",[{label:"📦 View Orders to Cancel",url:"#/orders"}]);if(u)return g("Refund status check karne ke liye kripya apna **Order ID** batayein (jaise **ORD1004**), ya [Returns & Refunds](#/returns) page par refund status check karein.",[{label:"💰 Check Refunds",url:"#/returns?action=refund"}]);if(t.includes("ticket status")||t.includes("check ticket")||t.includes("ticket check")||t.includes("mera ticket"))return g("Kripya apna **Ticket ID** batayein (jaise **TKT9001**), ya [Support Center](#/support) page par apne active tickets dekhein.",[{label:"🎫 Open Support Center",url:"#/support"}])}if((l||t.includes("batao")||t.includes("chahiye")||t.includes("dikhao")||t.includes("sasta")||t.includes("price")||t.includes("cost")||t.includes("range")||t.includes("best")||t.includes("popular"))&&!p&&!S&&!u&&!i){const h=r.match(Hs)||r.match(Fs),M=h?parseFloat(h[1]):null;let H=null;t.includes("shoe")||t.includes("footwear")||t.includes("sneaker")||t.includes("running")||t.includes("joote")||t.includes("joota")||t.includes("जूते")?H="Footwear":t.includes("headphone")||t.includes("earphone")||t.includes("audio")||t.includes("watch")||t.includes("smartwatch")||t.includes("electronics")||t.includes("gadget")||t.includes("ghadi")||t.includes("घड़ी")||t.includes("phone")||t.includes("mobile")?H="Electronics":t.includes("shirt")||t.includes("cloth")||t.includes("clothes")||t.includes("fashion")||t.includes("apparel")||t.includes("casual")||t.includes("kapde")||t.includes("tshirt")||t.includes("kurta")||t.includes("कपड़े")||t.includes("कपड़े")?H="Fashion":t.includes("bottle")||t.includes("pillow")||t.includes("foam")||t.includes("botal")||t.includes("takiya")||t.includes("home")||t.includes("बोतल")||t.includes("तकिया")||t.includes("kettle")||t.includes("fryer")||t.includes("lamp")||t.includes("kitchen")?H="Home":t.includes("serum")||t.includes("sunscreen")||t.includes("face wash")||t.includes("trimmer")||t.includes("dryer")||t.includes("skincare")||t.includes("beauty")||t.includes("perfume")||t.includes("moisturizer")?H="Beauty & Personal Care":(t.includes("yoga")||t.includes("dumbbell")||t.includes("cricket")||t.includes("badminton")||t.includes("gym")||t.includes("fitness")||t.includes("sports")||t.includes("football")||t.includes("skipping"))&&(H="Sports & Fitness");const E=r.replace(Us,"").trim();try{const q=await Ja(E,M,H);if(q&&q.length>0){const m=q.slice(0,3).map(P=>`• **${P.name}** — ₹${P.price.toLocaleString("en-IN")} (*${P.category}*)`).join(`
`);return g(`Here is what I found for you in our catalog:

${m}`,[...q.slice(0,2).map(P=>({label:`View ${P.name.slice(0,20)}...`,url:`#/products/${P.product_id}`})),{label:"🛍️ All Products",url:"#/products"}])}else return g("Aapke search ke anusaar koi product nahi mila. Aap hamare catalog me **Shoes**, **Headphones**, **Smartwatches**, **Shirts**, ya **Memory Foam Pillows** search kar sakte hain.",[{label:"🛍️ Browse All Products",url:"#/products"}])}catch{}}if($){const h=te();if(!W()||!h||!h.customer_id)return g(`🔒 **Login Required**

Support ticket create karne ya human agent se judne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/support"}]);try{const M=await na({customerId:h.customer_id,description:r,category:t.includes("payment")?"Payment Issue":t.includes("ship")||t.includes("delay")?"Shipping Delay":"General Support",priority:"High",orderId:n||void 0});return t.includes("human")||t.includes("agent")||t.includes("escalate")||t.includes("baat karni")||t.includes("insan")||t.includes("adhikari")?(await ca(M.ticket_id,"Customer explicitly requested Tier 2 Human Support assistance."),g(`I understand your concern. I have created **Support Ticket ${M.ticket_id}** and escalated it directly to our **Tier 2 Human Support Manager**.

A human representative will review your issue and reach out shortly.`,[{label:`Check Ticket ${M.ticket_id}`,url:"#/support"}])):g(`I have created Support Ticket **${M.ticket_id}** for you with High priority.

Status: **${M.status}** (Assigned to: ${M.assigned_to})`,[{label:"View in Support Center",url:"#/support"}])}catch(M){return g(`Ticket note: ${M.message}`)}}return g(`Main aapka sawaal samajh nahi paaya. Main ShopSathi AI Assistant hoon, aur main in cheezon me madad kar sakta hoon:

• **Order Track**: *'Where is my order ORD1001?'*
• **Return Item**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Cancel Order**: *'Cancel order ORD1005'*
• **Search Products**: *'Show running shoes under 2000'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Agent**: *'Talk to human support'*`,[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Explore Catalog",url:"#/products"},{label:"🎫 Support Center",url:"#/support"}])}function zs(){var xt,Lt,Ct,_t,Et;const e=document.createElement("div");e.className="ai-launcher-wrapper",e.innerHTML=`
    <!-- Floating Button -->
    <button class="ai-fab" id="ai-fab" aria-label="Ask ShopSathi AI">
      <span class="ai-fab-icon">${zt(24)}</span>
      <span class="ai-fab-label">Ask ShopSathi</span>
    </button>

    <!-- Quick menu -->
    <div class="ai-menu" id="ai-menu">
      <div class="ai-menu-header">
        <div class="flex items-center gap-3">
          ${ye(28)}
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
          ${ye(28)}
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
          <button type="button" class="btn-icon" id="ai-panel-voice" aria-label="Switch to voice" title="Switch to Real-Time Voice" style="color:var(--color-accent);">${Ve(18)}</button>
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
          ${ye(28)}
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
          <div class="ai-voice-icon" id="voice-icon">${Ve(44)}</div>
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
            ${Ve(20)} Start Conversation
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
  `;let a=!1,r=!1,t=!1,s=!1,n=!1,c=!1,i=!1,d="en-IN",o=null,p=typeof window<"u"?window.speechSynthesis:null;const u=e.querySelector("#ai-fab"),L=e.querySelector("#ai-menu"),S=e.querySelector("#ai-panel"),$=e.querySelector("#ai-voice-panel");function y(){a=r=t=!1,L.classList.remove("open"),S.classList.remove("open"),$.classList.remove("open"),u.classList.remove("active"),s&&Ee(!0)}function R(){y(),a=!0,L.classList.add("open"),u.classList.add("active")}function I(){var k;y(),r=!0,S.classList.add("open"),u.classList.add("active"),(k=e.querySelector("#ai-chat-input"))==null||k.focus()}function l(){y(),t=!0,$.classList.add("open"),u.classList.add("active")}u.addEventListener("click",()=>{a||r||t?y():R()}),e.querySelector("#ai-menu-close").addEventListener("click",y),e.querySelector("#ai-panel-close").addEventListener("click",y),e.querySelector("#ai-voice-close").addEventListener("click",y),e.querySelector("#ai-open-chat").addEventListener("click",I),e.querySelector("#ai-open-voice").addEventListener("click",l),e.querySelector("#ai-panel-voice").addEventListener("click",l),e.querySelectorAll(".ai-menu-options + .ai-quick-actions .ai-chip").forEach(k=>{k.addEventListener("click",()=>{const b=k.dataset.action;y();const O={track:"#/orders",cancel:"#/orders",return:"#/returns",refund:"#/returns",search:"#/products",ticket:"#/support"};O[b]&&(window.location.hash=O[b])})});const x=e.querySelector("#ai-chat-input"),f=e.querySelector("#ai-chat-body"),v=e.querySelector("#ai-send-btn"),g=e.querySelector("#ai-history-drawer"),w=e.querySelector("#ai-compare-bar"),N=e.querySelector("#ai-compare-bar-text"),h=e.querySelector("#ai-engine-badge");let M=null,H=null,E=[];function q(){const k=te(),b=W()&&(k!=null&&k.name)?`, <strong>${j(k.name.split(" ")[0])}</strong>`:"";f.innerHTML=`
      <div class="ai-message ai-message-bot" id="ai-welcome-bubble">
        <div class="ai-avatar">${ye(24)}</div>
        <div class="ai-bubble">
          <p>Namaste${b}! I'm <strong>ShopSathi AI</strong>, your smart shopping &amp; order assistant.</p>
          <p style="margin-top:6px;font-size:0.82rem;color:var(--color-text-secondary);">Ask in English, Hindi, or Hinglish for:</p>
          <ul style="margin-top:6px;padding-left:16px;font-size:0.82rem;line-height:1.55;">
            <li>Smart discovery: <em>"Running shoes under ₹3,000"</em> or <em>"Gift for brother"</em></li>
            <li>Comparisons: <em>"Compare PRD101 vs PRD113"</em></li>
            <li>Orders &amp; returns: <em>"Mera order ORD1001 kaha hai?"</em></li>
          </ul>
        </div>
      </div>`}q(),os().then(k=>{h&&k&&(h.textContent=k.gemini_configured?`● Gemini (${k.model})`:"● Smart Grounded AI")}).catch(()=>{}),Wt(k=>{k==="user-changed"&&(M=null,E=[],m(),q(),g&&(g.style.display="none"))});function m(){if(!(!w||!N)){if(E.length===0){w.style.display="none";return}w.style.display="flex",N.textContent=E.length===1?`Selected ${E[0]} — pick 1 more to compare`:`Ready to compare: ${E.join(" vs ")}`}}function P(k){return!Array.isArray(k)||k.length===0?"":`
      <div class="ai-rec-grid">
        ${k.map(b=>{const O=JSON.stringify(b).replace(/'/g,"&#39;"),_=(b.stock||0)>0;return`
            <div class="ai-rec-card" data-pid="${j(b.product_id)}">
              <a href="#/products/${j(b.product_id)}" class="ai-rec-img-link">
                <img src="${Ne(b.image_url)}" alt="${j(b.name)}" onerror="this.onerror=null;this.src='${de}';" />
              </a>
              <div class="ai-rec-meta">
                <a href="#/products/${j(b.product_id)}" class="ai-rec-title">${j(b.name)}</a>
                <div class="ai-rec-sub">
                  <strong>₹${Number(b.price).toLocaleString("en-IN")}</strong>
                  ${b.mrp>b.price?`<span class="ai-rec-mrp">₹${Number(b.mrp).toLocaleString("en-IN")}</span>`:""}
                  <span class="ai-rec-rating">★ ${Number(b.rating||4.4).toFixed(1)}</span>
                </div>
                ${b.reason?`<div class="ai-rec-reason">${j(b.reason)}</div>`:""}
                <div class="ai-rec-actions">
                  <button type="button" class="btn btn-primary btn-sm ai-rec-add-btn" data-product='${O}' ${_?"":"disabled"}>
                    ${_?"+ Cart":"Out"}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm ai-rec-compare-btn" data-pid="${j(b.product_id)}">
                    Compare
                  </button>
                </div>
              </div>
            </div>`}).join("")}
      </div>`}function D(k){if(!k||!Array.isArray(k.products)||k.products.length<2)return"";const b=k.products,O=(k.spec_keys||[]).slice(0,4);return`
      <div class="ai-compare-card">
        <div class="ai-compare-header">Product Comparison</div>
        <div class="ai-compare-table-wrap">
          <table class="ai-compare-table">
            <thead>
              <tr>
                <th>Spec</th>
                ${b.map(_=>`<th><a href="#/products/${j(_.product_id)}">${j(_.name.slice(0,22))}</a></th>`).join("")}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Price</td>
                ${b.map(_=>`<td><strong>₹${Number(_.price).toLocaleString("en-IN")}</strong>${_.discount_percent>0?` <span class="text-success">(${_.discount_percent}% off)</span>`:""}</td>`).join("")}
              </tr>
              <tr>
                <td>Rating</td>
                ${b.map(_=>`<td>${_.rating!=null?`★ ${_.rating}`:"N/A"}</td>`).join("")}
              </tr>
              <tr>
                <td>Stock</td>
                ${b.map(_=>`<td>${_.in_stock?`${_.stock} left`:"Out of stock"}</td>`).join("")}
              </tr>
              <tr>
                <td>Brand</td>
                ${b.map(_=>`<td>${j(_.brand||"Not specified")}</td>`).join("")}
              </tr>
              ${O.map(_=>`
                <tr>
                  <td>${j(_)}</td>
                  ${b.map(F=>{var B;return`<td>${j(((B=F.specifications)==null?void 0:B[_])||"Not specified")}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`}function U(k){k.querySelectorAll(".ai-rec-add-btn").forEach(b=>{b.addEventListener("click",async()=>{const O=JSON.parse(b.dataset.product);b.disabled=!0;const _=await Xe(O,1);b.disabled=(O.stock||0)<=0,_&&C(`${O.name} added to cart`,"success")})}),k.querySelectorAll(".ai-rec-compare-btn").forEach(b=>{b.addEventListener("click",()=>{const O=b.dataset.pid;E.includes(O)?E=E.filter(_=>_!==O):(E.length>=2&&E.shift(),E.push(O)),m()})})}function ve({text:k,products:b=[],comparison:O=null,actions:_=[],usedGemini:F=!1,fallbackReason:B=null}){const ne=document.createElement("div");ne.className="ai-message ai-message-bot";const je=Vs(k),ya=P(b),ba=D(O),fa=_&&_.length>0?`<div class="ai-bubble-actions" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
          ${_.map(qt=>`<a href="${j(qt.url)}" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:4px 8px;">${j(qt.label)}</a>`).join("")}
        </div>`:"",ka=F?'<div class="ai-source-note">Powered by Gemini (Catalog Grounded)</div>':B&&B!=="missing_api_key"?`<div class="ai-source-note">Grounded Catalog Fallback (${j(B)})</div>`:"";ne.innerHTML=`
      <div class="ai-avatar">${ye(24)}</div>
      <div class="ai-bubble">
        ${je}
        ${ya}
        ${ba}
        ${fa}
        ${ka}
      </div>`,f.appendChild(ne),U(ne),f.scrollTop=f.scrollHeight}async function ge(k){var F;if(!k||!k.trim())return;const b=k.trim();H=null;const O=document.createElement("div");O.className="ai-message ai-message-user",O.innerHTML=`<div class="ai-bubble">${j(b)}</div>`,f.appendChild(O),x.value="",f.scrollTop=f.scrollHeight;const _=document.createElement("div");_.className="ai-message ai-message-bot",_.innerHTML=`<div class="ai-avatar">${ye(24)}</div><div class="ai-bubble ai-typing"><span></span><span></span><span></span></div>`,f.appendChild(_),f.scrollTop=f.scrollHeight;try{const B=await cs({message:b,conversationId:M});_.remove(),B.conversation_id&&(M=B.conversation_id),ve({text:B.reply,products:B.products,comparison:B.comparison,actions:B.actions,usedGemini:B.used_gemini,fallbackReason:B.fallback_reason})}catch(B){if(B.status!==429&&B.status!==403)try{const je=await Nt(b);_.remove(),ve({text:je.text,actions:je.actions,usedGemini:!1,fallbackReason:"offline_fallback"});return}catch{}_.remove(),H=b;const ne=document.createElement("div");ne.className="ai-message ai-message-bot",ne.innerHTML=`
        <div class="ai-avatar">${ye(24)}</div>
        <div class="ai-bubble" style="border-left:3px solid var(--color-error);">
          <p>${j(B.message||"Sorry, I encountered an issue processing that.")}</p>
          <div class="ai-retry-row" style="margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm ai-retry-btn">↻ Retry</button>
          </div>
        </div>`,(F=ne.querySelector(".ai-retry-btn"))==null||F.addEventListener("click",()=>{ne.remove(),H&&ge(H)}),f.appendChild(ne),f.scrollTop=f.scrollHeight}}(xt=e.querySelector("#ai-run-compare-btn"))==null||xt.addEventListener("click",async()=>{if(E.length<2){C("Select 2 products to compare","info");return}const k=[...E];E=[],m(),await ge(`Compare ${k.join(" vs ")}`)}),(Lt=e.querySelector("#ai-clear-compare-btn"))==null||Lt.addEventListener("click",()=>{E=[],m()}),(Ct=e.querySelector("#ai-new-chat-btn"))==null||Ct.addEventListener("click",()=>{M=null,E=[],m(),q(),g&&(g.style.display="none"),C("Started new conversation","info")}),(_t=e.querySelector("#ai-clear-chat-btn"))==null||_t.addEventListener("click",async()=>{const k=M;if(M=null,E=[],m(),q(),k)try{await vs(k)}catch{}g&&(g.style.display="none"),C("Conversation cleared","info")}),(Et=e.querySelector("#ai-history-btn"))==null||Et.addEventListener("click",async()=>{if(g){if(g.style.display!=="none"){g.style.display="none";return}g.style.display="block",g.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Loading conversations...</div>';try{const k=await us();if(!k||k.length===0){g.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">No saved conversations yet.</div>';return}g.innerHTML=`
        <div class="ai-history-list">
          ${k.map(b=>`
            <button type="button" class="ai-history-item" data-cid="${j(b.conversation_id)}">
              <span>${j(b.title)}</span>
              <span class="text-xs text-secondary">${b.message_count} msgs</span>
            </button>
          `).join("")}
        </div>`,g.querySelectorAll(".ai-history-item").forEach(b=>{b.addEventListener("click",async()=>{const O=b.dataset.cid;try{const _=await ms(O);M=_.conversation_id,g.style.display="none",f.innerHTML="";for(const F of _.messages)if(F.role==="user"){const B=document.createElement("div");B.className="ai-message ai-message-user",B.innerHTML=`<div class="ai-bubble">${j(F.content)}</div>`,f.appendChild(B)}else ve({text:F.content})}catch(_){C(_.message||"Unable to load conversation","error")}})})}catch{g.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Unable to load history.</div>'}}}),v.addEventListener("click",()=>ge(x.value)),x.addEventListener("keydown",k=>{k.key==="Enter"&&ge(x.value)}),e.querySelectorAll(".ai-panel-chips .ai-chip").forEach(k=>{k.addEventListener("click",()=>ge(k.dataset.msg))});const Fe=e.querySelector("#voice-start-btn"),ua=e.querySelector("#voice-stop-btn"),et=e.querySelector("#voice-mute-btn"),bt=e.querySelector("#mute-label"),Ce=e.querySelector("#voice-speaker-btn"),tt=e.querySelector("#voice-active-controls"),ma=e.querySelector("#voice-status"),he=e.querySelector("#voice-hint"),ft=e.querySelector("#voice-state-badge"),Be=e.querySelector("#voice-ring"),kt=e.querySelector("#voice-transcript-box"),va=e.querySelector("#voice-user-transcript"),ga=e.querySelector("#voice-agent-transcript"),V=e.querySelector("#lang-en"),J=e.querySelector("#lang-hi");let pe=!1,Q=!1,re=[];function at(){p&&p.getVoices&&(re=p.getVoices()||[])}p&&(at(),typeof p.onvoiceschanged<"u"&&(p.onvoiceschanged=()=>at()));function ha(k){if((!re||re.length===0)&&at(),!re||re.length===0)return null;const b=(k||"en-IN").toLowerCase(),O=b.split("-")[0];let _=re.find(F=>F.lang&&F.lang.toLowerCase()===b);return _||(_=re.find(F=>F.lang&&F.lang.toLowerCase().startsWith(O)),_)||O==="en"&&(_=re.find(F=>F.lang&&(F.lang.includes("en-GB")||F.lang.includes("en-US"))),_)?_:re.find(F=>F.default)||re[0]||null}function wt(k){if(d=k,k==="hi-IN"?(J==null||J.classList.remove("btn-outline"),J==null||J.classList.add("btn-primary"),V==null||V.classList.remove("btn-primary"),V==null||V.classList.add("btn-outline"),he&&(he.textContent="हिंदी वॉइस इनपुट सक्रिय (hi-IN)")):(V==null||V.classList.remove("btn-outline"),V==null||V.classList.add("btn-primary"),J==null||J.classList.remove("btn-primary"),J==null||J.classList.add("btn-outline"),he&&(he.textContent="Supports English & Hinglish voice input (en-IN)")),o){const b=pe;_e(),o.lang=d,b&&s&&!n&&!Q&&!i&&setTimeout(()=>ie(),100)}}V==null||V.addEventListener("click",()=>wt("en-IN")),J==null||J.addEventListener("click",()=>wt("hi-IN"));function G(k,b,O){const _={Ready:"badge-neutral",Connecting:"badge-warning",Connected:"badge-success",Listening:"badge-accent",Processing:"badge-primary",Speaking:"badge-success",Error:"badge-error",Ended:"badge-neutral"};ft.className=`badge ${_[k]||"badge-neutral"}`,ft.textContent=k,b&&(ma.textContent=b),O&&(he.textContent=O),Be.className="ai-voice-ring",k==="Connecting"||k==="Processing"?Be.classList.add("active"):k==="Listening"?Be.classList.add("listening"):k==="Speaking"&&Be.classList.add("speaking")}function ie(){if(!(!s||n||Q||i||pe)&&!(!o&&(o=St(),!o)))try{o.start()}catch{}}function _e(){if(o&&pe)try{o.stop()}catch{}pe=!1}async function st(k,b){if(ga.innerHTML=`<strong>ShopSathi:</strong> ${j(k)}`,c||!p){Q=!1,i=!1,s&&!n&&(G("Listening",c?"Speaker Muted (Text Displayed)":"Speech Output Unavailable","Listening for your voice..."),ie()),b&&b();return}p.cancel(),Q=!0,_e(),G("Speaking","ShopSathi is speaking...","Voice Agent Active • Synthesizing Speech");const O=Gs(k),_=new SpeechSynthesisUtterance(O);_.lang=d,_.rate=1,_.pitch=1;const F=ha(d);F&&(_.voice=F),_.onend=()=>{Q=!1,i=!1,s&&!n&&(G("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish"),ie()),b&&b()},_.onerror=()=>{Q=!1,i=!1,s&&!n&&(G("Listening","Listening...","Tap mute or speak"),ie()),b&&b()},p.speak(_)}async function rt(k){if(!k||!k.trim()||i)return;const b=typeof performance<"u"?performance.now():Date.now();i=!0,_e(),G("Processing","Processing with ShopSathi AI...","Executing API tools..."),va.innerHTML=`<strong>You:</strong> "${j(k)}"`,kt.style.display="block";try{const O=await Nt(k),_=typeof performance<"u"?performance.now():Date.now(),F=Math.round(_-b);he&&O.diagnostics&&(he.textContent=`⚡ E2E Latency: ${F}ms (Intent: ${O.diagnostics.intentDetectionMs}ms | API: ${O.diagnostics.apiLatencyMs}ms)`),await st(O.text)}catch{i=!1,await st("Sorry, I encountered an issue processing that. Please try again.")}}function St(){const k=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null;if(!k)return G("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge."),null;try{const b=new k;return b.continuous=!0,b.interimResults=!1,b.lang=d,b.onstart=()=>{pe=!0,!Q&&!i&&G("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish")},b.onresult=O=>{if(!O.results||O.results.length===0)return;const _=O.results.length-1,F=O.results[_];if(!F||!F[0])return;const B=F[0].transcript;B&&B.trim()&&!i&&rt(B.trim())},b.onerror=O=>{pe=!1,O.error==="not-allowed"||O.error==="permission-denied"?(G("Error","Microphone Access Denied","Please allow microphone access in your browser settings (click the lock/mic icon in the address bar)."),Ee(!1)):O.error==="audio-capture"?(G("Error","No Microphone Detected","No audio capture device found. Please connect a microphone."),Ee(!1)):O.error==="network"?(G("Error","Network Error","Speech recognition requires an active internet connection."),Ee(!1)):O.error==="no-speech"?s&&!n&&!i&&!Q&&(G("Listening","Listening for speech...","Please speak clearly into your microphone"),ie()):s&&!Q&&!i&&ie()},b.onend=()=>{pe=!1,s&&!n&&!i&&!Q&&setTimeout(()=>ie(),150)},b}catch(b){return G("Error","Microphone Initialization Failed",b.message),null}}function $t(){if(s=!0,n=!1,i=!1,Q=!1,pe=!1,kt.style.display="block",!(typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null)){s=!1,G("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge.");return}if(Fe.style.display="none",tt.style.display="flex",G("Connecting","Initializing Voice Agent...","Requesting microphone permission..."),o=St(),!o){s=!1,tt.style.display="none",Fe.style.display="inline-flex";return}st(d==="hi-IN"?"नमस्ते! शॉपसाथी वॉइस सपोर्ट में आपका स्वागत है। मैं आपकी क्या मदद कर सकता हूँ?":"Namaste! ShopSathi Voice Support is active. How can I help you today?",()=>{ie()})}function Ee(k=!0){s=!1,i=!1,Q=!1,p&&p.cancel(),_e(),o=null,tt.style.display="none",Fe.style.display="inline-flex",k&&G("Ended","Call ended","Tap Start Conversation to reconnect")}return Fe.addEventListener("click",$t),ua.addEventListener("click",()=>Ee(!0)),et.addEventListener("click",()=>{n=!n,n?(bt.textContent="Unmute",et.classList.add("btn-danger"),_e(),G("Connected","Microphone Muted","Tap Unmute to speak")):(bt.textContent="Mute",et.classList.remove("btn-danger"),G("Listening","Listening...","Speak now"),ie())}),Ce.addEventListener("click",()=>{c=!c,c?(Ce.innerHTML="🔇 Speaker Off",Ce.classList.add("btn-warning"),p&&p.speaking&&p.cancel(),Q=!1,G("Listening","Speaker Muted","Audio responses will appear as text only"),ie()):(Ce.innerHTML="🔊 Speaker",Ce.classList.remove("btn-warning"),G("Listening","Speaker Active","Listening for speech"))}),e.querySelectorAll(".voice-demo-chip").forEach(k=>{k.addEventListener("click",()=>{const b=k.dataset.speak;s?rt(b):($t(),setTimeout(()=>rt(b),1500))})}),window.addEventListener("open-ai-panel",k=>{const b=(k==null?void 0:k.detail)||{};if(b.mode==="voice"){l();return}if(b.mode==="chat"){I(),b.prefill&&x&&(x.value=`Tell me about ${b.prefill}`,x.focus());return}r||t||R()}),e}function j(e){if(!e)return"";const a=document.createElement("div");return a.textContent=e,a.innerHTML}function Vs(e){return e?e.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/\n\n/g,"<br><br>").replace(/\n/g,"<br>"):""}async function Js(e){var r,t;e.innerHTML=`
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
            ${Te(4)}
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
            ${Te(8)}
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
            ${Te(4)}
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
            ${Te(4)}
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
                  ${zt(18)} Chat with ShopSathi
                </button>
                <button type="button" class="btn btn-accent btn-lg" id="home-open-ai-voice">
                  ${Ve(18)} Try Voice Assistant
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
  `,(r=e.querySelector("#home-open-ai-chat"))==null||r.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat"}}))}),(t=e.querySelector("#home-open-ai-voice"))==null||t.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"voice"}}))});try{const[s,n,c,i,d]=await Promise.all([Va(),ke({sort:"discount_desc",limit:4,page:1}),ke({featured:!0,limit:8,page:1}),ke({sort:"rating_desc",limit:4,page:1}),ke({category:"Electronics",limit:4,page:1})]);Ws(e.querySelector("#home-categories-grid"),s),Ae(e.querySelector("#home-deals-grid"),n.items,"Deal"),Ae(e.querySelector("#home-trending-grid"),c.items),Ae(e.querySelector("#home-bestsellers-grid"),i.items,"Top Rated"),Ae(e.querySelector("#home-dept-grid"),d.items)}catch(s){console.error("Failed to populate home storefront:",s)}const a=e.querySelector("#home-dept-grid");e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(s=>{s.addEventListener("click",async()=>{e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(c=>c.classList.remove("active")),s.classList.add("active");const n=s.dataset.cat;a.innerHTML=Te(4);try{const c=await ke({category:n,limit:4,page:1});Ae(a,c.items)}catch{a.innerHTML='<p class="text-secondary">Unable to load category items right now.</p>'}})})}function Ws(e,a){!e||!a||(e.innerHTML=a.map(r=>`
    <a href="#/products?category=${encodeURIComponent(r.name)}" class="category-tile card card-hover">
      <div class="category-tile-img-wrap">
        <img
          src="${r.image_url}"
          alt="${r.display_name}"
          onerror="this.onerror=null;this.src='${de}';"
        />
      </div>
      <div class="category-tile-meta">
        <strong>${r.display_name}</strong>
        <span>${r.count} Products</span>
      </div>
    </a>
  `).join(""))}function Ae(e,a,r=null){if(e){if(!a||a.length===0){e.innerHTML='<p class="text-secondary">No products available in this section.</p>';return}e.innerHTML=a.map(t=>Ke(t,{badgeLabel:r})).join(""),Qe(e)}}function Te(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:200px;margin-bottom:12px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:75%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:8px;"></div>
    </div>`).join("")}let Ht=null;async function Ks(e){var M,H;const a=window.location.hash,r=a.indexOf("?"),t=r!==-1?new URLSearchParams(a.slice(r)):new URLSearchParams,s={query:t.get("query")||"",category:t.get("category")||"",subcategory:t.get("subcategory")||"",brand:t.get("brand")||"",minPrice:t.get("min_price")||"",maxPrice:t.get("max_price")||"",minRating:t.get("min_rating")||"",inStock:t.get("in_stock")==="true",returnable:t.get("returnable")==="true",sort:t.get("sort")||"relevance",page:parseInt(t.get("page")||"1",10)||1,limit:16};e.innerHTML=`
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
                <input type="text" id="search-input" class="form-input" placeholder="Name, brand, Hindi tags..." value="${Re(s.query)}">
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
                <input type="number" id="min-price" class="form-input" placeholder="Min ₹" min="0" step="100" value="${Re(s.minPrice)}">
                <span>–</span>
                <input type="number" id="max-price" class="form-input" placeholder="Max ₹" min="0" step="100" value="${Re(s.maxPrice)}">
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
              ${Ft(8)}
            </div>

            <div id="catalog-pagination" class="pagination-bar"></div>
          </div>
        </div>
      </div>
    </div>
  `;const n=e.querySelector("#search-input"),c=e.querySelector("#category-filter"),i=e.querySelector("#subcategory-filter"),d=e.querySelector("#brand-filter"),o=e.querySelector("#min-price"),p=e.querySelector("#max-price"),u=e.querySelector("#rating-filter"),L=e.querySelector("#instock-filter"),S=e.querySelector("#returnable-filter"),$=e.querySelector("#sort-select"),y=e.querySelector("#products-grid"),R=e.querySelector("#result-count"),I=e.querySelector("#active-filters-bar"),l=e.querySelector("#catalog-pagination"),x=e.querySelector("#catalog-sidebar");c.value=s.category,$.value=s.sort,u.value=s.minRating;function f(){var q;const E=[];if(s.query&&E.push({key:"query",label:`Search: "${s.query}"`}),s.category&&E.push({key:"category",label:se(s.category)}),s.subcategory&&E.push({key:"subcategory",label:s.subcategory}),s.brand&&E.push({key:"brand",label:`Brand: ${s.brand}`}),s.minPrice&&E.push({key:"minPrice",label:`Min ₹${s.minPrice}`}),s.maxPrice&&E.push({key:"maxPrice",label:`Max ₹${s.maxPrice}`}),s.minRating&&E.push({key:"minRating",label:`${s.minRating}★+`}),s.inStock&&E.push({key:"inStock",label:"In Stock"}),s.returnable&&E.push({key:"returnable",label:"7-Day Returnable"}),E.length===0){I.style.display="none",I.innerHTML="";return}I.style.display="flex",I.innerHTML=`
      ${E.map(m=>`
        <button type="button" class="filter-chip" data-clear-key="${m.key}">
          <span>${Ge(m.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `).join("")}
      <button type="button" class="btn-link-clear" id="inline-clear-filters">Clear All Filters</button>
    `,I.querySelectorAll(".filter-chip").forEach(m=>{m.addEventListener("click",()=>{const P=m.dataset.clearKey;P==="query"&&(s.query="",n.value=""),P==="category"&&(s.category="",s.subcategory="",c.value=""),P==="subcategory"&&(s.subcategory="",i.value=""),P==="brand"&&(s.brand="",d.value=""),P==="minPrice"&&(s.minPrice="",o.value=""),P==="maxPrice"&&(s.maxPrice="",p.value=""),P==="minRating"&&(s.minRating="",u.value=""),P==="inStock"&&(s.inStock=!1,L.checked=!1),P==="returnable"&&(s.returnable=!1,S.checked=!1),s.page=1,w()})}),(q=I.querySelector("#inline-clear-filters"))==null||q.addEventListener("click",N)}function v(E=[],q=[]){const m=s.subcategory;i.innerHTML='<option value="">All Subcategories</option>'+E.map(D=>`<option value="${Re(D)}" ${D===m?"selected":""}>${Ge(D)}</option>`).join("");const P=s.brand;d.innerHTML='<option value="">All Brands</option>'+q.map(D=>`<option value="${Re(D)}" ${D===P?"selected":""}>${Ge(D)}</option>`).join("")}function g(E,q){var P,D;if(E<=1){l.innerHTML="";return}let m="";for(let U=1;U<=E;U++)U===1||U===E||U>=q-1&&U<=q+1?m+=`<button type="button" class="btn btn-sm ${U===q?"btn-primary":"btn-outline"} page-btn" data-page="${U}">${U}</button>`:(U===q-2||U===q+2)&&(m+='<span class="text-secondary" style="padding:0 4px;">...</span>');l.innerHTML=`
      <button type="button" class="btn btn-sm btn-outline" id="pg-prev" ${q===1?"disabled":""}>&larr; Prev</button>
      ${m}
      <button type="button" class="btn btn-sm btn-outline" id="pg-next" ${q===E?"disabled":""}>Next &rarr;</button>
    `,(P=l.querySelector("#pg-prev"))==null||P.addEventListener("click",()=>{s.page>1&&(s.page-=1,w(),window.scrollTo({top:0,behavior:"smooth"}))}),(D=l.querySelector("#pg-next"))==null||D.addEventListener("click",()=>{s.page<E&&(s.page+=1,w(),window.scrollTo({top:0,behavior:"smooth"}))}),l.querySelectorAll(".page-btn").forEach(U=>{U.addEventListener("click",()=>{s.page=parseInt(U.dataset.page,10),w(),window.scrollTo({top:0,behavior:"smooth"})})})}async function w(){var m,P;y.innerHTML=Ft(8),f();const E=e.querySelector("#catalog-heading"),q=e.querySelector("#catalog-breadcrumb-label");if(s.category){const D=se(s.category);E&&(E.textContent=D),q&&(q.textContent=D)}else s.query?(E&&(E.textContent=`Results for "${s.query}"`),q&&(q.textContent="Search")):(E&&(E.textContent="All Products"),q&&(q.textContent="All Products"));try{const D=await ke({query:s.query,category:s.category,subcategory:s.subcategory,brand:s.brand,minPrice:s.minPrice,maxPrice:s.maxPrice,minRating:s.minRating,inStock:s.inStock,returnable:s.returnable,sort:s.sort,page:s.page,limit:s.limit});if(v(D.subcategories,D.brands),!D.items||D.items.length===0){y.innerHTML=`
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>Try clearing one or more filters or search with a broader keyword.</p>
            <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="empty-clear-btn">Clear All Filters</button>
          </div>`,(m=y.querySelector("#empty-clear-btn"))==null||m.addEventListener("click",N),R.textContent="0 products",l.innerHTML="";return}const U=(D.page-1)*D.limit+1,ve=Math.min(D.page*D.limit,D.total);R.textContent=`Showing ${U}–${ve} of ${D.total} products`,y.innerHTML=D.items.map(ge=>Ke(ge)).join(""),Qe(y),g(D.total_pages,D.page)}catch(D){y.innerHTML=`
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">⚠️</div>
          <h3>Failed to load catalog</h3>
          <p>${Ge(D.message)}</p>
          <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="retry-btn">Try Again</button>
        </div>`,(P=y.querySelector("#retry-btn"))==null||P.addEventListener("click",w)}}function N(){s.query="",s.category="",s.subcategory="",s.brand="",s.minPrice="",s.maxPrice="",s.minRating="",s.inStock=!1,s.returnable=!1,s.sort="relevance",s.page=1,n.value="",c.value="",i.value="",d.value="",o.value="",p.value="",u.value="",L.checked=!1,S.checked=!1,$.value="relevance",w()}function h(){clearTimeout(Ht),Ht=setTimeout(()=>{s.page=1,w()},300)}n.addEventListener("input",()=>{s.query=n.value.trim(),h()}),c.addEventListener("change",()=>{s.category=c.value,s.subcategory="",s.brand="",s.page=1,w()}),i.addEventListener("change",()=>{s.subcategory=i.value,s.page=1,w()}),d.addEventListener("change",()=>{s.brand=d.value,s.page=1,w()}),o.addEventListener("input",()=>{s.minPrice=o.value,h()}),p.addEventListener("input",()=>{s.maxPrice=p.value,h()}),u.addEventListener("change",()=>{s.minRating=u.value,s.page=1,w()}),L.addEventListener("change",()=>{s.inStock=L.checked,s.page=1,w()}),S.addEventListener("change",()=>{s.returnable=S.checked,s.page=1,w()}),$.addEventListener("change",()=>{s.sort=$.value,s.page=1,w()}),e.querySelectorAll(".budget-chip").forEach(E=>{E.addEventListener("click",()=>{s.maxPrice=E.dataset.max,p.value=E.dataset.max,s.page=1,w()})}),(M=e.querySelector("#clear-all-filters"))==null||M.addEventListener("click",N),(H=e.querySelector("#mobile-filter-toggle"))==null||H.addEventListener("click",()=>{x==null||x.classList.toggle("open")}),await w()}function Ft(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:190px;margin-bottom:14px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:80%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:10px;"></div>
    </div>`).join("")}function Ge(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}function Re(e){return e?String(e).replace(/"/g,"&quot;").replace(/</g,"&lt;"):""}async function Xs(e,a){var t,s,n,c,i,d;const r=(a.id||"").toUpperCase();e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading product details...</p></div>
      </div>
    </div>`;try{const o=await Wa(r),p=o.stock>0,u=da(o.price,o.mrp),L=Yt(o.product_id),S=Ne(o.image_url),$=o.rating?Number(o.rating).toFixed(1):"4.4",y=o.review_count||0;let R={};if(o.specifications)try{R=JSON.parse(o.specifications)}catch{R={}}e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products?category=${encodeURIComponent(o.category)}">${se(o.category)}</a>
            <span>/</span>
            <span>${z(o.name)}</span>
          </nav>

          <div class="product-detail">
            <!-- Left: Gallery -->
            <div class="product-gallery-col">
              <div class="product-gallery-main card">
                ${u>0?`<span class="product-discount-badge">${u}% OFF</span>`:""}
                <img
                  id="detail-main-img"
                  src="${S}"
                  alt="${z(o.name)}"
                  class="product-detail-img"
                  onerror="this.onerror=null;this.src='${de}';"
                />
              </div>
              <div class="product-gallery-thumbs">
                <button type="button" class="gallery-thumb active" data-img="${S}">
                  <img src="${S}" alt="Front view" onerror="this.onerror=null;this.src='${de}';">
                </button>
                <button type="button" class="gallery-thumb" data-img="${S}" data-zoom="true">
                  <img src="${S}" alt="Detail view" style="transform:scale(1.18);" onerror="this.onerror=null;this.src='${de}';">
                </button>
              </div>
            </div>

            <!-- Right: Info & Actions -->
            <div class="product-detail-info">
              <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                <span class="badge badge-primary">${z(o.brand||"ShopSathi Select")}</span>
                <span class="badge badge-neutral">${z(se(o.category))}</span>
                ${o.subcategory?`<span class="badge badge-accent">${z(o.subcategory)}</span>`:""}
              </div>

              <h1 style="margin-top:var(--space-3);font-size:var(--font-3xl);">${z(o.name)}</h1>

              <div class="detail-rating-row">
                <span class="detail-rating-badge">★ ${$}</span>
                <span class="text-secondary text-sm">${y} demo catalog ratings • ID: ${o.product_id}</span>
              </div>

              <div class="detail-pricing-box">
                <span class="product-detail-price">₹${Number(o.price).toLocaleString("en-IN")}</span>
                ${o.mrp&&o.mrp>o.price?`
                  <span class="detail-mrp">MRP ₹${Number(o.mrp).toLocaleString("en-IN")}</span>
                  <span class="detail-savings">Save ₹${Number(o.mrp-o.price).toLocaleString("en-IN")} (${u}% OFF)</span>
                `:""}
                <p class="text-secondary" style="font-size:0.75rem;margin-top:4px;">Inclusive of all taxes • Free delivery on orders ₹499+</p>
              </div>

              <p class="product-detail-desc">${z(o.description||"No description available.")}</p>

              <div class="product-detail-meta">
                <div class="meta-item">
                  <span class="meta-label">Availability</span>
                  <span class="badge ${p?"badge-success":"badge-error"}">
                    ${p?`In Stock (${o.stock} units)`:"Out of Stock"}
                  </span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Return Policy</span>
                  <span class="badge ${o.returnable?"badge-success":"badge-warning"}">
                    ${o.returnable?"7-Day Easy Returns":"Non-Returnable (Hygiene / Final Sale)"}
                  </span>
                </div>
              </div>

              <!-- Quantity & Primary CTAs -->
              <div class="product-detail-qty">
                <label class="form-label" for="qty-input">Quantity</label>
                <div class="qty-selector">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                  <input type="number" id="qty-input" class="form-input" value="1" min="1" max="${Math.max(1,o.stock)}" style="width:72px;text-align:center;">
                  <button type="button" class="btn btn-ghost qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
                </div>
              </div>

              <div class="product-detail-actions">
                <button type="button" class="btn btn-primary btn-lg" id="add-to-cart-btn" ${p?"":"disabled"} style="flex:1;">
                  Add to Cart
                </button>
                <button type="button" class="btn btn-secondary btn-lg" id="buy-now-btn" ${p?"":"disabled"} style="flex:1;">
                  Buy Now
                </button>
                <button type="button" class="btn btn-outline btn-lg ${L?"active":""}" id="detail-wishlist-btn" title="Save to Wishlist">
                  ${L?"♥ Saved":"♡ Wishlist"}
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
              ${Object.keys(R).length>0?`
                <table class="specs-table">
                  <tbody>
                    ${Object.entries(R).map(([v,g])=>`
                      <tr>
                        <th>${z(v)}</th>
                        <td>${z(String(g))}</td>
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
                <div class="review-score-big">${$}<span>/5</span></div>
                <div>
                  <strong>Demo Catalog Rating</strong>
                  <p class="text-secondary text-sm">Based on ${y} seeded catalog ratings. Verified buyer review submissions will be enabled in a future phase.</p>
                </div>
              </div>
              <div class="demo-review-highlights">
                <div class="review-highlight-item">
                  <strong>Value &amp; Build Quality</strong>
                  <span class="text-secondary text-sm">Backed by ${z(o.brand||"ShopSathi")} quality check &amp; ${o.returnable?"7-day return protection":"hygiene sealed packaging"}.</span>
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
                <a href="#/products?category=${encodeURIComponent(o.category)}" class="section-view-all">View Category &rarr;</a>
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
      </div>`;const I=e.querySelector("#detail-main-img");e.querySelectorAll(".gallery-thumb").forEach(v=>{v.addEventListener("click",()=>{e.querySelectorAll(".gallery-thumb").forEach(g=>g.classList.remove("active")),v.classList.add("active"),I&&(I.style.transform=v.dataset.zoom==="true"?"scale(1.14)":"scale(1)")})});const l=e.querySelector("#qty-input");(t=e.querySelector("#qty-minus"))==null||t.addEventListener("click",()=>{const v=parseInt(l.value,10)||1;v>1&&(l.value=String(v-1))}),(s=e.querySelector("#qty-plus"))==null||s.addEventListener("click",()=>{const v=parseInt(l.value,10)||1;v<o.stock&&(l.value=String(v+1))}),(n=e.querySelector("#add-to-cart-btn"))==null||n.addEventListener("click",async()=>{const v=Math.max(1,parseInt(l.value,10)||1);await Xe(o,v)&&C(`${o.name} (x${v}) added to cart`,"success")}),(c=e.querySelector("#buy-now-btn"))==null||c.addEventListener("click",async()=>{const v=Math.max(1,parseInt(l.value,10)||1);vt(o.product_id)===0&&!await Xe(o,v)||(window.location.hash="/checkout")});const x=e.querySelector("#detail-wishlist-btn");x==null||x.addEventListener("click",()=>{const{added:v}=Zt(o);x.classList.toggle("active",v),x.textContent=v?"♥ Saved":"♡ Wishlist",C(v?"Saved to wishlist":"Removed from wishlist","info")}),(i=e.querySelector("#check-pincode-btn"))==null||i.addEventListener("click",()=>{const v=e.querySelector("#pincode-input").value.trim(),g=e.querySelector("#pincode-result");if(!/^[1-9][0-9]{5}$/.test(v)){g.innerHTML='<span style="color:var(--color-error);">Please enter a valid 6-digit Indian PIN code (e.g. 342001 or 110001).</span>';return}const N=["11","40","56","60","50","70","30","34"].includes(v.slice(0,2));g.innerHTML=`<span style="color:var(--color-success);font-weight:600;">✓ Estimated demo delivery to ${v}: ${N?"2–3 business days (Express)":"3–5 business days (Standard)"}. COD &amp; UPI available.</span>`}),(d=e.querySelector("#ask-ai-btn"))==null||d.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat",prefill:`${o.name}`}}))}),gs(o.product_id).catch(()=>{});let f=[];try{const v=await ls({mode:"similar",product_id:o.product_id,limit:4});f=v&&Array.isArray(v.items)&&v.items.length>0?v.items:await Ka(o.product_id,4);const g=e.querySelector("#related-products-grid");if(g&&f.length>0){g.innerHTML=f.map(N=>Ke(N)).join(""),Qe(g);const w=e.querySelector("#compare-similar-btn");w&&(w.style.display="inline-flex",w.addEventListener("click",async()=>{var h;const N=e.querySelector("#detail-compare-box");if(N){N.style.display="block",N.innerHTML='<div class="card"><p class="text-secondary text-sm">Generating side-by-side comparison...</p></div>';try{const M=await ds({productIds:[o.product_id,f[0].product_id]}),H=M.products||[],E=M.spec_keys||[];N.innerHTML=`
                <div class="card card-elevated">
                  <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
                    <h3>AI Product Comparison</h3>
                    <button type="button" class="btn btn-ghost btn-sm" id="close-detail-compare">&times;</button>
                  </div>
                  <p class="text-sm" style="margin-bottom:var(--space-4);">${z(M.summary).replace(/\n/g,"<br>")}</p>
                  <div class="admin-table-wrap">
                    <table class="admin-table">
                      <thead>
                        <tr><th>Feature</th>${H.map(q=>`<th>${z(q.name)}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        <tr><td>Price</td>${H.map(q=>`<td><strong>₹${Number(q.price).toLocaleString("en-IN")}</strong></td>`).join("")}</tr>
                        <tr><td>MRP</td>${H.map(q=>`<td>₹${Number(q.mrp).toLocaleString("en-IN")}</td>`).join("")}</tr>
                        <tr><td>Rating</td>${H.map(q=>`<td>${q.rating!=null?`★ ${q.rating}`:"N/A"}</td>`).join("")}</tr>
                        <tr><td>Stock</td>${H.map(q=>`<td>${q.in_stock?`${q.stock} units`:"Out of stock"}</td>`).join("")}</tr>
                        ${E.map(q=>`<tr><td>${z(q)}</td>${H.map(m=>{var P;return`<td>${z(((P=m.specifications)==null?void 0:P[q])||"Not specified")}</td>`}).join("")}</tr>`).join("")}
                      </tbody>
                    </table>
                  </div>
                </div>`,(h=N.querySelector("#close-detail-compare"))==null||h.addEventListener("click",()=>{N.style.display="none"})}catch(M){N.innerHTML=`<div class="card"><p class="text-secondary text-sm">${z(M.message||"Comparison unavailable")}</p></div>`}}}))}}catch{}try{const v=await ps(o.product_id,4),g=e.querySelector("#fbt-subtitle"),w=e.querySelector("#fbt-products-grid");v&&v.available&&Array.isArray(v.items)&&v.items.length>0?(g&&(g.textContent=v.message||"Co-ordered by verified customers"),w&&(w.innerHTML=v.items.map(N=>Ke(N)).join(""),Qe(w))):(g&&(g.textContent=(v==null?void 0:v.message)||"Unavailable — not enough multi-item order history yet."),w&&(w.style.display="none"))}catch{const v=e.querySelector("#fbt-section");v&&(v.style.display="none")}}catch(o){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Product not found</h3>
            <p>${z(o.message)}</p>
            <a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`}}function z(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}function Ye({title:e,message:a,confirmText:r="Confirm",cancelText:t="Cancel",type:s="danger"}){return new Promise(n=>{const c=document.createElement("div");c.className="modal-overlay",c.innerHTML=`
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <h3 id="modal-title">${e}</h3>
        </div>
        <div class="modal-body">
          <p>${a}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" id="modal-cancel">${t}</button>
          <button class="btn btn-${s}" id="modal-confirm">${r}</button>
        </div>
      </div>
    `,document.body.appendChild(c);const i=()=>{c.style.opacity="0",setTimeout(()=>c.remove(),200)};c.querySelector("#modal-confirm").addEventListener("click",()=>{i(),n(!0)}),c.querySelector("#modal-cancel").addEventListener("click",()=>{i(),n(!1)}),c.addEventListener("click",d=>{d.target===c&&(i(),n(!1))}),setTimeout(()=>c.querySelector("#modal-cancel").focus(),100)})}async function Qs(e){if(!!oe()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your cart...</p></div>
        </div>
      </div>`;try{const t=ee();let s=await ta();s.items.length===0&&t.length>0&&(s=await ht(t.map(n=>({product_id:n.product_id,quantity:n.quantity})))),me(s)}catch{}}function r(){var i;const t=ee(),s=Xt(),n=499,c=s>=n;if(t.length===0){e.innerHTML=`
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
              ${t.map(d=>`
                <div class="cart-item card" data-id="${d.product_id}">
                  <div class="cart-item-image">
                    <img
                      src="${Ne(d.image_url)}"
                      alt="${ot(d.name)}"
                      style="width:56px;height:56px;object-fit:contain;border-radius:8px;"
                      onerror="this.onerror=null;this.src='${de}';"
                    />
                  </div>
                  <div class="cart-item-info">
                    <h4><a href="#/products/${d.product_id}">${ot(d.name)}</a></h4>
                    <p class="text-secondary text-sm">${ot(d.brand||se(d.category)||"")}</p>
                    <span class="product-price">₹${Number(d.price).toLocaleString("en-IN")}</span>
                    ${typeof d.stock=="number"&&d.stock<=10?`<span class="text-sm" style="color:var(--color-warning);margin-left:8px;">(${d.stock} left)</span>`:""}
                  </div>
                  <div class="cart-item-qty">
                    <div class="qty-selector">
                      <button type="button" class="btn btn-ghost qty-btn qty-dec" data-id="${d.product_id}" aria-label="Decrease">−</button>
                      <span class="qty-value">${d.quantity}</span>
                      <button type="button" class="btn btn-ghost qty-btn qty-inc" data-id="${d.product_id}" aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div class="cart-item-total">
                    <strong>₹${(d.price*d.quantity).toLocaleString("en-IN")}</strong>
                  </div>
                  <button type="button" class="btn btn-ghost cart-remove-btn" data-id="${d.product_id}" aria-label="Remove">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>`).join("")}
            </div>

            <div class="cart-summary card card-elevated">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal (${t.reduce((d,o)=>d+o.quantity,0)} items)</span>
                <span>₹${s.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${c?"text-success":""}" style="font-weight:600;">${c?"Free":"₹49"}</span>
              </div>
              ${c?"":`<p class="text-secondary text-sm" style="margin-top:4px;">Add ₹${(n-s).toLocaleString("en-IN")} more for Free Delivery.</p>`}
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total</span>
                <span>₹${(s+(c?0:49)).toLocaleString("en-IN")}</span>
              </div>
              <a href="#/checkout" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-4);" id="proceed-checkout-btn">Proceed to Checkout</a>
              <button type="button" class="btn btn-ghost" style="width:100%;margin-top:var(--space-2);font-size:var(--font-sm);" id="clear-cart-btn">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>`,e.querySelectorAll(".qty-dec").forEach(d=>{d.addEventListener("click",async()=>{const o=d.dataset.id,p=ee().find(u=>u.product_id===o);if(p&&p.quantity>1){const u=p.quantity-1;if(oe())try{const L=await Pt(o,u);me(L)}catch(L){C(L.message||"Failed to update quantity","error");return}else Tt(o,u);r()}})}),e.querySelectorAll(".qty-inc").forEach(d=>{d.addEventListener("click",async()=>{const o=d.dataset.id,p=ee().find(u=>u.product_id===o);if(p){if(typeof p.stock=="number"&&p.quantity>=p.stock){C(`Maximum available stock (${p.stock}) reached`,"warning");return}const u=p.quantity+1;if(oe())try{const L=await Pt(o,u);me(L)}catch(L){C(L.message||"Failed to update quantity","error");return}else Tt(o,u);r()}})}),e.querySelectorAll(".cart-remove-btn").forEach(d=>{d.addEventListener("click",async()=>{const o=d.dataset.id;if(oe())try{const p=await Ga(o);me(p)}catch(p){C(p.message||"Failed to remove item","error");return}else Ea(o);C("Item removed from cart","info"),r()})}),(i=e.querySelector("#clear-cart-btn"))==null||i.addEventListener("click",async()=>{if(await Ye({title:"Clear Cart",message:"Are you sure you want to remove all items from your cart?",confirmText:"Clear All",type:"danger"})){if(oe())try{const o=await za();me(o)}catch(o){C(o.message||"Failed to clear cart","error");return}else gt();C("Cart cleared","info"),r()}})}r()}function ot(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}async function Ys(e){function a(){const r=$e();if(r.length===0){e.innerHTML=`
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
            <p>${r.length} saved item${r.length!==1?"s":""}</p>
          </div>

          <div class="products-grid">
            ${r.map(t=>{const s=t.stock===void 0||t.stock>0;return`
                <article class="product-card card card-hover" data-id="${t.product_id}">
                  <div class="product-image-wrap">
                    <a href="#/products/${t.product_id}" class="product-image-link">
                      <img src="${Ne(t.image_url)}" alt="${ct(t.name)}" class="product-img" onerror="this.onerror=null;this.src='${de}';">
                    </a>
                    <button type="button" class="wishlist-heart-btn active remove-wish-btn" data-id="${t.product_id}" aria-label="Remove from wishlist" title="Remove">
                      &times;
                    </button>
                  </div>
                  <div class="product-info">
                    <div class="product-brand-row">
                      <span class="product-brand">${ct(t.brand||se(t.category))}</span>
                      <span class="product-rating-pill"><span class="star-icon">★</span> ${Number(t.rating||4.4).toFixed(1)}</span>
                    </div>
                    <h3 class="product-name"><a href="#/products/${t.product_id}">${ct(t.name)}</a></h3>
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
      </div>`,e.querySelectorAll(".remove-wish-btn").forEach(t=>{t.addEventListener("click",()=>{Rt(t.dataset.id),C("Removed from wishlist","info"),a()})}),e.querySelectorAll(".move-to-cart-btn").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.id,n=$e().find(i=>i.product_id===s);if(!n)return;const c=vt(s);if(typeof n.stock=="number"&&c>=n.stock){C(`Maximum stock (${n.stock}) already in cart`,"warning");return}Kt(n,1),Rt(s),C(`${n.name} moved to cart`,"success"),a()})})}a()}function ct(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}function Zs(){return typeof crypto<"u"&&crypto.randomUUID?`chk-${crypto.randomUUID()}`:`chk-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}async function er(e){if(!W()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required for Checkout</h3>
            <p>Please sign in to place your order securely.</p>
            <a href="#/login?redirect=/checkout" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In to Continue</a>
          </div>
        </div>
      </div>`;return}const a=!!oe(),r=te();let t=[];if(a)try{const $=ee();let y=await ta();y.items.length===0&&$.length>0&&(y=await ht($.map(R=>({product_id:R.product_id,quantity:R.quantity})))),me(y),t=await Pe().catch(()=>[])}catch{}const s=ee(),n=Xt(),c=n>=499,d=n+(c?0:49);if(s.length===0){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🛒</div>
            <h3>Nothing to checkout</h3>
            <p>Add some products to your cart before checking out.</p>
            <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`;return}const o=Zs(),p=t.find($=>$.is_default)||t[0]||null;e.innerHTML=`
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
                  ${t.map($=>`
                    <label class="saved-address-option">
                      <input type="radio" name="selected_address" value="${$.address_id}" ${p&&p.address_id===$.address_id?"checked":""}>
                      <div class="address-card" style="width:100%;">
                        <div class="flex items-center gap-2">
                          <span class="badge badge-neutral">${ue($.label)}</span>
                          <strong>${ue($.full_name)}</strong>
                          ${$.is_default?'<span class="badge badge-success">Default</span>':""}
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:4px;">
                          ${ue($.address_line1)}, ${ue($.city)}, ${ue($.state)} — <strong>${ue($.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Mobile: ${ue($.phone)}</p>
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
                  <input type="text" id="checkout-name" class="form-input" value="${Bt((r==null?void 0:r.name)||"")}" placeholder="e.g. Mahendra Gurjar">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-phone">Mobile Number (10 digits) *</label>
                  <input type="tel" id="checkout-phone" class="form-input" value="${Bt((r==null?void 0:r.phone)||"")}" placeholder="9876543210">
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
              <h3 style="margin-bottom:var(--space-4);">Payment Method</h3>
              <div class="payment-options">
                <label class="payment-option">
                  <input type="radio" name="payment" value="cod" checked>
                  <div class="payment-card">
                    <span>💵</span>
                    <div>
                      <strong>Cash on Delivery (COD)</strong>
                      <span class="text-secondary text-sm">Instant order confirmation — pay ₹${d.toLocaleString("en-IN")} at delivery</span>
                    </div>
                  </div>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="upi">
                  <div class="payment-card">
                    <span>📱</span>
                    <div>
                      <strong>UPI / Razorpay Gateway (Pending Verification Mode)</strong>
                      <span class="text-secondary text-sm">Creates a Pending payment intent ready for Razorpay webhook/signature verification</span>
                    </div>
                  </div>
                </label>
                <label class="payment-option">
                  <input type="radio" name="payment" value="card">
                  <div class="payment-card">
                    <span>💳</span>
                    <div>
                      <strong>Card via Razorpay (Pending Verification Mode)</strong>
                      <span class="text-secondary text-sm">Card credentials are never stored on ShopSathi servers</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="checkout-summary">
            <div class="card card-elevated" style="position:sticky;top:140px;">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              ${s.map($=>`
                <div class="summary-item">
                  <div>
                    <span class="text-sm">${ue($.name)}</span>
                    <span class="text-secondary text-sm"> × ${$.quantity}</span>
                  </div>
                  <span class="text-sm">₹${($.price*$.quantity).toLocaleString("en-IN")}</span>
                </div>`).join("")}
              <div class="divider"></div>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${n.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${c?"text-success":""}" style="font-weight:600;">${c?"Free":"₹49"}</span>
              </div>
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total Payable</span>
                <span>₹${d.toLocaleString("en-IN")}</span>
              </div>
              <div id="checkout-error" class="auth-error-msg" style="display:none;margin-top:var(--space-3);"></div>
              <button type="button" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-5);" id="place-order-btn">
                Place Order — ₹${d.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;const u=e.querySelector("#new-address-section");e.querySelectorAll('input[name="selected_address"]').forEach($=>{$.addEventListener("change",()=>{u&&(u.style.display=$.value==="__NEW__"?"block":"none")})});const L=e.querySelector("#place-order-btn"),S=e.querySelector("#checkout-error");L==null||L.addEventListener("click",async()=>{var l,x;S.style.display="none";const $=e.querySelector('input[name="selected_address"]:checked'),y=$?$.value:"__NEW__",I={payment_method:((l=e.querySelector('input[name="payment"]:checked'))==null?void 0:l.value)||"cod",idempotency_key:o,items:s.map(f=>({product_id:f.product_id,quantity:f.quantity}))};if(y&&y!=="__NEW__")I.address_id=y;else{const f=e.querySelector("#checkout-name").value.trim(),v=e.querySelector("#checkout-phone").value.trim(),g=e.querySelector("#checkout-address").value.trim(),w=e.querySelector("#checkout-city").value.trim(),N=e.querySelector("#checkout-state").value.trim(),h=e.querySelector("#checkout-pin").value.trim();if(!f||!v||!g||!w||!N||!/^\d{6}$/.test(h)){S.textContent="Please complete all shipping fields including a valid 6-digit PIN code.",S.style.display="block";return}if(a&&((x=e.querySelector("#save-new-address-cb"))!=null&&x.checked))try{const M=await ea({label:"Home",full_name:f,phone:v,address_line1:g,city:w,state:N,pincode:h,is_default:t.length===0});I.address_id=M.address_id}catch{I.shipping_address={full_name:f,phone:v,address_line1:g,city:w,state:N,pincode:h}}else I.shipping_address={full_name:f,phone:v,address_line1:g,city:w,state:N,pincode:h}}L.disabled=!0,L.textContent="Placing Order...";try{const f=await Xa(I);gt(),C(`Order ${f.order_id} placed successfully!`,"success"),window.location.hash=`/order-confirmation/${f.order_id}`}catch(f){S.textContent=f.message||"Unable to place order. Please check stock and try again.",S.style.display="block",C(f.message||"Checkout failed","error"),L.disabled=!1,L.textContent=`Place Order — ₹${d.toLocaleString("en-IN")}`}})}function ue(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Bt(e){return String(e||"").replace(/"/g,"&quot;")}async function tr(e,a){const r=(a.id||"").toUpperCase();if(!W()){window.location.hash=`/login?redirect=/order-confirmation/${r}`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:780px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your confirmation...</p></div>
      </div>
    </div>`;try{const t=await He(r),s=t.shipping_address||{},n=t.items&&t.items.length>0?t.items:[{product_id:t.product_id,product_name:t.product_name,quantity:t.quantity,unit_price:t.amount/Math.max(1,t.quantity),line_total:t.amount}];e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:820px;">
          <div class="card card-elevated confirmation-hero" style="text-align:center;margin-bottom:var(--space-6);">
            <div class="confirmation-check">✓</div>
            <h1 style="margin-bottom:var(--space-2);">Order Placed Successfully!</h1>
            <p class="text-secondary">Thank you for shopping with ShopSathi AI. Your order has been saved to your account.</p>
            <div class="flex items-center justify-center gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
              <span class="badge badge-primary" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-order-id">Order ID: ${Y(t.order_id)}</span>
              <span class="badge badge-success" style="font-size:0.9rem;padding:6px 14px;">Status: ${Y(t.status)}</span>
              <span class="badge badge-neutral" style="font-size:0.9rem;padding:6px 14px;">Payment: ${Y((t.payment_method||"cod").toUpperCase())} (${Y(t.payment_status||"Pending")})</span>
            </div>
          </div>

          <div class="order-detail-grid">
            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Items Ordered</h3>
              ${n.map(c=>`
                <div class="detail-row">
                  <div>
                    <a href="#/products/${c.product_id}"><strong>${Y(c.product_name)}</strong></a>
                    <div class="text-secondary text-sm">Qty: ${c.quantity} × ₹${Number(c.unit_price).toLocaleString("en-IN")}</div>
                  </div>
                  <strong>₹${Number(c.line_total).toLocaleString("en-IN")}</strong>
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
                  <strong>${Y(t.expected_delivery||"3-5 business days")}</strong>
                </div>
                <div class="detail-row">
                  <span>Recipient</span>
                  <span>${Y(s.full_name||t.customer_id)}</span>
                </div>
                ${s.address_line1?`
                  <div class="detail-row" style="align-items:flex-start;">
                    <span>Address</span>
                    <span style="text-align:right;max-width:240px;">
                      ${Y(s.address_line1)}, ${Y(s.city)}, ${Y(s.state)} - ${Y(s.pincode)}
                    </span>
                  </div>
                `:""}
                ${t.payment_reference?`
                  <div class="detail-row">
                    <span>Reference</span>
                    <span class="text-sm">${Y(t.payment_reference)}</span>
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
            <p>${Y(t.message)}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">Go to My Orders</a>
          </div>
        </div>
      </div>`}}function Y(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}const ar=["ORD1001","ORD1002","ORD1003","ORD1004","ORD1005"],lt=10;async function sr(e){if(!W()){e.innerHTML=`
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
    </div>`;const a=e.querySelector("#orders-container"),r=e.querySelector("#order-lookup-input"),t=e.querySelector("#order-lookup-btn"),s=e.querySelector("#status-filter");let n=[],c=1,i="ALL";const d=()=>{const u=r.value.trim();u&&(window.location.hash=`/orders/${u.toUpperCase()}`)};t.addEventListener("click",d),r.addEventListener("keydown",u=>{u.key==="Enter"&&d()}),s.addEventListener("change",u=>{i=u.target.value,c=1,p()});function o(){return i==="ALL"?n:i==="Returned"?n.filter(u=>u.status==="Returned"||u.status==="Return Requested"):n.filter(u=>u.status===i)}function p(){const u=o(),L=u.length,S=Math.ceil(L/lt)||1;if(c>S&&(c=S),c<1&&(c=1),L===0){a.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <h3>No orders found</h3>
          <p>${i!=="ALL"?`No orders with status "${i}".`:"When you place orders, they'll appear here."}</p>
          ${i!=="ALL"?'<button class="btn btn-secondary" style="margin-top:var(--space-4);" id="reset-filter-btn">Show All Orders</button>':'<a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Start Shopping</a>'}
        </div>`;const x=a.querySelector("#reset-filter-btn");x&&x.addEventListener("click",()=>{s.value="ALL",i="ALL",p()});return}const $=(c-1)*lt,y=Math.min($+lt,L),R=u.slice($,y);a.innerHTML=`
      <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);flex-wrap:wrap;gap:var(--space-2);">
        <span class="text-secondary text-sm">
          Showing <strong>${$+1}–${y}</strong> of <strong>${L}</strong> orders
        </span>
        <span class="badge badge-neutral">Page ${c} of ${S}</span>
      </div>

      <div class="orders-list">
        ${R.map(x=>ir(x)).join("")}
      </div>

      ${S>1?`
        <div class="pagination flex items-center justify-center gap-2" style="margin-top:var(--space-8);flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="prev-page-btn" ${c===1?"disabled":""}>← Previous</button>
          ${rr(c,S)}
          <button class="btn btn-secondary btn-sm" id="next-page-btn" ${c===S?"disabled":""}>Next →</button>
        </div>`:""}
    `;const I=a.querySelector("#prev-page-btn"),l=a.querySelector("#next-page-btn");I&&I.addEventListener("click",()=>{c>1&&(c--,p(),window.scrollTo({top:0,behavior:"smooth"}))}),l&&l.addEventListener("click",()=>{c<S&&(c++,p(),window.scrollTo({top:0,behavior:"smooth"}))}),a.querySelectorAll(".page-num-btn").forEach(x=>{x.addEventListener("click",f=>{const v=parseInt(f.target.dataset.page,10);v&&v!==c&&(c=v,p(),window.scrollTo({top:0,behavior:"smooth"}))})})}try{const u=te();let L=[];if(u&&u.customer_id)try{L=await Qa(u.customer_id)}catch{L=await We()}else try{L=await We()}catch{L=(await Promise.allSettled(ar.map(y=>He(y)))).filter(y=>y.status==="fulfilled").map(y=>y.value)}n=(L||[]).sort((S,$)=>new Date($.order_date)-new Date(S.order_date)),p()}catch(u){a.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load orders</h3>
        <p>${u.message}</p>
        <button class="btn btn-primary" style="margin-top:var(--space-4);" onclick="location.reload()">Try Again</button>
      </div>`}}function rr(e,a){let r="";for(let t=1;t<=a;t++)t===1||t===a||t>=e-1&&t<=e+1?r+=`<button class="btn btn-sm ${t===e?"btn-primary":"btn-secondary"} page-num-btn" data-page="${t}">${t}</button>`:(t===e-2||t===e+2)&&(r+='<span class="text-secondary" style="padding:0 0.3rem;">...</span>');return r}function ir(e){const a=nr(e.status),r=new Date(e.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});return`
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
          <span style="font-size:1.5rem;">${or(e.product_name)}</span>
          <div>
            <strong>${e.product_name}</strong>
            <div class="text-secondary text-sm">Qty: ${e.quantity} • ${r}</div>
          </div>
        </div>
        <div class="order-amount">
          <span class="text-secondary text-sm">Amount</span>
          <strong>₹${e.amount.toLocaleString("en-IN")}</strong>
        </div>
      </div>
      <div class="order-card-footer">
        <span class="text-secondary text-sm">${e.expected_delivery||""}</span>
        <span class="btn btn-ghost btn-sm">View Details →</span>
      </div>
    </div>`}function nr(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function or(e){if(!e)return"📦";const a=e.toLowerCase();return a.includes("headphone")||a.includes("watch")||a.includes("smart")?"🎧":a.includes("shoe")||a.includes("running")?"👟":a.includes("shirt")||a.includes("cotton")?"👔":a.includes("bottle")||a.includes("pillow")?"🏠":"📦"}const cr=["Order Placed","Confirmed","Packed","Shipped","Out for Delivery","Delivered"];async function lr(e,a){var t;const r=(t=a.id)==null?void 0:t.toUpperCase();if(!W()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your orders and account information.</p>
            <a href="#/login?redirect=/orders/${r}" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Checking your order...</p></div>
      </div>
    </div>`;try{const s=await He(r);pa(e,s)}catch(s){const n=s.status===403||s.message&&s.message.includes("Access denied");e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <a href="#/orders" class="back-link">&larr; Back to Orders</a>
          <div class="empty-state" style="min-height:50vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>${n?"Order Access Restricted":"Order not found"}</h3>
            <p>${n?"You can only view orders associated with your account.":s.message||"Order not found."}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">View My Orders</a>
          </div>
        </div>
      </div>`}}function pa(e,a){var o,p;const r=dr(a.status),t=["Pending","Processing","Order Placed","Confirmed","Preparing to Ship","Packed"].includes(a.status),s=a.status==="Delivered",n=new Date(a.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}),c=pr(a.status),i=a.items&&a.items.length>0?a.items:[{product_id:a.product_id,product_name:a.product_name,quantity:a.quantity,unit_price:a.amount/Math.max(1,a.quantity),line_total:a.amount}],d=a.shipping_address||null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <a href="#/orders" class="back-link">&larr; Back to Orders</a>

        <div class="order-detail-header">
          <div>
            <h1>Order ${a.order_id}</h1>
            <p class="text-secondary">Placed on ${n}</p>
          </div>
          <span class="badge ${r.badge}" style="font-size:var(--font-sm);padding:8px 16px;">${r.icon} ${a.status}</span>
        </div>

        <!-- Timeline -->
        <div class="card" style="margin-bottom:var(--space-6);">
          <h3 style="margin-bottom:var(--space-6);">Order Timeline</h3>
          <div class="order-timeline">
            ${cr.map((u,L)=>{const S=L<=c,$=L===c,y=a.status==="Cancelled";return a.status==="Returned"||a.status,y&&L>0?L===1?`
                  <div class="timeline-step cancelled">
                    <div class="timeline-dot cancelled"></div>
                    <div class="timeline-label">
                      <strong>Cancelled</strong>
                      <span>Order has been cancelled</span>
                    </div>
                  </div>`:"":`
                <div class="timeline-step ${S?"complete":""} ${$?"current":""}">
                  <div class="timeline-dot ${S?"complete":""} ${$?"current":""}"></div>
                  <div class="timeline-label">
                    <strong>${u}</strong>
                    ${$?'<span class="text-primary" style="font-size:0.75rem;">Current</span>':""}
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
              ${i.map(u=>`
                <div class="detail-row">
                  <a href="#/products/${u.product_id}"><strong>${u.product_name}</strong> <span class="text-secondary text-sm">× ${u.quantity}</span></a>
                  <strong>₹${Number(u.line_total).toLocaleString("en-IN")}</strong>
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
                <span>${(a.payment_method||"cod").toUpperCase()} • <span class="badge ${a.payment_status==="Paid"?"badge-success":"badge-neutral"}">${a.payment_status||"Pending"}</span></span>
              </div>
              ${a.courier_name||a.tracking_number?`
                <div class="detail-row">
                  <span>Tracking</span>
                  <span>${a.courier_name||"Courier"} ${a.tracking_number?`• #${a.tracking_number}`:""}</span>
                </div>`:""}
              ${d&&d.address_line1?`
                <div class="detail-row" style="align-items:flex-start;">
                  <span>Shipping To</span>
                  <span style="text-align:right;max-width:260px;">${d.full_name||""}, ${d.address_line1}, ${d.city||""}, ${d.state||""} ${d.pincode||""}</span>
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
    </div>`,(o=e.querySelector("#cancel-order-btn"))==null||o.addEventListener("click",async()=>{if(await Ye({title:`Cancel Order ${a.order_id}?`,message:`Are you sure you want to cancel order ${a.order_id}? Any charged amount will be refunded within 3-5 business days.`,confirmText:"Yes, Cancel Order",type:"danger"}))try{const L=await aa(a.order_id);C(L.message||"Order cancelled successfully","success");const S=await He(a.order_id);pa(e,S)}catch(L){C(L.message||"Failed to cancel order","error")}}),(p=e.querySelector("#ask-ai-order"))==null||p.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))})}function dr(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function pr(e){return{Pending:0,"Order Placed":0,Processing:0,Confirmed:1,Packed:2,Shipped:3,"Out for Delivery":4,Delivered:5}[e]??-1}async function ur(e){if(!W()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view return eligibility and refund details.</p>
            <a href="#/login?redirect=/returns" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}const a=window.location.hash,r=a.indexOf("?"),t=r!==-1?new URLSearchParams(a.slice(r)):new URLSearchParams,s=t.get("order")||"",n=t.get("action")||"";e.innerHTML=`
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
                <input type="text" id="refund-order-id" class="form-input" placeholder="e.g. ORD1004" value="${n==="refund"?s:""}" style="max-width:250px;">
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
    </div>`;let c="";e.querySelector("#check-eligibility-btn").addEventListener("click",async()=>{const i=e.querySelector("#return-order-id").value.trim().toUpperCase();if(!i){C("Please enter an Order ID","warning");return}c=i;const d=e.querySelector("#eligibility-result"),o=e.querySelector("#return-step-2"),p=e.querySelector("#return-step-3"),u=e.querySelector("#return-result");o.style.display="block",p.style.display="none",u.style.display="none",d.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking eligibility...</span></div>';try{const L=await sa(i);L.eligible?(d.innerHTML=`
          <div class="eligibility-card eligible">
            <span class="badge badge-success">✅ Eligible for Return</span>
            <p style="margin-top:var(--space-2);">${L.reason}</p>
            ${L.days_since_delivery!==null?`<p class="text-secondary text-sm">Days since delivery: ${L.days_since_delivery}</p>`:""}
          </div>`,p.style.display="block"):d.innerHTML=`
          <div class="eligibility-card ineligible">
            <span class="badge badge-error">❌ Not Eligible</span>
            <p style="margin-top:var(--space-2);">${L.reason}</p>
          </div>`}catch(L){d.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${L.message}</p></div>`}}),e.querySelector("#submit-return-btn").addEventListener("click",async()=>{const i=e.querySelector("#return-reason").value.trim();if(!i){C("Please enter a reason for return","warning");return}if(!await Ye({title:"Create Return Request?",message:`Are you sure you want to create a return request for order ${c}?`,confirmText:"Yes, Submit Return",type:"primary"}))return;const o=e.querySelector("#return-result");o.style.display="block",o.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Submitting return request...</span></div>';try{const p=await ra(c,i);e.querySelector("#return-reason").value="",o.innerHTML=`
        <div class="return-success-card card card-elevated" style="margin-top:var(--space-4);">
          <span style="font-size:2rem;">🎉</span>
          <h3>Return Request Submitted!</h3>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Return ID</span><strong>${p.return_id}</strong></div>
            <div class="detail-row"><span>Order</span><span>${p.order_id}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${p.status}</span></div>
            <div class="detail-row"><span>Reason</span><span>${p.reason}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${p.message}</p>
        </div>`,C("Return request submitted successfully!","success")}catch(p){o.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${p.message}</p></div>`,C(p.message||"Failed to create return","error")}}),e.querySelector("#check-refund-btn").addEventListener("click",async()=>{const i=e.querySelector("#refund-order-id").value.trim().toUpperCase();if(!i){C("Please enter an Order ID","warning");return}const d=e.querySelector("#refund-result");d.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking refund status...</span></div>';try{const o=await ia(i);d.innerHTML=`
        <div class="refund-card card card-elevated">
          <div class="flex items-center gap-3" style="margin-bottom:var(--space-3);">
            <span style="font-size:1.5rem;">💰</span>
            <h4>Refund Status</h4>
          </div>
          <div class="detail-rows">
            <div class="detail-row"><span>Refund ID</span><strong>${o.refund_id}</strong></div>
            <div class="detail-row"><span>Amount</span><strong>₹${o.amount.toLocaleString("en-IN")}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-primary">${o.refund_status}</span></div>
            <div class="detail-row"><span>Expected</span><span>${o.expected_date||"N/A"}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${o.message}</p>
        </div>`}catch(o){d.innerHTML=`<div class="eligibility-card ineligible"><p>${o.message}</p></div>`}}),e.querySelector("#return-ai-btn").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),s&&n!=="refund"&&e.querySelector("#check-eligibility-btn").click(),s&&n==="refund"&&e.querySelector("#check-refund-btn").click()}async function mr(e){var a,r,t,s;if(!W()){e.innerHTML=`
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
              <input type="text" id="ticket-customer-id" class="form-input" placeholder="e.g. CUST101" value="${((a=te())==null?void 0:a.customer_id)||""}">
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
    </div>`,(r=e.querySelector("#scroll-to-ticket"))==null||r.addEventListener("click",()=>{var n;(n=e.querySelector("#ticket-create-section"))==null||n.scrollIntoView({behavior:"smooth"})}),(t=e.querySelector("#scroll-to-check"))==null||t.addEventListener("click",()=>{var n;(n=e.querySelector("#ticket-check-section"))==null||n.scrollIntoView({behavior:"smooth"})}),(s=e.querySelector("#open-ai-support"))==null||s.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),e.querySelector("#create-ticket-btn").addEventListener("click",async()=>{const n=e.querySelector("#ticket-customer-id").value.trim(),c=e.querySelector("#ticket-category").value,i=e.querySelector("#ticket-order-id").value.trim(),d=e.querySelector("#ticket-description").value.trim(),o=e.querySelector("#ticket-priority").value,p=e.querySelector("#ticket-create-result");if(!n||!d){C("Please fill Customer ID and Description","warning");return}p.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Creating ticket...</span></div>';try{const u=await na({customerId:n,description:d,category:c||void 0,priority:o,orderId:i||void 0});e.querySelector("#ticket-description").value="";const L=e.querySelector("#ticket-order-id");L&&(L.value=""),p.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>✅ Ticket Created</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket ID</span><strong>${u.ticket_id}</strong></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${u.priority}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${u.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${u.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${u.message}</p>
        </div>`,C("Support ticket created!","success")}catch(u){p.innerHTML=`<div class="eligibility-card ineligible"><p>${u.message}</p></div>`,C(u.message||"Failed to create ticket","error")}}),e.querySelector("#check-ticket-btn").addEventListener("click",async()=>{const n=e.querySelector("#check-ticket-id").value.trim();if(!n){C("Please enter a Ticket ID","warning");return}const c=e.querySelector("#ticket-check-result");c.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Loading ticket...</span></div>';try{const i=await oa(n),d=i.status==="Escalated"?"badge-warning":i.status==="Resolved"?"badge-success":"badge-primary";c.innerHTML=`
        <div class="card card-elevated">
          <div class="detail-rows">
            <div class="detail-row"><span>Ticket</span><strong>${i.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge ${d}">${i.status}</span></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${i.priority}</span></div>
            <div class="detail-row"><span>Category</span><span>${i.category}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${i.assigned_to}</span></div>
            <div class="detail-row"><span>Description</span><span class="text-sm">${i.description}</span></div>
            ${i.reason_for_escalation?`<div class="detail-row"><span>Escalation Reason</span><span class="text-sm">${i.reason_for_escalation}</span></div>`:""}
          </div>
        </div>`}catch(i){c.innerHTML=`<div class="eligibility-card ineligible"><p>${i.message}</p></div>`}}),e.querySelector("#escalate-btn").addEventListener("click",async()=>{const n=e.querySelector("#escalate-ticket-id").value.trim();if(!n){C("Please enter a Ticket ID","warning");return}if(!await Ye({title:"Escalate to Human Support?",message:`This will escalate ticket ${n} to a Tier 2 Human Support Agent. Continue?`,confirmText:"Yes, Escalate",type:"primary"}))return;const i=e.querySelector("#escalate-result");i.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Escalating...</span></div>';try{const d=await ca(n);i.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>👨‍💼 Ticket Escalated</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket</span><strong>${d.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-warning">${d.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${d.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${d.message}</p>
        </div>`,C("Ticket escalated to human support","success")}catch(d){i.innerHTML=`<div class="eligibility-card ineligible"><p>${d.message}</p></div>`,C(d.message||"Failed to escalate","error")}})}async function vr(e){const a=te();if(!W()||!a){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your account profile and saved addresses.</p>
            <a href="#/login?redirect=/profile" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}const r=!!oe();let t=a,s=[],n=0;if(e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:880px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading profile...</p></div>
      </div>
    </div>`,r)try{const[i,d,o]=await Promise.all([Ha(),Pe().catch(()=>[]),We().catch(()=>[])]);t=i,At(i),s=d||[],n=Array.isArray(o)?o.length:0}catch{}else try{const i=await We();n=Array.isArray(i)?i.length:0}catch{n=0}function c(){var o,p,u,L;const i=(t.role||"customer").toLowerCase()==="admin"?"Administrator":"Verified Customer";e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:900px;">
          <div class="page-header flex items-center justify-between" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h1>My Account</h1>
              <p class="text-secondary text-sm">Manage your profile details, saved delivery addresses, and orders.</p>
            </div>
            ${Je()?'<a href="#/admin" class="btn btn-primary" id="profile-admin-btn">Open Admin Dashboard →</a>':""}
          </div>

          <div class="profile-grid">
            <!-- Account Overview + Edit Form -->
            <section class="card">
              <div class="profile-header">
                <div class="profile-avatar">
                  <span>${ae((t.name||"?").charAt(0).toUpperCase())}</span>
                </div>
                <div>
                  <h2 id="profile-display-name">${ae(t.name)}</h2>
                  <div class="flex items-center gap-2" style="margin-top:var(--space-1);flex-wrap:wrap;">
                    <span class="badge badge-primary">${ae(t.customer_id)}</span>
                    <span class="badge ${Je()?"badge-warning":"badge-accent"}">${i}</span>
                    <span class="badge badge-neutral">${n} Orders</span>
                  </div>
                </div>
              </div>

              <div class="divider"></div>

              <form id="profile-update-form" style="margin-top:var(--space-4);">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label" for="prof-name">Full Name</label>
                    <input type="text" id="prof-name" class="form-input" value="${Ie(t.name)}" required minlength="2" ${r?"":"disabled"}>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="prof-phone">Mobile Number</label>
                    <input type="tel" id="prof-phone" class="form-input" value="${Ie(t.phone||"")}" required minlength="10" ${r?"":"disabled"}>
                  </div>
                </div>
                <div class="form-group" style="margin-top:var(--space-3);">
                  <label class="form-label">Email Address</label>
                  <input type="email" class="form-input" value="${Ie(t.email||"")}" disabled>
                </div>
                ${r?'<button type="submit" class="btn btn-primary" id="save-profile-btn" style="margin-top:var(--space-4);">Save Profile Changes</button>':'<p class="text-secondary text-sm" style="margin-top:var(--space-3);">Sign in via password to edit your profile and manage saved addresses.</p>'}
              </form>
            </section>

            <!-- Address Book -->
            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h3>Saved Delivery Addresses</h3>
                ${r?'<button type="button" class="btn btn-outline btn-sm" id="toggle-add-addr-btn">+ Add Address</button>':""}
              </div>

              ${r?`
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
                      <input type="text" id="addr-name" class="form-input" value="${Ie(t.name)}" required>
                    </div>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">Phone (10 digits) *</label>
                      <input type="tel" id="addr-phone" class="form-input" value="${Ie(t.phone||"")}" required>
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
                  ${s.length===0?'<p class="text-secondary text-sm">No saved addresses yet. Add one above for faster checkout.</p>':s.map(S=>`
                      <div class="address-card ${S.is_default?"default":""}" data-addr-id="${S.address_id}">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="badge badge-neutral">${ae(S.label)}</span>
                            <strong>${ae(S.full_name)}</strong>
                            ${S.is_default?'<span class="badge badge-success">Default</span>':""}
                          </div>
                          <div class="flex gap-2">
                            ${S.is_default?"":`<button type="button" class="btn btn-ghost btn-sm set-default-addr" data-id="${S.address_id}">Make Default</button>`}
                            <button type="button" class="btn btn-ghost btn-sm delete-addr-btn" style="color:var(--color-error);" data-id="${S.address_id}">Delete</button>
                          </div>
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:6px;">
                          ${ae(S.address_line1)}${S.address_line2?`, ${ae(S.address_line2)}`:""},
                          ${ae(S.city)}, ${ae(S.state)} — <strong>${ae(S.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Phone: ${ae(S.phone)}</p>
                      </div>
                    `).join("")}
                </div>
              `:'<p class="text-secondary text-sm">Address book requires a signed-in JWT session.</p>'}
            </section>
          </div>

          <!-- Quick Links -->
          <div class="profile-links-grid" style="margin-top:var(--space-6);">
            <a href="#/orders" class="card card-hover profile-link">
              <span>📦</span>
              <strong>My Orders (${n})</strong>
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
      </div>`,(o=e.querySelector("#profile-update-form"))==null||o.addEventListener("submit",async S=>{if(S.preventDefault(),!r)return;const $=e.querySelector("#prof-name").value.trim(),y=e.querySelector("#prof-phone").value.trim(),R=e.querySelector("#save-profile-btn");R.disabled=!0;try{const I=await Fa({name:$,phone:y});t=I,At(I),C("Profile updated successfully","success"),c()}catch(I){C(I.message||"Failed to update profile","error"),R.disabled=!1}});const d=e.querySelector("#add-address-form");(p=e.querySelector("#toggle-add-addr-btn"))==null||p.addEventListener("click",()=>{d.style.display=d.style.display==="none"?"block":"none"}),(u=e.querySelector("#cancel-add-addr-btn"))==null||u.addEventListener("click",()=>{d.style.display="none"}),d==null||d.addEventListener("submit",async S=>{S.preventDefault();const $=e.querySelector("#save-address-btn");$.disabled=!0;try{await ea({label:e.querySelector("#addr-label").value,full_name:e.querySelector("#addr-name").value.trim(),phone:e.querySelector("#addr-phone").value.trim(),address_line1:e.querySelector("#addr-line1").value.trim(),city:e.querySelector("#addr-city").value.trim(),state:e.querySelector("#addr-state").value.trim(),pincode:e.querySelector("#addr-pin").value.trim(),is_default:e.querySelector("#addr-default").checked}),s=await Pe(),C("Delivery address saved","success"),c()}catch(y){C(y.message||"Invalid address details","error"),$.disabled=!1}}),e.querySelectorAll(".set-default-addr").forEach(S=>{S.addEventListener("click",async()=>{try{await Ba(S.dataset.id,{is_default:!0}),s=await Pe(),C("Default delivery address updated","success"),c()}catch($){C($.message||"Failed to update default address","error")}})}),e.querySelectorAll(".delete-addr-btn").forEach(S=>{S.addEventListener("click",async()=>{try{await ja(S.dataset.id),s=await Pe(),C("Address removed","info"),c()}catch($){C($.message||"Failed to delete address","error")}})}),(L=e.querySelector("#logout-btn"))==null||L.addEventListener("click",async()=>{if(r)try{await Na()}catch{}_a(),gt(),C("Logged out successfully","info"),window.location.hash="/login"})}c()}function ae(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ie(e){return String(e||"").replace(/"/g,"&quot;")}const gr=[{id:"CUST101",identifier:"mahendra.gurjar@shopsathi.ai",name:"Mahendra Gurjar",roleLabel:"Customer",hint:"ShopSathi@123"},{id:"CUST102",identifier:"admin@shopsathi.ai",name:"ShopSathi Admin",roleLabel:"Admin",hint:"Admin@123"},{id:"CUST103",identifier:"hr@shopsathi.ai",name:"ShopSathi HR",roleLabel:"Operations",hint:"ShopSathi@123"}];async function hr(e){var $;const a=window.location.hash,r=a.indexOf("?"),t=r!==-1?new URLSearchParams(a.slice(r)):new URLSearchParams,s=t.get("redirect")||null,n=t.get("mode")==="register"?"register":"login";e.innerHTML=`
    <div class="page-content">
      <div class="login-page">
        <div class="login-card card card-elevated">
          <div class="text-center" style="margin-bottom:var(--space-5);">
            ${mt(170)}
            <p class="text-secondary text-sm" style="margin-top:var(--space-2);">Smart Shopping. Better Choices.</p>
          </div>

          <!-- Auth Tabs -->
          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${n==="login"?"active":""}" data-tab="login" id="tab-login">Sign In</button>
            <button type="button" class="auth-tab ${n==="register"?"active":""}" data-tab="register" id="tab-register">Create Account</button>
          </div>

          <!-- Sign In Form -->
          <form id="login-form" style="display:${n==="login"?"block":"none"};">
            <div class="form-group">
              <label class="form-label" for="login-identifier">Email or Customer ID</label>
              <input type="text" id="login-identifier" class="form-input" placeholder="e.g. mahendra.gurjar@shopsathi.ai or CUST101" required autocomplete="username">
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
          <form id="register-form" style="display:${n==="register"?"block":"none"};">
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
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <span class="text-secondary text-sm" style="font-weight:600;">Quick Demo Sign-In (JWT)</span>
              <button type="button" class="btn btn-ghost btn-sm" id="guest-browse-btn">Browse as Guest</button>
            </div>
            <div class="login-customers">
              ${gr.map(y=>`
                <button type="button" class="login-customer-btn card card-hover" data-ident="${jt(y.identifier)}" data-pw="${jt(y.hint)}">
                  <div class="profile-avatar" style="width:38px;height:38px;font-size:0.95rem;">
                    <span>${y.name.charAt(0)}</span>
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div class="flex items-center justify-between gap-2">
                      <strong style="font-size:0.9rem;">${y.name}</strong>
                      <span class="badge ${y.roleLabel==="Admin"?"badge-warning":"badge-primary"}" style="font-size:0.68rem;">${y.roleLabel}</span>
                    </div>
                    <span class="text-secondary" style="font-size:0.75rem;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${y.id} • ${y.identifier}</span>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>`;const c=e.querySelector("#tab-login"),i=e.querySelector("#tab-register"),d=e.querySelector("#login-form"),o=e.querySelector("#register-form"),p=e.querySelector("#login-error"),u=e.querySelector("#register-error");function L(y){c.classList.toggle("active",y==="login"),i.classList.toggle("active",y==="register"),d.style.display=y==="login"?"block":"none",o.style.display=y==="register"?"block":"none",p.style.display="none",u.style.display="none"}c==null||c.addEventListener("click",()=>L("login")),i==null||i.addEventListener("click",()=>L("register"));async function S(y,R="Welcome back"){const I=ee();if(La(y.access_token,y.customer),I.length>0)try{const l=await ht(I.map(x=>({product_id:x.product_id,quantity:x.quantity})));me(l)}catch{}C(`${R}, ${y.customer.name}!`,"success"),s?window.location.hash=s:(y.customer.role||"").toLowerCase()==="admin"?window.location.hash="/admin":window.location.hash="/"}d==null||d.addEventListener("submit",async y=>{y.preventDefault(),p.style.display="none";const R=e.querySelector("#login-identifier").value.trim(),I=e.querySelector("#login-password").value,l=e.querySelector("#login-submit-btn");l.disabled=!0,l.textContent="Signing in...";try{const x=await It({identifier:R,password:I});await S(x,"Welcome back")}catch(x){p.textContent=x.message||"Invalid credentials.",p.style.display="block"}finally{l.disabled=!1,l.textContent="Sign In"}}),o==null||o.addEventListener("submit",async y=>{y.preventDefault(),u.style.display="none";const R=e.querySelector("#reg-name").value.trim(),I=e.querySelector("#reg-email").value.trim(),l=e.querySelector("#reg-phone").value.trim(),x=e.querySelector("#reg-password").value,f=e.querySelector("#register-submit-btn");f.disabled=!0,f.textContent="Creating account...";try{const v=await Da({name:R,email:I,phone:l,password:x});await S(v,"Account created")}catch(v){u.textContent=v.message||"Could not create account.",u.style.display="block"}finally{f.disabled=!1,f.textContent="Create Account"}}),e.querySelectorAll(".login-customer-btn").forEach(y=>{y.addEventListener("click",async()=>{const R=y.dataset.ident,I=y.dataset.pw;y.disabled=!0;try{const l=await It({identifier:R,password:I});await S(l,"Signed in")}catch(l){C(l.message||"Demo login failed","error"),y.disabled=!1}})}),($=e.querySelector("#guest-browse-btn"))==null||$.addEventListener("click",()=>{Ca({customer_id:"CUST105",name:"Guest",role:"Guest User",email:"guest@shopsathi.ai",isGuest:!0}),C("Browsing as Guest","info"),window.location.hash="/products"})}function jt(e){return String(e||"").replace(/"/g,"&quot;")}const Ut={about:{title:"About ShopSathi AI",subtitle:"Smart Shopping. Better Choices.",body:`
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
    `}};async function yr(e,a){const r=(a.slug||"about").toLowerCase(),t=Ut[r]||Ut.about;e.innerHTML=`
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
  `}const Gt=["Pending","Confirmed","Processing","Packed","Shipped","Out for Delivery","Delivered","Cancelled"];async function br(e){if(!W()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Administrator Sign-In Required</h3>
            <p>Please sign in with an administrator account to access the ShopSathi Admin Portal.</p>
            <a href="#/login?redirect=/admin" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}if(!Je()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;" id="admin-forbidden-state">
            <div class="empty-state-icon">⛔</div>
            <h3>403 — Access Denied</h3>
            <p>Your account does not have administrator privileges. Admin actions are protected on the backend.</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Return to Storefront</a>
          </div>
        </div>
      </div>`;return}let a="overview",r=null,t=[];const s={query:"",category:"",lowStockOnly:!1,page:1},n={query:"",status:"ALL",dateFrom:"",dateTo:"",page:1};let c="",i=null,d=!1,o=null,p=null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading Admin Dashboard...</p></div>
      </div>
    </div>`;try{[r,t]=await Promise.all([ce(10),Ya().catch(()=>[])])}catch(l){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load Admin Dashboard</h3>
            <p>${T(l.message)}</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Back Home</a>
          </div>
        </div>
      </div>`;return}async function u(){var l;e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="admin-header">
            <div>
              <span class="badge badge-primary" style="margin-bottom:6px;">Admin Portal</span>
              <h1>ShopSathi Control Center</h1>
              <p class="text-secondary text-sm">Real-time database metrics, inventory control, order fulfillment &amp; customer management.</p>
            </div>
            <div class="flex gap-2">
              <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn">Refresh Data</button>
              <a href="#/products" class="btn btn-ghost btn-sm">View Storefront →</a>
            </div>
          </div>

          <!-- KPI Metrics Cards -->
          <section class="admin-kpi-grid" id="admin-kpi-grid">
            <div class="card admin-kpi-card">
              <span class="kpi-label">Total Revenue</span>
              <strong class="kpi-value">₹${Number(r.total_revenue||0).toLocaleString("en-IN")}</strong>
              <span class="kpi-sub">Excluding cancelled/returned</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Total Orders</span>
              <strong class="kpi-value">${r.total_orders}</strong>
              <span class="kpi-sub">${r.pending_orders} pending • ${r.delivered_orders} delivered</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Catalog Products</span>
              <strong class="kpi-value">${r.total_products}</strong>
              <span class="kpi-sub">${r.active_products} active SKUs</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Registered Customers</span>
              <strong class="kpi-value">${r.total_customers}</strong>
              <span class="kpi-sub">${r.active_customers} active accounts</span>
            </div>
            <div class="card admin-kpi-card ${r.low_stock_count>0?"kpi-alert":""}">
              <span class="kpi-label">Low-Stock Alerts (&le;${r.low_stock_threshold})</span>
              <strong class="kpi-value">${r.low_stock_count}</strong>
              <span class="kpi-sub">Active items needing restock</span>
            </div>
          </section>

          <!-- Navigation Tabs -->
          <div class="admin-tabs" role="tablist">
            <button type="button" class="admin-tab ${a==="overview"?"active":""}" data-tab="overview">Overview</button>
            <button type="button" class="admin-tab ${a==="products"?"active":""}" data-tab="products">Products &amp; Inventory</button>
            <button type="button" class="admin-tab ${a==="orders"?"active":""}" data-tab="orders">Orders (${r.total_orders})</button>
            <button type="button" class="admin-tab ${a==="customers"?"active":""}" data-tab="customers">Customers (${r.total_customers})</button>
            <button type="button" class="admin-tab ${a==="ai-insights"?"active":""}" data-tab="ai-insights">AI Insights</button>
          </div>

          <div id="admin-tab-body"></div>
        </div>
      </div>`,(l=e.querySelector("#admin-refresh-btn"))==null||l.addEventListener("click",async()=>{r=await ce(10),await u(),C("Dashboard metrics refreshed","info")}),e.querySelectorAll(".admin-tab").forEach(x=>{x.addEventListener("click",async()=>{a=x.dataset.tab,e.querySelectorAll(".admin-tab").forEach(f=>f.classList.toggle("active",f.dataset.tab===a)),await L()})}),await L()}async function L(){const l=e.querySelector("#admin-tab-body");l&&(l.innerHTML='<div class="loading-container" style="padding:var(--space-8);"><div class="spinner"></div></div>',a==="overview"?await S(l):a==="products"?await $(l):a==="orders"?await y(l):a==="customers"?await R(l):a==="ai-insights"&&await I(l))}async function S(l){const x=Object.entries(r.status_breakdown||{});l.innerHTML=`
      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Order Status Breakdown</h3>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${x.map(([f,v])=>`
              <div class="status-stat-pill">
                <span>${T(f)}</span>
                <strong>${v}</strong>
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
                ${(r.recent_orders||[]).map(f=>`
                  <tr>
                    <td><strong>${T(f.order_id)}</strong></td>
                    <td>${T(f.customer_id)}</td>
                    <td>₹${Number(f.amount).toLocaleString("en-IN")}</td>
                    <td><span class="badge badge-neutral">${T(f.status)}</span></td>
                    <td><button type="button" class="btn btn-ghost btn-sm quick-manage-order" data-id="${f.order_id}">Manage</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Low-Stock Inventory (&le; ${r.low_stock_threshold} units)</h3>
          ${r.low_stock_products.length===0?'<p class="text-secondary text-sm">All active products are well stocked.</p>':`<div class="admin-table-wrap">
                <table class="admin-table">
                  <thead><tr><th>Product</th><th>Stock</th><th>Quick Restock</th></tr></thead>
                  <tbody>
                    ${r.low_stock_products.map(f=>`
                      <tr>
                        <td>
                          <strong>${T(f.name)}</strong>
                          <div class="text-secondary" style="font-size:0.75rem;">${f.product_id} • ${T(se(f.category))}</div>
                        </td>
                        <td><span class="badge ${f.stock<=0?"badge-error":"badge-warning"}">${f.stock}</span></td>
                        <td>
                          <div class="flex gap-1">
                            <input type="number" min="0" value="${f.stock}" class="form-input admin-stock-input" data-pid="${f.product_id}" style="width:70px;padding:4px 8px;">
                            <button type="button" class="btn btn-primary btn-sm save-quick-stock" data-pid="${f.product_id}">Save</button>
                          </div>
                        </td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`,l.querySelectorAll(".quick-manage-order").forEach(f=>{f.addEventListener("click",async()=>{n.query=f.dataset.id,a="orders",await u()})}),l.querySelectorAll(".save-quick-stock").forEach(f=>{f.addEventListener("click",async()=>{const v=f.dataset.pid,g=l.querySelector(`.admin-stock-input[data-pid="${v}"]`),w=parseInt(g==null?void 0:g.value,10);if(isNaN(w)||w<0){C("Stock must be >= 0","warning");return}try{await Mt(v,w),r=await ce(10),C(`Stock for ${v} updated to ${w}`,"success"),await u()}catch(N){C(N.message||"Failed to update stock","error")}})})}async function $(l){var g,w,N,h,M,H,E,q;let x;try{x=await Za(s)}catch(m){l.innerHTML=`<div class="card"><p class="text-secondary">${T(m.message)}</p></div>`;return}const f=t.length>0?t:[{name:"Electronics",display_name:"Electronics"},{name:"Fashion",display_name:"Fashion"},{name:"Footwear",display_name:"Footwear"},{name:"Home",display_name:"Home & Kitchen"},{name:"Beauty & Personal Care",display_name:"Beauty & Personal Care"},{name:"Sports & Fitness",display_name:"Sports & Fitness"}];l.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-prod-search" class="form-input" value="${X(s.query)}" placeholder="Search product ID, name, brand..." style="max-width:260px;">
            <select id="admin-prod-cat" class="form-input" style="max-width:200px;">
              <option value="">All Categories</option>
              ${f.map(m=>`<option value="${X(m.name)}" ${s.category===m.name?"selected":""}>${T(m.display_name)}</option>`).join("")}
            </select>
            <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
              <input type="checkbox" id="admin-prod-lowstock" ${s.lowStockOnly?"checked":""}> Low Stock (&le;10)
            </label>
          </div>
          <button type="button" class="btn btn-primary" id="admin-toggle-add-prod">${d?"Close Form":"+ Add Product"}</button>
        </div>

        <!-- Add or Edit Product Form -->
        ${d||i?`
          <form id="admin-product-form" class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <h3 style="margin-bottom:var(--space-4);">${i?`Edit Product (${i.product_id})`:"Add New Catalog Product"}</h3>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" id="ap-name" class="form-input" value="${X((i==null?void 0:i.name)||"")}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select id="ap-category" class="form-input" required>
                  ${f.map(m=>`<option value="${X(m.name)}" ${((i==null?void 0:i.category)||"Electronics")===m.name?"selected":""}>${T(m.display_name)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Brand</label>
                <input type="text" id="ap-brand" class="form-input" value="${X((i==null?void 0:i.brand)||"ShopSathi")}">
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <input type="text" id="ap-subcat" class="form-input" value="${X((i==null?void 0:i.subcategory)||"")}" placeholder="e.g. Headphones">
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Selling Price (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-price" class="form-input" value="${(i==null?void 0:i.price)||""}" required>
              </div>
              <div class="form-group">
                <label class="form-label">MRP (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-mrp" class="form-input" value="${(i==null?void 0:i.mrp)||""}" required>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Stock Quantity *</label>
                <input type="number" min="0" id="ap-stock" class="form-input" value="${(i==null?void 0:i.stock)??25}" required>
              </div>
              <div class="form-group" style="display:flex;align-items:flex-end;gap:16px;padding-bottom:8px;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-returnable" ${(i==null?void 0:i.returnable)??!0?"checked":""}> 7-Day Returnable
                </label>
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-featured" ${i!=null&&i.is_featured?"checked":""}> Featured
                </label>
              </div>
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label">Description</label>
              <textarea id="ap-desc" class="form-input" rows="2">${T((i==null?void 0:i.description)||"")}</textarea>
            </div>
            <div class="flex gap-2" style="margin-top:var(--space-4);">
              <button type="submit" class="btn btn-primary" id="ap-submit-btn">${i?"Save Changes":"Create Product"}</button>
              <button type="button" class="btn btn-ghost" id="ap-cancel-btn">Cancel</button>
            </div>
          </form>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${x.items.length} of ${x.total} products (Page ${x.page}/${x.total_pages})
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
              ${x.items.map(m=>`
                <tr class="${m.is_active?"":"row-inactive"}">
                  <td><strong>${T(m.product_id)}</strong></td>
                  <td>
                    <strong>${T(m.name)}</strong>
                    <div class="text-secondary" style="font-size:0.75rem;">${T(m.brand||"")}</div>
                  </td>
                  <td>${T(se(m.category))}</td>
                  <td>
                    <strong>₹${Number(m.price).toLocaleString("en-IN")}</strong>
                    ${m.mrp&&m.mrp>m.price?`<span class="text-secondary text-sm" style="text-decoration:line-through;margin-left:4px;">₹${Number(m.mrp).toLocaleString("en-IN")}</span>`:""}
                  </td>
                  <td>
                    <div class="flex items-center gap-1">
                      <input type="number" min="0" value="${m.stock}" class="form-input admin-row-stock" data-pid="${m.product_id}" style="width:70px;padding:4px 6px;">
                      <button type="button" class="btn btn-outline btn-sm update-stock-btn" data-pid="${m.product_id}">✓</button>
                    </div>
                  </td>
                  <td><span class="badge ${m.is_active?"badge-success":"badge-error"}">${m.is_active?"Active":"Inactive"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-ghost btn-sm edit-prod-btn" data-prod='${X(JSON.stringify(m))}'>Edit</button>
                      ${m.is_active?`<button type="button" class="btn btn-ghost btn-sm deactivate-prod-btn" style="color:var(--color-error);" data-pid="${m.product_id}">Deactivate</button>`:`<button type="button" class="btn btn-ghost btn-sm reactivate-prod-btn" style="color:var(--color-success);" data-pid="${m.product_id}">Activate</button>`}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${x.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ap-prev-page" ${x.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${x.page} of ${x.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ap-next-page" ${x.page>=x.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let v=null;(g=l.querySelector("#admin-prod-search"))==null||g.addEventListener("input",m=>{clearTimeout(v),v=setTimeout(async()=>{s.query=m.target.value.trim(),s.page=1,await $(l)},250)}),(w=l.querySelector("#admin-prod-cat"))==null||w.addEventListener("change",async m=>{s.category=m.target.value,s.page=1,await $(l)}),(N=l.querySelector("#admin-prod-lowstock"))==null||N.addEventListener("change",async m=>{s.lowStockOnly=m.target.checked,s.page=1,await $(l)}),(h=l.querySelector("#admin-toggle-add-prod"))==null||h.addEventListener("click",async()=>{i=null,d=!d,await $(l)}),(M=l.querySelector("#ap-cancel-btn"))==null||M.addEventListener("click",async()=>{i=null,d=!1,await $(l)}),(H=l.querySelector("#admin-product-form"))==null||H.addEventListener("submit",async m=>{m.preventDefault();const P={name:l.querySelector("#ap-name").value.trim(),category:l.querySelector("#ap-category").value,brand:l.querySelector("#ap-brand").value.trim()||"ShopSathi",subcategory:l.querySelector("#ap-subcat").value.trim()||null,price:parseFloat(l.querySelector("#ap-price").value),mrp:parseFloat(l.querySelector("#ap-mrp").value),stock:parseInt(l.querySelector("#ap-stock").value,10),returnable:l.querySelector("#ap-returnable").checked,is_featured:l.querySelector("#ap-featured").checked,description:l.querySelector("#ap-desc").value.trim()};try{if(i)await Ot(i.product_id,P),C(`Updated ${i.product_id}`,"success");else{const D=await es(P);C(`Created product ${D.product_id}`,"success")}i=null,d=!1,r=await ce(10),await u()}catch(D){C(D.message||"Product save failed","error")}}),l.querySelectorAll(".update-stock-btn").forEach(m=>{m.addEventListener("click",async()=>{var U;const P=m.dataset.pid,D=parseInt((U=l.querySelector(`.admin-row-stock[data-pid="${P}"]`))==null?void 0:U.value,10);if(isNaN(D)||D<0){C("Invalid stock quantity","warning");return}try{await Mt(P,D),r=await ce(10),C(`Stock for ${P} set to ${D}`,"success"),await $(l)}catch(ve){C(ve.message||"Stock update failed","error")}})}),l.querySelectorAll(".edit-prod-btn").forEach(m=>{m.addEventListener("click",async()=>{i=JSON.parse(m.dataset.prod),d=!1,await $(l)})}),l.querySelectorAll(".deactivate-prod-btn").forEach(m=>{m.addEventListener("click",async()=>{const P=m.dataset.pid;try{await ts(P,!1),r=await ce(10),C(`Product ${P} deactivated`,"info"),await $(l)}catch(D){C(D.message||"Deactivation failed","error")}})}),l.querySelectorAll(".reactivate-prod-btn").forEach(m=>{m.addEventListener("click",async()=>{const P=m.dataset.pid;try{await Ot(P,{is_active:!0}),r=await ce(10),C(`Product ${P} activated`,"success"),await $(l)}catch(D){C(D.message||"Activation failed","error")}})}),(E=l.querySelector("#ap-prev-page"))==null||E.addEventListener("click",async()=>{s.page=Math.max(1,s.page-1),await $(l)}),(q=l.querySelector("#ap-next-page"))==null||q.addEventListener("click",async()=>{s.page++,await $(l)})}async function y(l){var v,g,w,N,h,M,H,E,q;let x;try{x=await as(n)}catch(m){l.innerHTML=`<div class="card"><p class="text-secondary">${T(m.message)}</p></div>`;return}l.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-ord-search" class="form-input" value="${X(n.query)}" placeholder="Search Order ID, customer, tracking..." style="max-width:260px;">
            <select id="admin-ord-status" class="form-input" style="max-width:190px;">
              <option value="ALL">All Statuses</option>
              ${Gt.map(m=>`<option value="${m}" ${n.status===m?"selected":""}>${m}</option>`).join("")}
            </select>
            <input type="date" id="admin-ord-from" class="form-input" value="${X(n.dateFrom)}" title="From Date" style="max-width:150px;">
            <input type="date" id="admin-ord-to" class="form-input" value="${X(n.dateTo)}" title="To Date" style="max-width:150px;">
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="admin-ord-reset">Reset</button>
        </div>

        ${o?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-order-inspector">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Manage Order ${T(o.order_id)}</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-ord-inspector">Close</button>
            </div>
            <div class="order-detail-grid">
              <div>
                <p class="text-sm"><strong>Customer:</strong> ${T(o.customer_id)} • <strong>Total:</strong> ₹${Number(o.amount).toLocaleString("en-IN")} (${T((o.payment_method||"cod").toUpperCase())} / ${T(o.payment_status||"Pending")})</p>
                ${o.shipping_address?`
                  <p class="text-secondary text-sm" style="margin-top:4px;">
                    <strong>Shipping:</strong> ${T(o.shipping_address.full_name||"")},
                    ${T(o.shipping_address.address_line1||"")},
                    ${T(o.shipping_address.city||"")} ${T(o.shipping_address.pincode||"")}
                  </p>
                `:""}
              </div>
              <form id="admin-update-order-form" class="flex gap-2" style="flex-wrap:wrap;align-items:flex-end;">
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">New Status</label>
                  <select id="ao-status" class="form-input">
                    ${Gt.map(m=>`<option value="${m}" ${o.status===m?"selected":""}>${m}</option>`).join("")}
                  </select>
                </div>
                <div class="form-group" style="min-width:150px;">
                  <label class="form-label">Courier</label>
                  <input type="text" id="ao-courier" class="form-input" value="${X(o.courier_name||"")}" placeholder="e.g. Delhivery">
                </div>
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">Tracking #</label>
                  <input type="text" id="ao-tracking" class="form-input" value="${X(o.tracking_number||"")}" placeholder="e.g. DL892101">
                </div>
                <button type="submit" class="btn btn-primary" id="ao-save-btn">Update Order</button>
              </form>
            </div>
          </div>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${x.items.length} of ${x.total} orders (Page ${x.page}/${x.total_pages})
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
              ${x.items.map(m=>`
                <tr>
                  <td><strong>${T(m.order_id)}</strong><div class="text-secondary" style="font-size:0.72rem;">${new Date(m.order_date).toLocaleDateString("en-IN")}</div></td>
                  <td>${T(m.customer_id)}</td>
                  <td>${T(m.product_name)} <span class="text-secondary text-sm">(×${m.quantity})</span></td>
                  <td><strong>₹${Number(m.amount).toLocaleString("en-IN")}</strong></td>
                  <td><span class="text-sm">${T((m.payment_method||"cod").toUpperCase())}</span> <span class="badge ${m.payment_status==="Paid"?"badge-success":"badge-neutral"}">${T(m.payment_status||"Pending")}</span></td>
                  <td><span class="badge badge-primary">${T(m.status)}</span></td>
                  <td class="text-sm">${m.tracking_number?`${T(m.courier_name||"")} #${T(m.tracking_number)}`:'<span class="text-secondary">—</span>'}</td>
                  <td><button type="button" class="btn btn-outline btn-sm manage-ord-btn" data-order='${X(JSON.stringify(m))}'>Manage</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${x.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ao-prev-page" ${x.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${x.page} of ${x.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ao-next-page" ${x.page>=x.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let f=null;(v=l.querySelector("#admin-ord-search"))==null||v.addEventListener("input",m=>{clearTimeout(f),f=setTimeout(async()=>{n.query=m.target.value.trim(),n.page=1,await y(l)},250)}),(g=l.querySelector("#admin-ord-status"))==null||g.addEventListener("change",async m=>{n.status=m.target.value,n.page=1,await y(l)}),(w=l.querySelector("#admin-ord-from"))==null||w.addEventListener("change",async m=>{n.dateFrom=m.target.value,n.page=1,await y(l)}),(N=l.querySelector("#admin-ord-to"))==null||N.addEventListener("change",async m=>{n.dateTo=m.target.value,n.page=1,await y(l)}),(h=l.querySelector("#admin-ord-reset"))==null||h.addEventListener("click",async()=>{n.query="",n.status="ALL",n.dateFrom="",n.dateTo="",n.page=1,o=null,await y(l)}),l.querySelectorAll(".manage-ord-btn").forEach(m=>{m.addEventListener("click",async()=>{o=JSON.parse(m.dataset.order),await y(l)})}),(M=l.querySelector("#close-ord-inspector"))==null||M.addEventListener("click",async()=>{o=null,await y(l)}),(H=l.querySelector("#admin-update-order-form"))==null||H.addEventListener("submit",async m=>{if(m.preventDefault(),!!o)try{const P=await ss(o.order_id,{status:l.querySelector("#ao-status").value,courier_name:l.querySelector("#ao-courier").value.trim(),tracking_number:l.querySelector("#ao-tracking").value.trim()});o=P,r=await ce(10),C(`Order ${P.order_id} updated to ${P.status}`,"success"),await y(l)}catch(P){C(P.message||"Status update rejected","error")}}),(E=l.querySelector("#ao-prev-page"))==null||E.addEventListener("click",async()=>{n.page=Math.max(1,n.page-1),await y(l)}),(q=l.querySelector("#ao-next-page"))==null||q.addEventListener("click",async()=>{n.page++,await y(l)})}async function R(l){var v,g;let x=[];try{x=await rs(c)}catch(w){l.innerHTML=`<div class="card"><p class="text-secondary">${T(w.message)}</p></div>`;return}l.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <input type="search" id="admin-cust-search" class="form-input" value="${X(c)}" placeholder="Search customer name, email, phone, ID..." style="max-width:320px;">
        </div>

        ${p?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Order History for ${T(p.customerId)} (${p.orders.length})</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-cust-orders">Close</button>
            </div>
            ${p.orders.length===0?'<p class="text-secondary text-sm">This customer has not placed any orders yet.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead><tr><th>Order ID</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      ${p.orders.map(w=>`
                        <tr>
                          <td><strong>${T(w.order_id)}</strong></td>
                          <td>${T(w.product_name)}</td>
                          <td>₹${Number(w.amount).toLocaleString("en-IN")}</td>
                          <td><span class="badge badge-primary">${T(w.status)}</span></td>
                          <td>${new Date(w.order_date).toLocaleDateString("en-IN")}</td>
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
              ${x.map(w=>`
                <tr class="${w.is_active?"":"row-inactive"}">
                  <td><strong>${T(w.customer_id)}</strong></td>
                  <td><strong>${T(w.name)}</strong></td>
                  <td>
                    <div class="text-sm">${T(w.email)}</div>
                    <div class="text-secondary" style="font-size:0.75rem;">${T(w.phone)}</div>
                  </td>
                  <td><span class="badge ${w.role==="admin"?"badge-warning":"badge-neutral"}">${T(w.role)}</span></td>
                  <td>${w.order_count}</td>
                  <td>₹${Number(w.total_spent).toLocaleString("en-IN")}</td>
                  <td><span class="badge ${w.is_active?"badge-success":"badge-error"}">${w.is_active?"Active":"Disabled"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-outline btn-sm view-cust-orders-btn" data-cid="${w.customer_id}">Orders</button>
                      ${w.customer_id!=="CUST102"?`<button type="button" class="btn btn-ghost btn-sm toggle-cust-status-btn" data-cid="${w.customer_id}" data-next="${!w.is_active}">${w.is_active?"Disable":"Activate"}</button>`:""}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`;let f=null;(v=l.querySelector("#admin-cust-search"))==null||v.addEventListener("input",w=>{clearTimeout(f),f=setTimeout(async()=>{c=w.target.value.trim(),await R(l)},250)}),l.querySelectorAll(".view-cust-orders-btn").forEach(w=>{w.addEventListener("click",async()=>{const N=w.dataset.cid;try{const h=await is(N);p={customerId:N,orders:h},await R(l)}catch(h){C(h.message||"Failed to fetch customer orders","error")}})}),(g=l.querySelector("#close-cust-orders"))==null||g.addEventListener("click",async()=>{p=null,await R(l)}),l.querySelectorAll(".toggle-cust-status-btn").forEach(w=>{w.addEventListener("click",async()=>{const N=w.dataset.cid,h=w.dataset.next==="true";try{await ns(N,h),r=await ce(10),C(`Customer ${N} ${h?"activated":"disabled"}`,"info"),await R(l)}catch(M){C(M.message||"Failed to update customer status","error")}})})}async function I(l){let x;try{x=await hs(!0)}catch(v){l.innerHTML=`<div class="card"><p class="text-secondary">${T(v.message||"Unable to load AI Insights")}</p></div>`;return}const f=x.sales_trend||{};l.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-ai-summary-card">
        <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);flex-wrap:wrap;gap:8px;">
          <h3>AI Executive Store Summary</h3>
          <span class="badge ${x.used_gemini?"badge-primary":"badge-neutral"}">
            ${x.used_gemini?"Gemini Summarized":"Grounded DB Analytics"}
          </span>
        </div>
        <div class="text-sm" style="line-height:1.7;">${T(x.executive_summary).replace(/\n/g,"<br>")}</div>
      </div>

      <div class="admin-kpi-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">7-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(f.revenue_7d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${f.orders_7d||0} non-cancelled order(s)</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">30-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(f.revenue_30d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${f.orders_30d||0} non-cancelled order(s)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Most Purchased Products (Real Orders)</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(x.most_purchased||[]).map(v=>`
                  <tr>
                    <td><strong>${T(v.name)}</strong><div class="text-secondary text-xs">${T(v.product_id)} • ${T(se(v.category))}</div></td>
                    <td><strong>${v.units_sold}</strong></td>
                    <td>₹${Number(v.revenue).toLocaleString("en-IN")}</td>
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
                ${(x.category_demand||[]).map(v=>`
                  <tr>
                    <td><strong>${T(se(v.category))}</strong></td>
                    <td>${v.units_sold}</td>
                    <td>₹${Number(v.revenue).toLocaleString("en-IN")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <h4 style="margin-bottom:var(--space-2);">Most Viewed Products</h4>
          ${(x.most_viewed||[]).length===0?'<p class="text-secondary text-sm">No product detail views recorded yet.</p>':`<ul style="padding-left:18px;font-size:0.85rem;line-height:1.7;">
                ${x.most_viewed.map(v=>`<li><strong>${T(v.name)}</strong> (${T(v.product_id)}) — ${v.views} view(s)</li>`).join("")}
              </ul>`}
        </div>
      </div>`}await u()}function T(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function X(e){return String(e||"").replace(/"/g,"&quot;")}K("/",Js);K("/products",Ks);K("/products/:id",Xs);K("/cart",Qs);K("/wishlist",Ys);K("/checkout",er);K("/order-confirmation/:id",tr);K("/orders",sr);K("/orders/:id",lr);K("/returns",ur);K("/support",mr);K("/profile",vr);K("/login",hr);K("/info/:slug",yr);K("/admin",br);const yt=document.getElementById("app"),fr=Ra();yt.appendChild(fr);const Ze=document.createElement("main");Ze.id="main-content";Ze.setAttribute("role","main");yt.appendChild(Ze);const kr=Ia();yt.appendChild(kr);const wr=zs();document.body.appendChild(wr);$a(Ze);
