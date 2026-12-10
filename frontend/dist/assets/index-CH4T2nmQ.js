(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const p of i.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&t(p)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Me={};let Ie=null;function X(e,a){Me[e]=a}function la(){return(window.location.hash.slice(1)||"/").split("?")[0]}function da(e){if(Me[e])return{handler:Me[e],params:{}};for(const[a,n]of Object.entries(Me)){const t=a.split("/").filter(Boolean),s=e.split("/").filter(Boolean);if(t.length!==s.length)continue;const i={};let p=!0;for(let r=0;r<t.length;r++)if(t[r].startsWith(":"))i[t[r].slice(1)]=s[r];else if(t[r]!==s[r]){p=!1;break}if(p)return{handler:n,params:i}}return null}function pa(e){async function a(){const n=la(),t=da(n);if(Ie&&(Ie(),Ie=null),t){const s=await t.handler(e,t.params);typeof s=="function"&&(Ie=s)}else e.innerHTML=`
        <div class="container page-content">
          <div class="empty-state" style="min-height: 60vh;">
            <div class="empty-state-icon">🔍</div>
            <h3>Page Not Found</h3>
            <p>The page you're looking for doesn't exist.</p>
            <a href="#/" class="btn btn-primary" style="margin-top: var(--space-4);">Go Home</a>
          </div>
        </div>`;window.scrollTo({top:0,behavior:"instant"})}return window.addEventListener("hashchange",a),a(),()=>window.removeEventListener("hashchange",a)}function nt(e=140,a="dark"){const n=a==="light"?"#FFFFFF":"#0F172A",t=a==="light"?"#60A5FA":"#2563EB",s=a==="light"?"#60A5FA":"#2563EB";return`<svg width="${e}" height="${Math.round(e*.3)}" viewBox="0 0 480 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi AI logo">
    <g>
      <rect x="10" y="35" width="50" height="55" rx="8" stroke="${t}" stroke-width="4" fill="none"/>
      <path d="M22 35 C22 20, 48 20, 48 35" stroke="${t}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="58" r="6" fill="#06B6D4"/>
      <path d="M35 48 L35 44" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M35 72 L35 68" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M25 58 L21 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M49 58 L45 58" stroke="#06B6D4" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <text x="75" y="82" font-family="Inter, sans-serif" font-weight="800" font-size="46" fill="${n}">Shop<tspan fill="${s}">Sathi</tspan> <tspan fill="#06B6D4">AI</tspan></text>
  </svg>`}function ua(e=44){return`<svg width="${e}" height="${e}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ShopSathi icon">
    <rect x="8" y="18" width="48" height="38" rx="10" fill="#2563EB"/>
    <path d="M20 18 C20 6, 44 6, 44 18" stroke="#2563EB" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="35" r="7" fill="white"/>
    <path d="M32 24 L32 20" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M32 50 L32 46" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M21 35 L17 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M47 35 L43 35" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24 27 L21.5 24.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 43 L42.5 45.5" stroke="white" stroke-width="2" stroke-linecap="round"/>
  </svg>`}function ve(e=32){return`<svg width="${e}" height="${e}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="9" width="24" height="19" rx="5" fill="#2563EB"/>
    <path d="M10 9 C10 3, 22 3, 22 9" stroke="#2563EB" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="17.5" r="3.5" fill="white"/>
    <line x1="16" y1="12" x2="16" y2="10.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="16" y1="24.5" x2="16" y2="23" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="10.5" y1="17.5" x2="9" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="23" y1="17.5" x2="21.5" y2="17.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`}function Tt(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none"/>
  </svg>`}function Ne(e=24){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>`}const Dt="shopsathi_cart",It="shopsathi_wishlist",ce="shopsathi_current_customer",Ae="shopsathi_auth_token",be="shopsathi_user",tt=new Set;function qe(e){try{return typeof localStorage<"u"?localStorage.getItem(e):null}catch{return null}}function fe(e,a){try{typeof localStorage<"u"&&localStorage.setItem(e,a)}catch{}}function Z(e){try{typeof localStorage<"u"&&localStorage.removeItem(e)}catch{}}function Mt(e){return tt.add(e),()=>tt.delete(e)}function we(e,a){tt.forEach(n=>n(e,a))}function oe(){return qe(Ae)||null}function ae(){try{const e=qe(ce)||qe(be);if(!e)return null;const a=JSON.parse(e);if(!a||!a.customer_id)return Z(ce),Z(be),null;const n=String(a.customer_id).trim().toUpperCase();return{...a,customer_id:n}}catch{return Z(ce),Z(be),null}}function K(){const e=ae();return!(!e||e.customer_id==="CUST105"||e.isGuest)}function He(){const e=ae();return!K()||!e?!1:(e.role||"").toLowerCase()==="admin"&&!!oe()}function ma(e,a){Z(be),e?fe(Ae,e):Z(Ae),a?fe(ce,JSON.stringify(a)):Z(ce),we("user-changed",a)}function va(e){Z(be),e?fe(ce,JSON.stringify(e)):(Z(ce),Z(Ae)),we("user-changed",e)}function wt(e){if(!e)return;const n={...ae()||{},...e};fe(ce,JSON.stringify(n)),we("user-changed",n)}function ga(){Z(Ae),Z(ce),Z(be),we("user-changed",null)}function ee(){try{return JSON.parse(qe(Dt))||[]}catch{return[]}}function Pe(e){fe(Dt,JSON.stringify(e)),we("cart-changed",e)}function pe(e){const n=(Array.isArray(e==null?void 0:e.items)?e.items:[]).map(t=>({product_id:t.product_id,name:t.name,price:t.unit_price,mrp:t.mrp||t.unit_price,brand:t.brand||"ShopSathi",category:t.category,image_url:t.image_url||null,stock:typeof t.available_stock=="number"?t.available_stock:99,quantity:t.quantity}));return Pe(n),n}function it(e){const a=ee().find(n=>n.product_id===e);return a?a.quantity:0}function Nt(e,a=1){const n=ee(),t=n.find(i=>i.product_id===e.product_id),s=typeof e.stock=="number"?e.stock:1/0;if(s<=0)return n;if(t){const i=Math.min(t.quantity+a,s);t.quantity=i,t.stock=typeof e.stock=="number"?e.stock:t.stock,t.image_url=e.image_url||t.image_url,t.brand=e.brand||t.brand,t.mrp=e.mrp||t.mrp}else n.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,description:e.description,image_url:e.image_url||null,stock:typeof e.stock=="number"?e.stock:99,quantity:Math.min(a,s)});return Pe(n),n}function St(e,a){let n=ee();if(a<=0)n=n.filter(t=>t.product_id!==e);else{const t=n.find(s=>s.product_id===e);if(t){const s=typeof t.stock=="number"?t.stock:1/0;t.quantity=Math.min(a,s)}}return Pe(n),n}function ha(e){const a=ee().filter(n=>n.product_id!==e);return Pe(a),a}function rt(){Pe([])}function ya(){return ee().reduce((e,a)=>e+a.quantity,0)}function Ht(){return ee().reduce((e,a)=>e+a.price*a.quantity,0)}function ke(){try{return JSON.parse(qe(It))||[]}catch{return[]}}function Ft(e){fe(It,JSON.stringify(e)),we("wishlist-changed",e)}function jt(e){return ke().some(a=>a.product_id===e)}function Bt(e){const a=ke(),n=a.findIndex(s=>s.product_id===e.product_id);let t=!1;return n>=0?a.splice(n,1):(a.push({product_id:e.product_id,name:e.name,price:e.price,mrp:e.mrp||e.price,brand:e.brand||"ShopSathi",category:e.category,rating:e.rating||4.4,review_count:e.review_count||0,stock:typeof e.stock=="number"?e.stock:0,returnable:e.returnable!==!1,image_url:e.image_url||null}),t=!0),Ft(a),{added:t,wishlist:a}}function $t(e){const a=ke().filter(n=>n.product_id!==e);return Ft(a),a}function ba(){return ke().length}const fa=[{label:"All Products",href:"#/products"},{label:"Electronics",href:"#/products?category=Electronics"},{label:"Fashion",href:"#/products?category=Fashion"},{label:"Footwear",href:"#/products?category=Footwear"},{label:"Home & Kitchen",href:"#/products?category=Home"},{label:"Beauty & Personal Care",href:"#/products?category=Beauty+%26+Personal+Care"},{label:"Sports & Fitness",href:"#/products?category=Sports+%26+Fitness"},{label:"Deals",href:"#/products?sort=discount_desc"},{label:"Best Sellers",href:"#/products?sort=rating_desc"},{label:"Track Order",href:"#/orders"}];function ka(){const e=document.createElement("div");e.className="header-shell";function a(){const i=K(),p=He(),r=ae(),o=i?`${p?'<a href="#/admin" class="btn btn-outline btn-sm header-admin-btn" title="Admin Dashboard">Admin</a>':""}<a href="#/profile" class="header-account-btn" title="Account (${Qe(r==null?void 0:r.name)})">
           <span class="account-avatar-sm">${((r==null?void 0:r.name)||"U").charAt(0).toUpperCase()}</span>
           <span class="account-label-text">${Qe(((r==null?void 0:r.name)||"Account").split(" ")[0])}</span>
         </a>`:'<a href="#/login" class="btn btn-outline btn-sm header-login-btn">Login</a>',m=i?`
        <a href="#/" class="mobile-nav-link">Home</a>
        <a href="#/products" class="mobile-nav-link">All Products</a>
        <a href="#/wishlist" class="mobile-nav-link">Wishlist</a>
        <a href="#/orders" class="mobile-nav-link">My Orders</a>
        <a href="#/returns" class="mobile-nav-link">Returns &amp; Refunds</a>
        <a href="#/support" class="mobile-nav-link">Customer Support</a>
        <a href="#/cart" class="mobile-nav-link">Shopping Cart</a>
        ${p?'<a href="#/admin" class="mobile-nav-link" style="color:var(--color-primary);font-weight:700;">Admin Dashboard</a>':""}
        <a href="#/profile" class="mobile-nav-link">Account (${Qe((r==null?void 0:r.name)||"Profile")})</a>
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
            <span class="header-logo-full">${nt(150,"dark")}</span>
            <span class="header-logo-compact">${ua(34)}</span>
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
            ${fa.map(g=>`
              <a href="${g.href}" class="subnav-link" data-href="${g.href}">${g.label}</a>
            `).join("")}
          </div>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-nav" id="mobile-nav">
          ${m}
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
    `,n()}function n(){var E,T,b;t(),s();const i=e.querySelector("#header-search-form"),p=e.querySelector("#header-search-input"),r=e.querySelector("#header-search-clear"),u=window.location.hash,o=u.indexOf("?");if(o!==-1&&p){const O=new URLSearchParams(u.slice(o)).get("query")||"";O&&(p.value=O,r&&(r.style.display="flex"))}p==null||p.addEventListener("input",()=>{r&&(r.style.display=p.value?"flex":"none")}),r==null||r.addEventListener("click",()=>{p.value="",r.style.display="none",window.location.hash.startsWith("#/products")?window.location.hash="/products":p.focus()}),i==null||i.addEventListener("submit",C=>{C.preventDefault();const O=p.value.trim();O?window.location.hash=`/products?query=${encodeURIComponent(O)}`:window.location.hash="/products"}),(E=e.querySelector("#header-ai-search-btn"))==null||E.addEventListener("click",()=>{const C=p==null?void 0:p.value.trim();window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:C?{mode:"chat",prefill:C}:{mode:"chat"}}))});const m=e.querySelector("#hamburger-btn"),g=e.querySelector("#mobile-nav");m==null||m.addEventListener("click",()=>{const C=m.getAttribute("aria-expanded")==="true";m.setAttribute("aria-expanded",String(!C)),m.classList.toggle("open"),g==null||g.classList.toggle("open")}),g==null||g.querySelectorAll("a").forEach(C=>{C.addEventListener("click",()=>{m==null||m.setAttribute("aria-expanded","false"),m==null||m.classList.remove("open"),g==null||g.classList.remove("open")})});const _=()=>{window.dispatchEvent(new CustomEvent("open-ai-panel")),m==null||m.setAttribute("aria-expanded","false"),m==null||m.classList.remove("open"),g==null||g.classList.remove("open")};(T=e.querySelector("#header-ai-btn"))==null||T.addEventListener("click",_),(b=e.querySelector("#mobile-ai-btn"))==null||b.addEventListener("click",_)}function t(){const i=ya(),p=e.querySelector("#header-cart-badge");p&&(p.textContent=String(i),p.style.display=i>0?"flex":"none");const r=ba(),u=e.querySelector("#header-wishlist-badge");u&&(u.textContent=String(r),u.style.display=r>0?"flex":"none")}function s(){const i=window.location.hash||"#/",p=i.slice(1).split("?")[0]||"/";e.querySelectorAll(".subnav-link").forEach(r=>{const u=r.getAttribute("data-href")||"";r.classList.toggle("active",i===u)}),e.querySelectorAll(".mb-nav-item").forEach(r=>{const u=r.getAttribute("data-mb");r.classList.toggle("active",p===u||u!=="/"&&p.startsWith(u))})}return a(),Mt(i=>{(i==="cart-changed"||i==="wishlist-changed")&&t(),i==="user-changed"&&a()}),window.addEventListener("hashchange",s),e}function Qe(e){return e?String(e).replace(/"/g,"&quot;").replace(/</g,"&lt;"):""}function wa(){const e=document.createElement("footer");return e.className="site-footer",e.innerHTML=`
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${nt(152,"light")}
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
  `,e}const Sa=typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:typeof window<"u"&&window.location.port==="5173"?"/api":"";class Ye extends Error{constructor(a,n,t){super(a),this.status=n,this.data=t}}const at=new Map,$a=6e4;function Se(){at.clear()}let st={endpoint:null,durationMs:0,backendProcessMs:0,fromCache:!1};function xa(){return{...st}}const le="/static/images/fallback-product.svg";function Oe(e){return e||le}function se(e){return e?e==="Home"?"Home & Kitchen":e:""}async function q(e,a={}){const t=(a.method||"GET").toUpperCase()==="GET"&&e.startsWith("/products");if(t&&!a.bypassCache){const m=typeof performance<"u"?performance.now():Date.now(),g=at.get(e);if(g&&Date.now()-g.timestamp<$a){const _=typeof performance<"u"?performance.now():Date.now(),E=parseFloat((_-m).toFixed(3));return st={endpoint:e,durationMs:E,backendProcessMs:0,fromCache:!0},g.data}}const s=`${Sa}${e}`,i=ae(),p=oe(),r={"Content-Type":"application/json",...a.headers};p&&!r.Authorization&&(r.Authorization=`Bearer ${p}`),K()&&i&&i.customer_id&&!r["X-Customer-ID"]&&(r["X-Customer-ID"]=i.customer_id);const u={...a,headers:r};delete u.bypassCache;const o=typeof performance<"u"?performance.now():Date.now();try{const m=await fetch(s,u),g=await m.json().catch(()=>null),_=typeof performance<"u"?performance.now():Date.now(),E=Math.round((_-o)*100)/100,T=m.headers?m.headers.get("X-Process-Time"):null,b=T?parseFloat(T):0;if(st={endpoint:e,durationMs:E,backendProcessMs:b,fromCache:!1},!m.ok){let C=(g==null?void 0:g.detail)||(g==null?void 0:g.message)||"Request failed";throw Array.isArray(g==null?void 0:g.detail)&&g.detail.length>0&&(C=g.detail.map(O=>O.msg||O.message).join("; ")),new Ye(C,m.status,g)}return t&&g&&at.set(e,{data:g,timestamp:Date.now()}),g}catch(m){throw m instanceof Ye?m:new Ye("Network error. Please check your connection and try again.",0,null)}}async function _a({name:e,email:a,phone:n,password:t}){return q("/auth/register",{method:"POST",body:JSON.stringify({name:e,email:a,phone:n,password:t})})}async function xt({identifier:e,password:a}){return q("/auth/login",{method:"POST",body:JSON.stringify({identifier:e,password:a})})}async function Ca(){return q("/auth/logout",{method:"POST"})}async function La(){return q("/auth/me")}async function Ea({name:e,phone:a}){return q("/auth/me",{method:"PATCH",body:JSON.stringify({name:e,phone:a})})}async function Ee(){return q("/auth/addresses")}async function Ut(e){return q("/auth/addresses",{method:"POST",body:JSON.stringify(e)})}async function Aa(e,a){return q(`/auth/addresses/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function qa(e){return q(`/auth/addresses/${e}`,{method:"DELETE"})}async function Gt(){return q("/cart")}async function Pa(e,a=1){return q("/cart/items",{method:"POST",body:JSON.stringify({product_id:e,quantity:a})})}async function _t(e,a){return q(`/cart/items/${e}`,{method:"PUT",body:JSON.stringify({quantity:a})})}async function Oa(e){return q(`/cart/items/${e}`,{method:"DELETE"})}async function Ra(){return q("/cart",{method:"DELETE"})}async function ot(e){return q("/cart/sync",{method:"POST",body:JSON.stringify({items:e})})}async function Ta(){return q("/products/categories")}async function ye(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.subcategory&&a.set("subcategory",e.subcategory),e.brand&&a.set("brand",e.brand),e.minPrice!==null&&e.minPrice!==void 0&&e.minPrice!==""&&a.set("min_price",String(e.minPrice)),e.maxPrice!==null&&e.maxPrice!==void 0&&e.maxPrice!==""&&a.set("max_price",String(e.maxPrice)),e.minRating&&a.set("min_rating",String(e.minRating)),e.inStock===!0&&a.set("in_stock","true"),e.returnable===!0&&a.set("returnable","true"),e.featured===!0&&a.set("featured","true"),e.sort&&a.set("sort",e.sort),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||16)),q(`/products/catalog?${a.toString()}`)}async function Da(e="",a=null,n=null){const t=new URLSearchParams;return e&&t.set("query",e),a&&t.set("max_price",a),n&&t.set("category",n),q(`/products/search?${t.toString()}`)}async function Ia(e){return q(`/products/${e}`)}async function Ma(e,a=4){return q(`/products/${e}/related?limit=${a}`)}async function Na(e){return Se(),q("/orders/checkout",{method:"POST",body:JSON.stringify(e)})}async function Fe(e=null){const a=e?`?customer_id=${e}`:"";return q(`/orders${a}`)}async function Re(e){return q(`/orders/${e}`)}async function zt(e){return Se(),q(`/orders/${e}/cancel`,{method:"POST"})}async function Ha(e){return q(`/customers/${e}/orders`)}async function Wt(e){return q(`/orders/${e}/return-eligibility`)}async function Vt(e,a){return q("/returns",{method:"POST",body:JSON.stringify({order_id:e,reason:a})})}async function Jt(e){return q(`/orders/${e}/refund`)}async function Kt({customerId:e,description:a,subject:n,category:t,priority:s,orderId:i}){return q("/support/tickets",{method:"POST",body:JSON.stringify({customer_id:e,description:a,subject:n||void 0,category:t||void 0,priority:s||"Medium",order_id:i||void 0})})}async function Xt(e){return q(`/support/tickets/${e}`)}async function Qt(e,a){return q(`/support/tickets/${e}/escalate`,{method:"POST",body:JSON.stringify({reason:a||void 0})})}async function te(e=10){return q(`/admin/dashboard?low_stock_threshold=${e}`)}async function Fa(){return q("/admin/categories")}async function ja(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.category&&a.set("category",e.category),e.lowStockOnly&&a.set("low_stock_only","true"),e.includeInactive!==void 0&&a.set("include_inactive",String(e.includeInactive)),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||20)),q(`/admin/products?${a.toString()}`)}async function Ba(e){return Se(),q("/admin/products",{method:"POST",body:JSON.stringify(e)})}async function Ct(e,a){return Se(),q(`/admin/products/${e}`,{method:"PUT",body:JSON.stringify(a)})}async function Lt(e,a){return Se(),q(`/admin/products/${e}/stock`,{method:"PATCH",body:JSON.stringify({stock:Number(a)})})}async function Ua(e,a=!1){return Se(),q(`/admin/products/${e}?hard_delete=${a}`,{method:"DELETE"})}async function Ga(e={}){const a=new URLSearchParams;return e.query&&a.set("query",e.query),e.status&&e.status!=="ALL"&&a.set("status",e.status),e.paymentMethod&&e.paymentMethod!=="ALL"&&a.set("payment_method",e.paymentMethod),e.paymentStatus&&e.paymentStatus!=="ALL"&&a.set("payment_status",e.paymentStatus),e.dateFrom&&a.set("date_from",e.dateFrom),e.dateTo&&a.set("date_to",e.dateTo),a.set("page",String(e.page||1)),a.set("limit",String(e.limit||15)),q(`/admin/orders?${a.toString()}`)}async function za(e,a){return q(`/admin/orders/${e}/status`,{method:"PATCH",body:JSON.stringify(a)})}async function Ze(e,a,n=""){return q(`/admin/orders/${e}/payment`,{method:"PATCH",body:JSON.stringify({payment_status:a,note:n||void 0})})}async function Wa(){return q("/admin/payments/overview")}async function Va({channel:e="demo_upi",outcome:a="success",amount:n}){return q("/payments/demo/simulate",{method:"POST",body:JSON.stringify({channel:e,outcome:a,amount:n})})}async function Ja(e=""){const a=e?`?query=${encodeURIComponent(e)}`:"";return q(`/admin/customers${a}`)}async function Ka(e){return q(`/admin/customers/${e}/orders`)}async function Xa(e,a){return q(`/admin/customers/${e}/status`,{method:"PATCH",body:JSON.stringify({is_active:!!a})})}function Yt(){const e="shopsathi_ai_session_id";try{if(typeof localStorage<"u"){let a=localStorage.getItem(e);return a||(a=`anon-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,localStorage.setItem(e,a)),a}}catch{}return"anon-session"}function he(){return{"X-AI-Session":Yt()}}async function Qa(){return q("/ai/status",{headers:he()})}async function Ya({message:e,conversationId:a=null,useGemini:n=!0}){return q("/ai/chat",{method:"POST",headers:he(),body:JSON.stringify({message:e,conversation_id:a||void 0,session_id:Yt(),use_gemini:n})})}async function Za(e={}){return q("/ai/recommendations",{method:"POST",headers:he(),body:JSON.stringify(e)})}async function es({productIds:e,preference:a=null,language:n="en"}){return q("/ai/compare",{method:"POST",headers:he(),body:JSON.stringify({product_ids:e,preference:a||void 0,language:n})})}async function ts(e,a=4){return q(`/ai/frequently-bought-together/${e}?limit=${a}`)}async function as(){return q("/ai/conversations",{headers:he()})}async function ss(e){return q(`/ai/conversations/${e}`,{headers:he()})}async function ns(e){return q(`/ai/conversations/${e}`,{method:"DELETE",headers:he()})}async function is(e){return q(`/products/${e}/view`,{method:"POST"})}async function rs(e=!0){return q(`/admin/ai/insights?use_gemini=${e}`)}async function os(){return q("/whatsapp/preferences")}async function cs(e){return q("/whatsapp/preferences",{method:"PATCH",body:JSON.stringify(e)})}async function ls(){return q("/whatsapp/verify-identity",{method:"POST"})}async function ds(){return q("/whatsapp/admin/overview")}async function ps(e){return q(`/whatsapp/admin/messages/${e}/retry`,{method:"POST"})}function l(e){return e==null||e===""?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function U(e){return e==null||e===""?"":String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let ge=null;function us(){return ge||(ge=document.createElement("div"),ge.className="toast-container",ge.setAttribute("role","alert"),ge.setAttribute("aria-live","polite"),document.body.appendChild(ge)),ge}function $(e,a="info",n=4e3){const t=us(),s=document.createElement("div");s.className=`toast toast-${a}`;const i={success:"✓",error:"✕",warning:"⚠",info:"ℹ"};s.innerHTML=`
    <span style="font-size: 1.1rem; flex-shrink: 0;">${i[a]||i.info}</span>
    <span style="flex: 1;">${e}</span>
    <button class="btn-ghost" style="padding: 2px 6px; font-size: 1.1rem; opacity: 0.6;" aria-label="Close">&times;</button>
  `,s.querySelector("button").addEventListener("click",()=>Et(s)),t.appendChild(s);const p=setTimeout(()=>Et(s),n);s._timer=p}function Et(e){clearTimeout(e._timer),e.classList.add("toast-exit"),e.addEventListener("animationend",()=>e.remove())}function Zt(e,a){return!a||a<=e?0:Math.round((a-e)/a*100)}function je(e,a={}){const{badgeLabel:n=null}=a,t=e.stock>0,s=t&&e.stock<=10,i=Zt(e.price,e.mrp),p=jt(e.product_id),r=Oe(e.image_url),u=e.rating?Number(e.rating).toFixed(1):"4.4",o=e.review_count||0,m=JSON.stringify(e).replace(/'/g,"&#39;");return`
    <article class="product-card card card-hover" data-id="${e.product_id}">
      <div class="product-image-wrap">
        <a href="#/products/${e.product_id}" class="product-image-link" aria-label="${l(e.name)}">
          <img
            src="${r}"
            alt="${l(e.name)}"
            class="product-img"
            onerror="this.onerror=null;this.src='${le}';"
          />
        </a>
        ${i>0?`<span class="product-discount-badge">${i}% OFF</span>`:""}
        ${n?`<span class="product-promo-tag">${l(n)}</span>`:""}
        <button
          type="button"
          class="wishlist-heart-btn ${p?"active":""}"
          data-wishlist-id="${e.product_id}"
          data-product='${m}'
          aria-label="${p?"Remove from wishlist":"Add to wishlist"}"
          title="${p?"Saved in Wishlist":"Save to Wishlist"}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${p?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="product-info">
        <div class="product-brand-row">
          <span class="product-brand">${l(e.brand||se(e.category))}</span>
          <span class="product-rating-pill" title="Demo catalog rating">
            <span class="star-icon">★</span> ${u}
            ${o?`<span class="review-count">(${o})</span>`:""}
          </span>
        </div>

        <h3 class="product-name">
          <a href="#/products/${e.product_id}">${l(e.name)}</a>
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
            data-product='${m}'
          >
            ${t?"Add to Cart":"Out of Stock"}
          </button>
        </div>
      </div>
    </article>
  `}async function Be(e,a=1){const n=it(e.product_id);if(typeof e.stock=="number"&&n+a>e.stock){const t=Math.max(0,e.stock-n);return $(t>0?`Only ${t} more unit(s) can be added (stock: ${e.stock})`:`Maximum available stock (${e.stock}) already in cart`,"warning"),!1}if(oe())try{const t=await Pa(e.product_id,a);return pe(t),!0}catch(t){return $(t.message||"Unable to add item to cart","error"),!1}return Nt(e,a),!0}function Ue(e){e&&(e.querySelectorAll(".add-to-cart-btn").forEach(a=>{a.addEventListener("click",async n=>{n.preventDefault(),n.stopPropagation();const t=JSON.parse(a.dataset.product);a.disabled=!0;const s=await Be(t,1);a.disabled=t.stock<=0,s&&$(`${t.name} added to cart`,"success")})}),e.querySelectorAll(".wishlist-heart-btn").forEach(a=>{a.addEventListener("click",n=>{n.preventDefault(),n.stopPropagation();const t=JSON.parse(a.dataset.product),{added:s}=Bt(t);a.classList.toggle("active",s);const i=a.querySelector("svg");i&&i.setAttribute("fill",s?"currentColor":"none"),$(s?`Saved ${t.name} to wishlist`:"Removed from wishlist","info")})}))}const ms=/\bORD\s*(\d{4})\b/i,vs=/\bTKT\s*([A-Z0-9]{4,8})\b/i,gs=/^(hi|hello|hey|namaste|namaskar|pranam|hola|greetings)\b/i,hs=/^(नमस्ते|नमस्कार|सुप्रभात|प्रणाम)/u,ys=/\b(thank\s*you|thanks|dhanyawad|dhanyavaad|shukriya|shukran)\b/i,bs=/(धन्यवाद|शुक्रिया)/u,fs=/\b(bye|goodbye|tata|see\s*you|alvida)\b/i,ks=/(अलविदा|बाय)/u,ws=/\b(help|madad|kya\s*kar\s*sakte|what\s*can\s*you\s*do|capabilities|who\s*are\s*you|kaun\s*ho)\b/i,Ss=/\bnoise\s*[- ]?cancell?ing\b/i,$s=/\b(cancel|cancellation|cancelled|canceling|radd|band\s*karo|rokna)\b/i,xs=/(रद्द|कैंसिल|रोकना)/u,_s=/\b(return|wapas|exchange|lautana|badalna)\b/i,Cs=/(वापस|लौटाना|रिटर्न|बदलना)/u,Ls=/\b(refund|paise|money\s*back|amount\s*back|paisa)\b/i,Es=/(रिफंड|पैसे|वापसी)/u,As=/\b(track|where|kaha|kahan|kidhar|status|delivery|kab\s*aayega|kab\s*deliver|kab\s*pahuchega)\b/i,qs=/(कहाँ|कहा|ट्रैक|स्थिति|पहुंचेगा|कब\s*आएगा|आर्डर)/u,Ps=/\b(human|agent|dispute|complain|complaint|shikayat|fraud|deduct|insan|madad|adhikari|baat\s*karni|customer\s*care|escalat)\b/i,Os=/(शिकायत|मदद)/u,Rs=/\b(policy|rule|rules|shartein|terms|return\s*policy|refund\s*policy|cancellation\s*policy)\b/i,Ts=/(?:under|below|less\s*than|within|₹|rs\.?)\s*(\d+)/i,Ds=/(\d+)\s*(?:rs|rupees|tak|se\s*kam)/i,Is=/\b(shoe|shoes|sneaker|footwear|running|headphone|headphones|earphone|earphones|shirt|shirts|cloth|clothes|fashion|watch|smartwatch|bottle|bottles|pillow|pillows|kettle|fryer|trimmer|serum|sunscreen|skincare|beauty|yoga|dumbbell|dumbbells|cricket|badminton|sports|fitness|keyboard|mouse|speaker|backpack|sunglasses|kurta|hoodie|jeans|product|products|item|items|find|search|under|below|budget|sasta|dikh|dikhao|batao|chahiye|joote|joota|kapde|kapda|botal|takiya|phone|phones|mobile|mobiles|best|available|popular)\b/i,Ms=/(जूते|कपड़े|कपड़े|बोतल|तकिया)/u,Ns=/(?:show|me|find|search|please|give|under|below|less than|within|rs\.?|₹|\d+|tak|se kam|kuch|achha|achhe|ache|batao|dikhao|chahiye|product|saman|best|available|top|popular)/gi;function Hs(e){return e?e.replace(/\bORD\s*(\d)(\d)(\d)(\d)\b/gi,"O R D $1 $2 $3 $4").replace(/\bORD\s*(\d{4})\b/gi,(a,n)=>`O R D ${n.split("").join(" ")}`).replace(/\bTKT\s*([A-Z0-9]+)\b/gi,(a,n)=>`T K T ${n.split("").join(" ")}`).replace(/\bRET\s*(\d+)\b/gi,(a,n)=>`R E T ${n.split("").join(" ")}`).replace(/\bREF\s*(\d+)\b/gi,(a,n)=>`R E F ${n.split("").join(" ")}`).replace(/₹\s*([0-9,]+)/g,"$1 rupees").replace(/rs\.?\s*([0-9,]+)/gi,"$1 rupees").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*_#•`~>]/g,"").replace(/\s+/g," ").trim():""}async function At(e){const a=typeof performance<"u"?performance.now():Date.now();if(!e||typeof e!="string"||!e.trim())return{text:"Kripya apna sawaal ya Order ID likhein (jaise: *'Where is my order ORD1001?'* ya *'Running shoes under 2000'*).",diagnostics:{intentDetectionMs:.1,apiLatencyMs:0,backendProcessMs:0,fromCache:!1,totalResponseMs:.2}};const n=e.trim(),t=n.toLowerCase(),s=n.match(ms),i=s?`ORD${s[1]}`:null,p=n.match(vs),r=p?`TKT${p[1].toUpperCase()}`:null,u=gs.test(t)||hs.test(t)||ws.test(t),o=As.test(t)||qs.test(t),m=_s.test(t)||Cs.test(t),g=Ls.test(t)||Es.test(t),E=!Ss.test(t)&&($s.test(t)||xs.test(t)),T=Ps.test(t)||Os.test(t),b=ys.test(t)||bs.test(t),C=fs.test(t)||ks.test(t),O=Rs.test(t),I=Is.test(t)||Ms.test(t),d=(typeof performance<"u"?performance.now():Date.now())-a,h=d<.001?.001:parseFloat(d.toFixed(3));function c(v,R=[]){const x=(typeof performance<"u"?performance.now():Date.now())-a,f=x<.001?.001:parseFloat(x.toFixed(3)),F=xa();return{text:v,actions:R,diagnostics:{intentDetectionMs:h,apiLatencyMs:F.durationMs||0,backendProcessMs:F.backendProcessMs||0,fromCache:F.fromCache||!1,totalResponseMs:f}}}if(b&&!i&&!r&&!m&&!E&&!g)return c("Aapka swagat hai! (You're welcome!) 🙏 ShopSathi aapki sewa me hamesha hazir hai. Kya aapko kisi aur cheez me madad chahiye?",[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Shop Products",url:"#/products"}]);if(C&&!i&&!r)return c("Alvida! ShopSathi use karne ke liye dhanyawad. Have a wonderful day ahead! 🙏",[{label:"🛍️ Return to Store",url:"#/"}]);if(O&&!i&&!r)return c(`📜 **ShopSathi Store Policies**:

• **Return Window**: 7 days from the delivery date for eligible categories.
• **Condition**: Product must be unused with original packaging and tags intact.
• **Non-Returnable Items**: Water bottles, pillows, and personal hygiene items.
• **Refund Timeline**: 3-5 working days directly to source payment account upon QC verification.
• **Cancellation**: Orders in *Processing* or *Confirmed* state can be cancelled instantly with full refund.`,[{label:"↩️ Returns Page",url:"#/returns"},{label:"📦 View Orders",url:"#/orders"}]);if(u&&!i&&!r&&!m&&!E&&!g){const v=ae(),R=K()&&v&&v.name?` **${v.name}**`:"";return c(`Namaste${R}! Main ShopSathi AI Assistant hoon. 🙏

Main aapki in sabhi cheezon me madad kar sakta hoon:
• **Order Track**: *'Where is my order ORD1001?'* ya *'ORD1001 kaha hai?'*
• **Return & Exchange**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Order Cancellation**: *'Cancel order ORD1005'*
• **Product Search**: *'Running shoes under 2000'* ya *'Noise cancelling headphones'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Escalation**: *'Payment issue, talk to human agent'*`,[{label:"📦 Track ORD1001",url:"#/orders/ORD1001"},{label:"👟 Shoes under ₹2000",url:"#/products?category=Footwear"},{label:"🎫 Support Center",url:"#/support"}])}const y=i||r||o||m||g||E||t.includes("ticket");if(!K()&&y&&!I)return c(`🔒 **Login Required**

Apne orders, returns, refunds ya support tickets access karne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/orders"}]);if(r&&(o||t.includes("ticket")||t.includes("check")||t.includes("status")||t.includes("kya hai")||t.includes("detail")))try{const v=await Xt(r);return c(`🎫 **Support Ticket Details (${v.ticket_id})**

- **Category**: ${v.category||v.subject}
- **Priority**: ${v.priority}
- **Status**: **${v.status}**
- **Assigned To**: ${v.assigned_to||"AI Support"}
${v.order_id?`- **Linked Order**: ${v.order_id}
`:""}- **Description**: ${v.description}
${v.reason_for_escalation?`- **Escalation Reason**: ${v.reason_for_escalation}
`:""}
${v.message||""}`,[{label:"View in Support Center",url:"#/support"}])}catch(v){return v.status===401?c(`🔒 **Login Required**

Please log in to view ticket details.`,[{label:"Login to continue",url:"#/login?redirect=/support"}]):v.status===403?c(`🔒 **Ticket Access Restricted**

Aap sirf apne account ke create kiye hue support tickets dekh sakte hain.`):c(`Ticket **${r}** nahi mila. Kripya apna Ticket ID check karein ya [Support Center](#/support) me naya ticket banayein.`)}if(i&&o&&!m&&!g&&!E)try{const v=await Re(i);return c(`Aapka order **${v.order_id}** (${v.product_name}) filhaal **${v.status}** hai.

📅 Expected Delivery: **${v.expected_delivery||"Soon"}**
💰 Amount: ₹${v.amount.toLocaleString("en-IN")}
📍 Shipping Partner: ${v.courier_name||"BlueDart Express"}`,[{label:`View Timeline for ${v.order_id}`,url:`#/orders/${v.order_id}`}])}catch(v){return v.status===401?c(`🔒 **Login Required**

Please log in to access your order information.`,[{label:"Login to continue",url:"#/login"}]):v.status===403?c(`🔒 **Order Access Restricted**

You can only view orders associated with your account.`):c(`Order **${i}** nahi mila. Kripya apna Order ID check karein.`)}if(i&&m)try{const v=await Wt(i);if(v.eligible){const R=n.replace(new RegExp(`.*${i}`,"i"),"").replace(/(?:return|wapas|exchange|karna|hai|please|karo|chahiye|de do|reason|size)/gi,"").trim()||"Size issue / Not as expected",H=await Vt(i,R);return c(`✅ Order **${i}** return ke liye eligible hai!

Maine aapka Return Request submit kar diya hai:
🆔 **Return ID: ${H.return_id}**
📝 **Reason**: ${R}
🚚 Pickup agle 24-48 ghanto me schedule ho jayega.`,[{label:"Check Returns & Refunds",url:`#/returns?order=${i}`}])}else return c(`⚠️ Order **${i}** return ke liye eligible nahi hai.

**Reason**: ${v.reason}`,[{label:"View Return Policy",url:"#/returns"}])}catch(v){return v.status===401?c(`🔒 **Login Required**

Please log in to request returns.`,[{label:"Login to continue",url:"#/login"}]):v.status===403?c(`🔒 **Order Access Restricted**

You can only return orders associated with your account.`):c(`Return check failed: ${v.message}`)}if(i&&g)try{const v=await Jt(i);return c(`💰 **Refund Status for ${i}**

- Refund ID: **${v.refund_id}**
- Amount: **₹${v.amount.toLocaleString("en-IN")}**
- Status: **${v.refund_status}**
- Expected Date: **${v.expected_date||"N/A"}**

${v.message}`,[{label:"View Refund Details",url:`#/returns?order=${i}&action=refund`}])}catch(v){return v.status===401?c(`🔒 **Login Required**

Please log in to check refund status.`,[{label:"Login to continue",url:"#/login"}]):v.status===403?c(`🔒 **Order Access Restricted**

You can only check refunds for orders associated with your account.`):c(`Order **${i}** ke liye refund details: ${v.message}`)}if(i&&E)try{const v=await zt(i);return c(`❌ ${v.message}

Agar payment ho chuka tha toh 3-5 working days me aapke source account me refund aa jayega.`,[{label:"View Order Status",url:`#/orders/${i}`}])}catch(v){return v.status===401?c(`🔒 **Login Required**

Please log in to cancel orders.`,[{label:"Login to continue",url:"#/login"}]):v.status===403?c(`🔒 **Order Access Restricted**

You can only cancel orders associated with your account.`):c(`Order **${i}** cancel nahi ho saka: ${v.message}`)}if(!i&&!r){if(o&&(t.includes("order")||t.includes("parcel")||t.includes("package")||t.includes("saman")||t.includes("shipment")))return c("Aapko kaunsa order track karna hai? Kripya apna **Order ID** batayein (jaise **ORD1001**), ya [My Orders](#/orders) page par apna order select karein.",[{label:"📦 Open My Orders",url:"#/orders"}]);if(m)return c("Aapko kaunsa product return karna hai? Kripya apna **Order ID** batayein (jaise **ORD1003**), ya [Returns & Refunds](#/returns) page par return initiate karein.",[{label:"↩️ Open Returns Page",url:"#/returns"}]);if(E)return c("Aap kaunsa order cancel karna chahte hain? Kripya apna **Order ID** batayein (jaise **ORD1005**). Dhyan rahe sirf **Processing** aur **Confirmed** orders hi cancel ho sakte hain.",[{label:"📦 View Orders to Cancel",url:"#/orders"}]);if(g)return c("Refund status check karne ke liye kripya apna **Order ID** batayein (jaise **ORD1004**), ya [Returns & Refunds](#/returns) page par refund status check karein.",[{label:"💰 Check Refunds",url:"#/returns?action=refund"}]);if(t.includes("ticket status")||t.includes("check ticket")||t.includes("ticket check")||t.includes("mera ticket"))return c("Kripya apna **Ticket ID** batayein (jaise **TKT9001**), ya [Support Center](#/support) page par apne active tickets dekhein.",[{label:"🎫 Open Support Center",url:"#/support"}])}if((I||t.includes("batao")||t.includes("chahiye")||t.includes("dikhao")||t.includes("sasta")||t.includes("price")||t.includes("cost")||t.includes("range")||t.includes("best")||t.includes("popular"))&&!m&&!E&&!g&&!r){const v=n.match(Ts)||n.match(Ds),R=v?parseFloat(v[1]):null;let H=null;t.includes("shoe")||t.includes("footwear")||t.includes("sneaker")||t.includes("running")||t.includes("joote")||t.includes("joota")||t.includes("जूते")?H="Footwear":t.includes("headphone")||t.includes("earphone")||t.includes("audio")||t.includes("watch")||t.includes("smartwatch")||t.includes("electronics")||t.includes("gadget")||t.includes("ghadi")||t.includes("घड़ी")||t.includes("phone")||t.includes("mobile")?H="Electronics":t.includes("shirt")||t.includes("cloth")||t.includes("clothes")||t.includes("fashion")||t.includes("apparel")||t.includes("casual")||t.includes("kapde")||t.includes("tshirt")||t.includes("kurta")||t.includes("कपड़े")||t.includes("कपड़े")?H="Fashion":t.includes("bottle")||t.includes("pillow")||t.includes("foam")||t.includes("botal")||t.includes("takiya")||t.includes("home")||t.includes("बोतल")||t.includes("तकिया")||t.includes("kettle")||t.includes("fryer")||t.includes("lamp")||t.includes("kitchen")?H="Home":t.includes("serum")||t.includes("sunscreen")||t.includes("face wash")||t.includes("trimmer")||t.includes("dryer")||t.includes("skincare")||t.includes("beauty")||t.includes("perfume")||t.includes("moisturizer")?H="Beauty & Personal Care":(t.includes("yoga")||t.includes("dumbbell")||t.includes("cricket")||t.includes("badminton")||t.includes("gym")||t.includes("fitness")||t.includes("sports")||t.includes("football")||t.includes("skipping"))&&(H="Sports & Fitness");const x=n.replace(Ns,"").trim();try{const f=await Da(x,R,H);if(f&&f.length>0){const F=f.slice(0,3).map(M=>`• **${M.name}** — ₹${M.price.toLocaleString("en-IN")} (*${M.category}*)`).join(`
`);return c(`Here is what I found for you in our catalog:

${F}`,[...f.slice(0,2).map(M=>({label:`View ${M.name.slice(0,20)}...`,url:`#/products/${M.product_id}`})),{label:"🛍️ All Products",url:"#/products"}])}else return c("Aapke search ke anusaar koi product nahi mila. Aap hamare catalog me **Shoes**, **Headphones**, **Smartwatches**, **Shirts**, ya **Memory Foam Pillows** search kar sakte hain.",[{label:"🛍️ Browse All Products",url:"#/products"}])}catch{}}if(T){const v=ae();if(!K()||!v||!v.customer_id)return c(`🔒 **Login Required**

Support ticket create karne ya human agent se judne ke liye kripya login karein.`,[{label:"🔑 Login to continue",url:"#/login?redirect=/support"}]);try{const R=await Kt({customerId:v.customer_id,description:n,category:t.includes("payment")?"Payment Issue":t.includes("ship")||t.includes("delay")?"Shipping Delay":"General Support",priority:"High",orderId:i||void 0});return t.includes("human")||t.includes("agent")||t.includes("escalate")||t.includes("baat karni")||t.includes("insan")||t.includes("adhikari")?(await Qt(R.ticket_id,"Customer explicitly requested Tier 2 Human Support assistance."),c(`I understand your concern. I have created **Support Ticket ${R.ticket_id}** and escalated it directly to our **Tier 2 Human Support Manager**.

A human representative will review your issue and reach out shortly.`,[{label:`Check Ticket ${R.ticket_id}`,url:"#/support"}])):c(`I have created Support Ticket **${R.ticket_id}** for you with High priority.

Status: **${R.status}** (Assigned to: ${R.assigned_to})`,[{label:"View in Support Center",url:"#/support"}])}catch(R){return c(`Ticket note: ${R.message}`)}}return c(`Main aapka sawaal samajh nahi paaya. Main ShopSathi AI Assistant hoon, aur main in cheezon me madad kar sakta hoon:

• **Order Track**: *'Where is my order ORD1001?'*
• **Return Item**: *'ORD1003 return karna hai'*
• **Refund Status**: *'Check refund for ORD1004'*
• **Cancel Order**: *'Cancel order ORD1005'*
• **Search Products**: *'Show running shoes under 2000'*
• **Ticket Status**: *'Check ticket TKT9001'*
• **Human Agent**: *'Talk to human support'*`,[{label:"📦 My Orders",url:"#/orders"},{label:"🛍️ Explore Catalog",url:"#/products"},{label:"🎫 Support Center",url:"#/support"}])}function Fs(){var gt,ht,yt,bt,ft;const e=document.createElement("div");e.className="ai-launcher-wrapper",e.innerHTML=`
    <!-- Floating Button -->
    <button class="ai-fab" id="ai-fab" aria-label="Ask ShopSathi AI">
      <span class="ai-fab-icon">${Tt(24)}</span>
      <span class="ai-fab-label">Ask ShopSathi</span>
    </button>

    <!-- Quick menu -->
    <div class="ai-menu" id="ai-menu">
      <div class="ai-menu-header">
        <div class="flex items-center gap-3">
          ${ve(28)}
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
          ${ve(28)}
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
          <button type="button" class="btn-icon" id="ai-panel-voice" aria-label="Switch to voice" title="Switch to Real-Time Voice" style="color:var(--color-accent);">${Ne(18)}</button>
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
          ${ve(28)}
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
          <div class="ai-voice-icon" id="voice-icon">${Ne(44)}</div>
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
            ${Ne(20)} Start Conversation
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
  `;let a=!1,n=!1,t=!1,s=!1,i=!1,p=!1,r=!1,u="en-IN",o=null,m=typeof window<"u"?window.speechSynthesis:null;const g=e.querySelector("#ai-fab"),_=e.querySelector("#ai-menu"),E=e.querySelector("#ai-panel"),T=e.querySelector("#ai-voice-panel");function b(){a=n=t=!1,_.classList.remove("open"),E.classList.remove("open"),T.classList.remove("open"),g.classList.remove("active"),s&&_e(!0)}function C(){b(),a=!0,_.classList.add("open"),g.classList.add("active")}function O(){var S;b(),n=!0,E.classList.add("open"),g.classList.add("active"),(S=e.querySelector("#ai-chat-input"))==null||S.focus()}function I(){b(),t=!0,T.classList.add("open"),g.classList.add("active")}g.addEventListener("click",()=>{a||n||t?b():C()}),e.querySelector("#ai-menu-close").addEventListener("click",b),e.querySelector("#ai-panel-close").addEventListener("click",b),e.querySelector("#ai-voice-close").addEventListener("click",b),e.querySelector("#ai-open-chat").addEventListener("click",O),e.querySelector("#ai-open-voice").addEventListener("click",I),e.querySelector("#ai-panel-voice").addEventListener("click",I),e.querySelectorAll(".ai-menu-options + .ai-quick-actions .ai-chip").forEach(S=>{S.addEventListener("click",()=>{const w=S.dataset.action;b();const D={track:"#/orders",cancel:"#/orders",return:"#/returns",refund:"#/returns",search:"#/products",ticket:"#/support"};D[w]&&(window.location.hash=D[w])})});const N=e.querySelector("#ai-chat-input"),d=e.querySelector("#ai-chat-body"),h=e.querySelector("#ai-send-btn"),c=e.querySelector("#ai-history-drawer"),y=e.querySelector("#ai-compare-bar"),L=e.querySelector("#ai-compare-bar-text"),v=e.querySelector("#ai-engine-badge");let R=null,H=null,x=[];function f(){const S=ae(),w=K()&&(S!=null&&S.name)?`, <strong>${l(S.name.split(" ")[0])}</strong>`:"";d.innerHTML=`
      <div class="ai-message ai-message-bot" id="ai-welcome-bubble">
        <div class="ai-avatar">${ve(24)}</div>
        <div class="ai-bubble">
          <p>Namaste${w}! I'm <strong>ShopSathi AI</strong>, your smart shopping &amp; order assistant.</p>
          <p style="margin-top:6px;font-size:0.82rem;color:var(--color-text-secondary);">Ask in English, Hindi, or Hinglish for:</p>
          <ul style="margin-top:6px;padding-left:16px;font-size:0.82rem;line-height:1.55;">
            <li>Smart discovery: <em>"Running shoes under ₹3,000"</em> or <em>"Gift for brother"</em></li>
            <li>Comparisons: <em>"Compare PRD101 vs PRD113"</em></li>
            <li>Orders &amp; returns: <em>"Mera order ORD1001 kaha hai?"</em></li>
          </ul>
        </div>
      </div>`}f(),Qa().then(S=>{v&&S&&(v.textContent=S.gemini_configured?`● Gemini (${S.model})`:"● Smart Grounded AI")}).catch(()=>{}),Mt(S=>{S==="user-changed"&&(R=null,x=[],F(),f(),c&&(c.style.display="none"))});function F(){if(!(!y||!L)){if(x.length===0){y.style.display="none";return}y.style.display="flex",L.textContent=x.length===1?`Selected ${x[0]} — pick 1 more to compare`:`Ready to compare: ${x.join(" vs ")}`}}function M(S){return!Array.isArray(S)||S.length===0?"":`
      <div class="ai-rec-grid">
        ${S.map(w=>{const D=JSON.stringify(w).replace(/'/g,"&#39;"),A=(w.stock||0)>0;return`
            <div class="ai-rec-card" data-pid="${l(w.product_id)}">
              <a href="#/products/${l(w.product_id)}" class="ai-rec-img-link">
                <img src="${Oe(w.image_url)}" alt="${l(w.name)}" onerror="this.onerror=null;this.src='${le}';" />
              </a>
              <div class="ai-rec-meta">
                <a href="#/products/${l(w.product_id)}" class="ai-rec-title">${l(w.name)}</a>
                <div class="ai-rec-sub">
                  <strong>₹${Number(w.price).toLocaleString("en-IN")}</strong>
                  ${w.mrp>w.price?`<span class="ai-rec-mrp">₹${Number(w.mrp).toLocaleString("en-IN")}</span>`:""}
                  <span class="ai-rec-rating">★ ${Number(w.rating||4.4).toFixed(1)}</span>
                </div>
                ${w.reason?`<div class="ai-rec-reason">${l(w.reason)}</div>`:""}
                <div class="ai-rec-actions">
                  <button type="button" class="btn btn-primary btn-sm ai-rec-add-btn" data-product='${D}' ${A?"":"disabled"}>
                    ${A?"+ Cart":"Out"}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm ai-rec-compare-btn" data-pid="${l(w.product_id)}">
                    Compare
                  </button>
                </div>
              </div>
            </div>`}).join("")}
      </div>`}function k(S){if(!S||!Array.isArray(S.products)||S.products.length<2)return"";const w=S.products,D=(S.spec_keys||[]).slice(0,4);return`
      <div class="ai-compare-card">
        <div class="ai-compare-header">Product Comparison</div>
        <div class="ai-compare-table-wrap">
          <table class="ai-compare-table">
            <thead>
              <tr>
                <th>Spec</th>
                ${w.map(A=>`<th><a href="#/products/${l(A.product_id)}">${l(A.name.slice(0,22))}</a></th>`).join("")}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Price</td>
                ${w.map(A=>`<td><strong>₹${Number(A.price).toLocaleString("en-IN")}</strong>${A.discount_percent>0?` <span class="text-success">(${A.discount_percent}% off)</span>`:""}</td>`).join("")}
              </tr>
              <tr>
                <td>Rating</td>
                ${w.map(A=>`<td>${A.rating!=null?`★ ${A.rating}`:"N/A"}</td>`).join("")}
              </tr>
              <tr>
                <td>Stock</td>
                ${w.map(A=>`<td>${A.in_stock?`${A.stock} left`:"Out of stock"}</td>`).join("")}
              </tr>
              <tr>
                <td>Brand</td>
                ${w.map(A=>`<td>${l(A.brand||"Not specified")}</td>`).join("")}
              </tr>
              ${D.map(A=>`
                <tr>
                  <td>${l(A)}</td>
                  ${w.map(B=>{var G;return`<td>${l(((G=B.specifications)==null?void 0:G[A])||"Not specified")}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`}function j(S){S.querySelectorAll(".ai-rec-add-btn").forEach(w=>{w.addEventListener("click",async()=>{const D=JSON.parse(w.dataset.product);w.disabled=!0;const A=await Be(D,1);w.disabled=(D.stock||0)<=0,A&&$(`${D.name} added to cart`,"success")})}),S.querySelectorAll(".ai-rec-compare-btn").forEach(w=>{w.addEventListener("click",()=>{const D=w.dataset.pid;x.includes(D)?x=x.filter(A=>A!==D):(x.length>=2&&x.shift(),x.push(D)),F()})})}function z({text:S,products:w=[],comparison:D=null,actions:A=[],usedGemini:B=!1,fallbackReason:G=null}){const re=document.createElement("div");re.className="ai-message ai-message-bot";const De=js(S),ia=M(w),ra=k(D),oa=A&&A.length>0?`<div class="ai-bubble-actions" style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
          ${A.map(kt=>`<a href="${l(kt.url)}" class="btn btn-outline btn-sm" style="font-size:0.75rem;padding:4px 8px;">${l(kt.label)}</a>`).join("")}
        </div>`:"",ca=B?'<div class="ai-source-note">Powered by Gemini (Catalog Grounded)</div>':G&&G!=="missing_api_key"?`<div class="ai-source-note">Grounded Catalog Fallback (${l(G)})</div>`:"";re.innerHTML=`
      <div class="ai-avatar">${ve(24)}</div>
      <div class="ai-bubble">
        ${De}
        ${ia}
        ${ra}
        ${oa}
        ${ca}
      </div>`,d.appendChild(re),j(re),d.scrollTop=d.scrollHeight}async function Q(S){var B;if(!S||!S.trim())return;const w=S.trim();H=null;const D=document.createElement("div");D.className="ai-message ai-message-user",D.innerHTML=`<div class="ai-bubble">${l(w)}</div>`,d.appendChild(D),N.value="",d.scrollTop=d.scrollHeight;const A=document.createElement("div");A.className="ai-message ai-message-bot",A.innerHTML=`<div class="ai-avatar">${ve(24)}</div><div class="ai-bubble ai-typing"><span></span><span></span><span></span></div>`,d.appendChild(A),d.scrollTop=d.scrollHeight;try{const G=await Ya({message:w,conversationId:R});A.remove(),G.conversation_id&&(R=G.conversation_id),z({text:G.reply,products:G.products,comparison:G.comparison,actions:G.actions,usedGemini:G.used_gemini,fallbackReason:G.fallback_reason})}catch(G){if(G.status!==429&&G.status!==403)try{const De=await At(w);A.remove(),z({text:De.text,actions:De.actions,usedGemini:!1,fallbackReason:"offline_fallback"});return}catch{}A.remove(),H=w;const re=document.createElement("div");re.className="ai-message ai-message-bot",re.innerHTML=`
        <div class="ai-avatar">${ve(24)}</div>
        <div class="ai-bubble" style="border-left:3px solid var(--color-error);">
          <p>${l(G.message||"Sorry, I encountered an issue processing that.")}</p>
          <div class="ai-retry-row" style="margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm ai-retry-btn">↻ Retry</button>
          </div>
        </div>`,(B=re.querySelector(".ai-retry-btn"))==null||B.addEventListener("click",()=>{re.remove(),H&&Q(H)}),d.appendChild(re),d.scrollTop=d.scrollHeight}}(gt=e.querySelector("#ai-run-compare-btn"))==null||gt.addEventListener("click",async()=>{if(x.length<2){$("Select 2 products to compare","info");return}const S=[...x];x=[],F(),await Q(`Compare ${S.join(" vs ")}`)}),(ht=e.querySelector("#ai-clear-compare-btn"))==null||ht.addEventListener("click",()=>{x=[],F()}),(yt=e.querySelector("#ai-new-chat-btn"))==null||yt.addEventListener("click",()=>{R=null,x=[],F(),f(),c&&(c.style.display="none"),$("Started new conversation","info")}),(bt=e.querySelector("#ai-clear-chat-btn"))==null||bt.addEventListener("click",async()=>{const S=R;if(R=null,x=[],F(),f(),S)try{await ns(S)}catch{}c&&(c.style.display="none"),$("Conversation cleared","info")}),(ft=e.querySelector("#ai-history-btn"))==null||ft.addEventListener("click",async()=>{if(c){if(c.style.display!=="none"){c.style.display="none";return}c.style.display="block",c.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Loading conversations...</div>';try{const S=await as();if(!S||S.length===0){c.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">No saved conversations yet.</div>';return}c.innerHTML=`
        <div class="ai-history-list">
          ${S.map(w=>`
            <button type="button" class="ai-history-item" data-cid="${l(w.conversation_id)}">
              <span>${l(w.title)}</span>
              <span class="text-xs text-secondary">${w.message_count} msgs</span>
            </button>
          `).join("")}
        </div>`,c.querySelectorAll(".ai-history-item").forEach(w=>{w.addEventListener("click",async()=>{const D=w.dataset.cid;try{const A=await ss(D);R=A.conversation_id,c.style.display="none",d.innerHTML="";for(const B of A.messages)if(B.role==="user"){const G=document.createElement("div");G.className="ai-message ai-message-user",G.innerHTML=`<div class="ai-bubble">${l(B.content)}</div>`,d.appendChild(G)}else z({text:B.content})}catch(A){$(A.message||"Unable to load conversation","error")}})})}catch{c.innerHTML='<div class="text-xs text-secondary" style="padding:8px 12px;">Unable to load history.</div>'}}}),h.addEventListener("click",()=>Q(N.value)),N.addEventListener("keydown",S=>{S.key==="Enter"&&Q(N.value)}),e.querySelectorAll(".ai-panel-chips .ai-chip").forEach(S=>{S.addEventListener("click",()=>Q(S.dataset.msg))});const P=e.querySelector("#voice-start-btn"),ue=e.querySelector("#voice-stop-btn"),We=e.querySelector("#voice-mute-btn"),lt=e.querySelector("#mute-label"),$e=e.querySelector("#voice-speaker-btn"),Ve=e.querySelector("#voice-active-controls"),ta=e.querySelector("#voice-status"),me=e.querySelector("#voice-hint"),dt=e.querySelector("#voice-state-badge"),Te=e.querySelector("#voice-ring"),pt=e.querySelector("#voice-transcript-box"),aa=e.querySelector("#voice-user-transcript"),sa=e.querySelector("#voice-agent-transcript"),V=e.querySelector("#lang-en"),J=e.querySelector("#lang-hi");let de=!1,Y=!1,ne=[];function Je(){m&&m.getVoices&&(ne=m.getVoices()||[])}m&&(Je(),typeof m.onvoiceschanged<"u"&&(m.onvoiceschanged=()=>Je()));function na(S){if((!ne||ne.length===0)&&Je(),!ne||ne.length===0)return null;const w=(S||"en-IN").toLowerCase(),D=w.split("-")[0];let A=ne.find(B=>B.lang&&B.lang.toLowerCase()===w);return A||(A=ne.find(B=>B.lang&&B.lang.toLowerCase().startsWith(D)),A)||D==="en"&&(A=ne.find(B=>B.lang&&(B.lang.includes("en-GB")||B.lang.includes("en-US"))),A)?A:ne.find(B=>B.default)||ne[0]||null}function ut(S){if(u=S,S==="hi-IN"?(J==null||J.classList.remove("btn-outline"),J==null||J.classList.add("btn-primary"),V==null||V.classList.remove("btn-primary"),V==null||V.classList.add("btn-outline"),me&&(me.textContent="हिंदी वॉइस इनपुट सक्रिय (hi-IN)")):(V==null||V.classList.remove("btn-outline"),V==null||V.classList.add("btn-primary"),J==null||J.classList.remove("btn-primary"),J==null||J.classList.add("btn-outline"),me&&(me.textContent="Supports English & Hinglish voice input (en-IN)")),o){const w=de;xe(),o.lang=u,w&&s&&!i&&!Y&&!r&&setTimeout(()=>ie(),100)}}V==null||V.addEventListener("click",()=>ut("en-IN")),J==null||J.addEventListener("click",()=>ut("hi-IN"));function W(S,w,D){const A={Ready:"badge-neutral",Connecting:"badge-warning",Connected:"badge-success",Listening:"badge-accent",Processing:"badge-primary",Speaking:"badge-success",Error:"badge-error",Ended:"badge-neutral"};dt.className=`badge ${A[S]||"badge-neutral"}`,dt.textContent=S,w&&(ta.textContent=w),D&&(me.textContent=D),Te.className="ai-voice-ring",S==="Connecting"||S==="Processing"?Te.classList.add("active"):S==="Listening"?Te.classList.add("listening"):S==="Speaking"&&Te.classList.add("speaking")}function ie(){if(!(!s||i||Y||r||de)&&!(!o&&(o=mt(),!o)))try{o.start()}catch{}}function xe(){if(o&&de)try{o.stop()}catch{}de=!1}async function Ke(S,w){if(sa.innerHTML=`<strong>ShopSathi:</strong> ${l(S)}`,p||!m){Y=!1,r=!1,s&&!i&&(W("Listening",p?"Speaker Muted (Text Displayed)":"Speech Output Unavailable","Listening for your voice..."),ie()),w&&w();return}m.cancel(),Y=!0,xe(),W("Speaking","ShopSathi is speaking...","Voice Agent Active • Synthesizing Speech");const D=Hs(S),A=new SpeechSynthesisUtterance(D);A.lang=u,A.rate=1,A.pitch=1;const B=na(u);B&&(A.voice=B),A.onend=()=>{Y=!1,r=!1,s&&!i&&(W("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish"),ie()),w&&w()},A.onerror=()=>{Y=!1,r=!1,s&&!i&&(W("Listening","Listening...","Tap mute or speak"),ie()),w&&w()},m.speak(A)}async function Xe(S){if(!S||!S.trim()||r)return;const w=typeof performance<"u"?performance.now():Date.now();r=!0,xe(),W("Processing","Processing with ShopSathi AI...","Executing API tools..."),aa.innerHTML=`<strong>You:</strong> "${l(S)}"`,pt.style.display="block";try{const D=await At(S),A=typeof performance<"u"?performance.now():Date.now(),B=Math.round(A-w);me&&D.diagnostics&&(me.textContent=`⚡ E2E Latency: ${B}ms (Intent: ${D.diagnostics.intentDetectionMs}ms | API: ${D.diagnostics.apiLatencyMs}ms)`),await Ke(D.text)}catch{r=!1,await Ke("Sorry, I encountered an issue processing that. Please try again.")}}function mt(){const S=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null;if(!S)return W("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge."),null;try{const w=new S;return w.continuous=!0,w.interimResults=!1,w.lang=u,w.onstart=()=>{de=!0,!Y&&!r&&W("Listening","Listening for your voice...","Speak in English, Hindi, or Hinglish")},w.onresult=D=>{if(!D.results||D.results.length===0)return;const A=D.results.length-1,B=D.results[A];if(!B||!B[0])return;const G=B[0].transcript;G&&G.trim()&&!r&&Xe(G.trim())},w.onerror=D=>{de=!1,D.error==="not-allowed"||D.error==="permission-denied"?(W("Error","Microphone Access Denied","Please allow microphone access in your browser settings (click the lock/mic icon in the address bar)."),_e(!1)):D.error==="audio-capture"?(W("Error","No Microphone Detected","No audio capture device found. Please connect a microphone."),_e(!1)):D.error==="network"?(W("Error","Network Error","Speech recognition requires an active internet connection."),_e(!1)):D.error==="no-speech"?s&&!i&&!r&&!Y&&(W("Listening","Listening for speech...","Please speak clearly into your microphone"),ie()):s&&!Y&&!r&&ie()},w.onend=()=>{de=!1,s&&!i&&!r&&!Y&&setTimeout(()=>ie(),150)},w}catch(w){return W("Error","Microphone Initialization Failed",w.message),null}}function vt(){if(s=!0,i=!1,r=!1,Y=!1,de=!1,pt.style.display="block",!(typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null)){s=!1,W("Error","Speech Recognition Not Supported","Browser does not support Web Speech API. Please use Google Chrome or Microsoft Edge.");return}if(P.style.display="none",Ve.style.display="flex",W("Connecting","Initializing Voice Agent...","Requesting microphone permission..."),o=mt(),!o){s=!1,Ve.style.display="none",P.style.display="inline-flex";return}Ke(u==="hi-IN"?"नमस्ते! शॉपसाथी वॉइस सपोर्ट में आपका स्वागत है। मैं आपकी क्या मदद कर सकता हूँ?":"Namaste! ShopSathi Voice Support is active. How can I help you today?",()=>{ie()})}function _e(S=!0){s=!1,r=!1,Y=!1,m&&m.cancel(),xe(),o=null,Ve.style.display="none",P.style.display="inline-flex",S&&W("Ended","Call ended","Tap Start Conversation to reconnect")}return P.addEventListener("click",vt),ue.addEventListener("click",()=>_e(!0)),We.addEventListener("click",()=>{i=!i,i?(lt.textContent="Unmute",We.classList.add("btn-danger"),xe(),W("Connected","Microphone Muted","Tap Unmute to speak")):(lt.textContent="Mute",We.classList.remove("btn-danger"),W("Listening","Listening...","Speak now"),ie())}),$e.addEventListener("click",()=>{p=!p,p?($e.innerHTML="🔇 Speaker Off",$e.classList.add("btn-warning"),m&&m.speaking&&m.cancel(),Y=!1,W("Listening","Speaker Muted","Audio responses will appear as text only"),ie()):($e.innerHTML="🔊 Speaker",$e.classList.remove("btn-warning"),W("Listening","Speaker Active","Listening for speech"))}),e.querySelectorAll(".voice-demo-chip").forEach(S=>{S.addEventListener("click",()=>{const w=S.dataset.speak;s?Xe(w):(vt(),setTimeout(()=>Xe(w),1500))})}),window.addEventListener("open-ai-panel",S=>{const w=(S==null?void 0:S.detail)||{};if(w.mode==="voice"){I();return}if(w.mode==="chat"){O(),w.prefill&&N&&(N.value=`Tell me about ${w.prefill}`,N.focus());return}n||t||C()}),e}function js(e){return e?e.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\*(.*?)\*/g,"<em>$1</em>").replace(/\n\n/g,"<br><br>").replace(/\n/g,"<br>"):""}async function Bs(e){var n,t;e.innerHTML=`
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
            ${Le(4)}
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
            ${Le(8)}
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
            ${Le(4)}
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
            ${Le(4)}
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
                  ${Tt(18)} Chat with ShopSathi
                </button>
                <button type="button" class="btn btn-accent btn-lg" id="home-open-ai-voice">
                  ${Ne(18)} Try Voice Assistant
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
  `,(n=e.querySelector("#home-open-ai-chat"))==null||n.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat"}}))}),(t=e.querySelector("#home-open-ai-voice"))==null||t.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"voice"}}))});try{const[s,i,p,r,u]=await Promise.all([Ta(),ye({sort:"discount_desc",limit:4,page:1}),ye({featured:!0,limit:8,page:1}),ye({sort:"rating_desc",limit:4,page:1}),ye({category:"Electronics",limit:4,page:1})]);Us(e.querySelector("#home-categories-grid"),s),Ce(e.querySelector("#home-deals-grid"),i.items,"Deal"),Ce(e.querySelector("#home-trending-grid"),p.items),Ce(e.querySelector("#home-bestsellers-grid"),r.items,"Top Rated"),Ce(e.querySelector("#home-dept-grid"),u.items)}catch(s){console.error("Failed to populate home storefront:",s)}const a=e.querySelector("#home-dept-grid");e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(s=>{s.addEventListener("click",async()=>{e.querySelectorAll("#home-dept-tabs .dept-tab").forEach(p=>p.classList.remove("active")),s.classList.add("active");const i=s.dataset.cat;a.innerHTML=Le(4);try{const p=await ye({category:i,limit:4,page:1});Ce(a,p.items)}catch{a.innerHTML='<p class="text-secondary">Unable to load category items right now.</p>'}})})}function Us(e,a){!e||!a||(e.innerHTML=a.map(n=>`
    <a href="#/products?category=${encodeURIComponent(n.name)}" class="category-tile card card-hover">
      <div class="category-tile-img-wrap">
        <img
          src="${n.image_url}"
          alt="${n.display_name}"
          onerror="this.onerror=null;this.src='${le}';"
        />
      </div>
      <div class="category-tile-meta">
        <strong>${n.display_name}</strong>
        <span>${n.count} Products</span>
      </div>
    </a>
  `).join(""))}function Ce(e,a,n=null){if(e){if(!a||a.length===0){e.innerHTML='<p class="text-secondary">No products available in this section.</p>';return}e.innerHTML=a.map(t=>je(t,{badgeLabel:n})).join(""),Ue(e)}}function Le(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:200px;margin-bottom:12px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:75%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:8px;"></div>
    </div>`).join("")}let qt=null;async function Gs(e){var R,H;const a=window.location.hash,n=a.indexOf("?"),t=n!==-1?new URLSearchParams(a.slice(n)):new URLSearchParams,s={query:t.get("query")||"",category:t.get("category")||"",subcategory:t.get("subcategory")||"",brand:t.get("brand")||"",minPrice:t.get("min_price")||"",maxPrice:t.get("max_price")||"",minRating:t.get("min_rating")||"",inStock:t.get("in_stock")==="true",returnable:t.get("returnable")==="true",sort:t.get("sort")||"relevance",page:parseInt(t.get("page")||"1",10)||1,limit:16};e.innerHTML=`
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
                <input type="text" id="search-input" class="form-input" placeholder="Name, brand, Hindi tags..." value="${U(s.query)}">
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
                <input type="number" id="min-price" class="form-input" placeholder="Min ₹" min="0" step="100" value="${U(s.minPrice)}">
                <span>–</span>
                <input type="number" id="max-price" class="form-input" placeholder="Max ₹" min="0" step="100" value="${U(s.maxPrice)}">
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
              ${Pt(8)}
            </div>

            <div id="catalog-pagination" class="pagination-bar"></div>
          </div>
        </div>
      </div>
    </div>
  `;const i=e.querySelector("#search-input"),p=e.querySelector("#category-filter"),r=e.querySelector("#subcategory-filter"),u=e.querySelector("#brand-filter"),o=e.querySelector("#min-price"),m=e.querySelector("#max-price"),g=e.querySelector("#rating-filter"),_=e.querySelector("#instock-filter"),E=e.querySelector("#returnable-filter"),T=e.querySelector("#sort-select"),b=e.querySelector("#products-grid"),C=e.querySelector("#result-count"),O=e.querySelector("#active-filters-bar"),I=e.querySelector("#catalog-pagination"),N=e.querySelector("#catalog-sidebar");p.value=s.category,T.value=s.sort,g.value=s.minRating;function d(){var f;const x=[];if(s.query&&x.push({key:"query",label:`Search: "${s.query}"`}),s.category&&x.push({key:"category",label:se(s.category)}),s.subcategory&&x.push({key:"subcategory",label:s.subcategory}),s.brand&&x.push({key:"brand",label:`Brand: ${s.brand}`}),s.minPrice&&x.push({key:"minPrice",label:`Min ₹${s.minPrice}`}),s.maxPrice&&x.push({key:"maxPrice",label:`Max ₹${s.maxPrice}`}),s.minRating&&x.push({key:"minRating",label:`${s.minRating}★+`}),s.inStock&&x.push({key:"inStock",label:"In Stock"}),s.returnable&&x.push({key:"returnable",label:"7-Day Returnable"}),x.length===0){O.style.display="none",O.innerHTML="";return}O.style.display="flex",O.innerHTML=`
      ${x.map(F=>`
        <button type="button" class="filter-chip" data-clear-key="${F.key}">
          <span>${l(F.label)}</span>
          <span aria-hidden="true">&times;</span>
        </button>
      `).join("")}
      <button type="button" class="btn-link-clear" id="inline-clear-filters">Clear All Filters</button>
    `,O.querySelectorAll(".filter-chip").forEach(F=>{F.addEventListener("click",()=>{const M=F.dataset.clearKey;M==="query"&&(s.query="",i.value=""),M==="category"&&(s.category="",s.subcategory="",p.value=""),M==="subcategory"&&(s.subcategory="",r.value=""),M==="brand"&&(s.brand="",u.value=""),M==="minPrice"&&(s.minPrice="",o.value=""),M==="maxPrice"&&(s.maxPrice="",m.value=""),M==="minRating"&&(s.minRating="",g.value=""),M==="inStock"&&(s.inStock=!1,_.checked=!1),M==="returnable"&&(s.returnable=!1,E.checked=!1),s.page=1,y()})}),(f=O.querySelector("#inline-clear-filters"))==null||f.addEventListener("click",L)}function h(x=[],f=[]){const F=s.subcategory;r.innerHTML='<option value="">All Subcategories</option>'+x.map(k=>`<option value="${U(k)}" ${k===F?"selected":""}>${l(k)}</option>`).join("");const M=s.brand;u.innerHTML='<option value="">All Brands</option>'+f.map(k=>`<option value="${U(k)}" ${k===M?"selected":""}>${l(k)}</option>`).join("")}function c(x,f){var M,k;if(x<=1){I.innerHTML="";return}let F="";for(let j=1;j<=x;j++)j===1||j===x||j>=f-1&&j<=f+1?F+=`<button type="button" class="btn btn-sm ${j===f?"btn-primary":"btn-outline"} page-btn" data-page="${j}">${j}</button>`:(j===f-2||j===f+2)&&(F+='<span class="text-secondary" style="padding:0 4px;">...</span>');I.innerHTML=`
      <button type="button" class="btn btn-sm btn-outline" id="pg-prev" ${f===1?"disabled":""}>&larr; Prev</button>
      ${F}
      <button type="button" class="btn btn-sm btn-outline" id="pg-next" ${f===x?"disabled":""}>Next &rarr;</button>
    `,(M=I.querySelector("#pg-prev"))==null||M.addEventListener("click",()=>{s.page>1&&(s.page-=1,y(),window.scrollTo({top:0,behavior:"smooth"}))}),(k=I.querySelector("#pg-next"))==null||k.addEventListener("click",()=>{s.page<x&&(s.page+=1,y(),window.scrollTo({top:0,behavior:"smooth"}))}),I.querySelectorAll(".page-btn").forEach(j=>{j.addEventListener("click",()=>{s.page=parseInt(j.dataset.page,10),y(),window.scrollTo({top:0,behavior:"smooth"})})})}async function y(){var F,M;b.innerHTML=Pt(8),d();const x=e.querySelector("#catalog-heading"),f=e.querySelector("#catalog-breadcrumb-label");if(s.category){const k=se(s.category);x&&(x.textContent=k),f&&(f.textContent=k)}else s.query?(x&&(x.textContent=`Results for "${s.query}"`),f&&(f.textContent="Search")):(x&&(x.textContent="All Products"),f&&(f.textContent="All Products"));try{const k=await ye({query:s.query,category:s.category,subcategory:s.subcategory,brand:s.brand,minPrice:s.minPrice,maxPrice:s.maxPrice,minRating:s.minRating,inStock:s.inStock,returnable:s.returnable,sort:s.sort,page:s.page,limit:s.limit});if(h(k.subcategories,k.brands),!k.items||k.items.length===0){b.innerHTML=`
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h3>No matching products found</h3>
            <p>Try clearing one or more filters or search with a broader keyword.</p>
            <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="empty-clear-btn">Clear All Filters</button>
          </div>`,(F=b.querySelector("#empty-clear-btn"))==null||F.addEventListener("click",L),C.textContent="0 products",I.innerHTML="";return}const j=(k.page-1)*k.limit+1,z=Math.min(k.page*k.limit,k.total);C.textContent=`Showing ${j}–${z} of ${k.total} products`,b.innerHTML=k.items.map(Q=>je(Q)).join(""),Ue(b),c(k.total_pages,k.page)}catch(k){b.innerHTML=`
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">⚠️</div>
          <h3>Failed to load catalog</h3>
          <p>${l(k.message)}</p>
          <button type="button" class="btn btn-primary" style="margin-top:var(--space-4);" id="retry-btn">Try Again</button>
        </div>`,(M=b.querySelector("#retry-btn"))==null||M.addEventListener("click",y)}}function L(){s.query="",s.category="",s.subcategory="",s.brand="",s.minPrice="",s.maxPrice="",s.minRating="",s.inStock=!1,s.returnable=!1,s.sort="relevance",s.page=1,i.value="",p.value="",r.value="",u.value="",o.value="",m.value="",g.value="",_.checked=!1,E.checked=!1,T.value="relevance",y()}function v(){clearTimeout(qt),qt=setTimeout(()=>{s.page=1,y()},300)}i.addEventListener("input",()=>{s.query=i.value.trim(),v()}),p.addEventListener("change",()=>{s.category=p.value,s.subcategory="",s.brand="",s.page=1,y()}),r.addEventListener("change",()=>{s.subcategory=r.value,s.page=1,y()}),u.addEventListener("change",()=>{s.brand=u.value,s.page=1,y()}),o.addEventListener("input",()=>{s.minPrice=o.value,v()}),m.addEventListener("input",()=>{s.maxPrice=m.value,v()}),g.addEventListener("change",()=>{s.minRating=g.value,s.page=1,y()}),_.addEventListener("change",()=>{s.inStock=_.checked,s.page=1,y()}),E.addEventListener("change",()=>{s.returnable=E.checked,s.page=1,y()}),T.addEventListener("change",()=>{s.sort=T.value,s.page=1,y()}),e.querySelectorAll(".budget-chip").forEach(x=>{x.addEventListener("click",()=>{s.maxPrice=x.dataset.max,m.value=x.dataset.max,s.page=1,y()})}),(R=e.querySelector("#clear-all-filters"))==null||R.addEventListener("click",L),(H=e.querySelector("#mobile-filter-toggle"))==null||H.addEventListener("click",()=>{N==null||N.classList.toggle("open")}),await y()}function Pt(e){return Array(e).fill(`
    <div class="skeleton-card">
      <div class="skeleton skeleton-image" style="height:190px;margin-bottom:14px;"></div>
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text" style="width:80%;"></div>
      <div class="skeleton skeleton-text" style="width:45%;margin-top:10px;"></div>
    </div>`).join("")}async function zs(e,a){var t,s,i,p,r,u;const n=(a.id||"").toUpperCase();e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading product details...</p></div>
      </div>
    </div>`;try{const o=await Ia(n),m=o.stock>0,g=Zt(o.price,o.mrp),_=jt(o.product_id),E=Oe(o.image_url),T=o.rating?Number(o.rating).toFixed(1):"4.4",b=o.review_count||0;let C={};if(o.specifications)try{C=JSON.parse(o.specifications)}catch{C={}}e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products?category=${encodeURIComponent(o.category)}">${se(o.category)}</a>
            <span>/</span>
            <span>${l(o.name)}</span>
          </nav>

          <div class="product-detail">
            <!-- Left: Gallery -->
            <div class="product-gallery-col">
              <div class="product-gallery-main card">
                ${g>0?`<span class="product-discount-badge">${g}% OFF</span>`:""}
                <img
                  id="detail-main-img"
                  src="${E}"
                  alt="${l(o.name)}"
                  class="product-detail-img"
                  onerror="this.onerror=null;this.src='${le}';"
                />
              </div>
              <div class="product-gallery-thumbs">
                <button type="button" class="gallery-thumb active" data-img="${E}">
                  <img src="${E}" alt="Front view" onerror="this.onerror=null;this.src='${le}';">
                </button>
                <button type="button" class="gallery-thumb" data-img="${E}" data-zoom="true">
                  <img src="${E}" alt="Detail view" style="transform:scale(1.18);" onerror="this.onerror=null;this.src='${le}';">
                </button>
              </div>
            </div>

            <!-- Right: Info & Actions -->
            <div class="product-detail-info">
              <div class="flex items-center gap-2" style="flex-wrap:wrap;">
                <span class="badge badge-primary">${l(o.brand||"ShopSathi Select")}</span>
                <span class="badge badge-neutral">${l(se(o.category))}</span>
                ${o.subcategory?`<span class="badge badge-accent">${l(o.subcategory)}</span>`:""}
              </div>

              <h1 style="margin-top:var(--space-3);font-size:var(--font-3xl);">${l(o.name)}</h1>

              <div class="detail-rating-row">
                <span class="detail-rating-badge">★ ${T}</span>
                <span class="text-secondary text-sm">${b} demo catalog ratings • ID: ${o.product_id}</span>
              </div>

              <div class="detail-pricing-box">
                <span class="product-detail-price">₹${Number(o.price).toLocaleString("en-IN")}</span>
                ${o.mrp&&o.mrp>o.price?`
                  <span class="detail-mrp">MRP ₹${Number(o.mrp).toLocaleString("en-IN")}</span>
                  <span class="detail-savings">Save ₹${Number(o.mrp-o.price).toLocaleString("en-IN")} (${g}% OFF)</span>
                `:""}
                <p class="text-secondary" style="font-size:0.75rem;margin-top:4px;">Inclusive of all taxes • Free delivery on orders ₹499+</p>
              </div>

              <p class="product-detail-desc">${l(o.description||"No description available.")}</p>

              <div class="product-detail-meta">
                <div class="meta-item">
                  <span class="meta-label">Availability</span>
                  <span class="badge ${m?"badge-success":"badge-error"}">
                    ${m?`In Stock (${o.stock} units)`:"Out of Stock"}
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
                <button type="button" class="btn btn-primary btn-lg" id="add-to-cart-btn" ${m?"":"disabled"} style="flex:1;">
                  Add to Cart
                </button>
                <button type="button" class="btn btn-secondary btn-lg" id="buy-now-btn" ${m?"":"disabled"} style="flex:1;">
                  Buy Now
                </button>
                <button type="button" class="btn btn-outline btn-lg ${_?"active":""}" id="detail-wishlist-btn" title="Save to Wishlist">
                  ${_?"♥ Saved":"♡ Wishlist"}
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
              ${Object.keys(C).length>0?`
                <table class="specs-table">
                  <tbody>
                    ${Object.entries(C).map(([h,c])=>`
                      <tr>
                        <th>${l(h)}</th>
                        <td>${l(String(c))}</td>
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
                <div class="review-score-big">${T}<span>/5</span></div>
                <div>
                  <strong>Demo Catalog Rating</strong>
                  <p class="text-secondary text-sm">Based on ${b} seeded catalog ratings. Verified buyer review submissions will be enabled in a future phase.</p>
                </div>
              </div>
              <div class="demo-review-highlights">
                <div class="review-highlight-item">
                  <strong>Value &amp; Build Quality</strong>
                  <span class="text-secondary text-sm">Backed by ${l(o.brand||"ShopSathi")} quality check &amp; ${o.returnable?"7-day return protection":"hygiene sealed packaging"}.</span>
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
      </div>`;const O=e.querySelector("#detail-main-img");e.querySelectorAll(".gallery-thumb").forEach(h=>{h.addEventListener("click",()=>{e.querySelectorAll(".gallery-thumb").forEach(c=>c.classList.remove("active")),h.classList.add("active"),O&&(O.style.transform=h.dataset.zoom==="true"?"scale(1.14)":"scale(1)")})});const I=e.querySelector("#qty-input");(t=e.querySelector("#qty-minus"))==null||t.addEventListener("click",()=>{const h=parseInt(I.value,10)||1;h>1&&(I.value=String(h-1))}),(s=e.querySelector("#qty-plus"))==null||s.addEventListener("click",()=>{const h=parseInt(I.value,10)||1;h<o.stock&&(I.value=String(h+1))}),(i=e.querySelector("#add-to-cart-btn"))==null||i.addEventListener("click",async()=>{const h=Math.max(1,parseInt(I.value,10)||1);await Be(o,h)&&$(`${o.name} (x${h}) added to cart`,"success")}),(p=e.querySelector("#buy-now-btn"))==null||p.addEventListener("click",async()=>{const h=Math.max(1,parseInt(I.value,10)||1);it(o.product_id)===0&&!await Be(o,h)||(window.location.hash="/checkout")});const N=e.querySelector("#detail-wishlist-btn");N==null||N.addEventListener("click",()=>{const{added:h}=Bt(o);N.classList.toggle("active",h),N.textContent=h?"♥ Saved":"♡ Wishlist",$(h?"Saved to wishlist":"Removed from wishlist","info")}),(r=e.querySelector("#check-pincode-btn"))==null||r.addEventListener("click",()=>{const h=e.querySelector("#pincode-input").value.trim(),c=e.querySelector("#pincode-result");if(!/^[1-9][0-9]{5}$/.test(h)){c.innerHTML='<span style="color:var(--color-error);">Please enter a valid 6-digit Indian PIN code (e.g. 342001 or 110001).</span>';return}const L=["11","40","56","60","50","70","30","34"].includes(h.slice(0,2));c.innerHTML=`<span style="color:var(--color-success);font-weight:600;">✓ Estimated demo delivery to ${h}: ${L?"2–3 business days (Express)":"3–5 business days (Standard)"}. COD &amp; UPI available.</span>`}),(u=e.querySelector("#ask-ai-btn"))==null||u.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel",{detail:{mode:"chat",prefill:`${o.name}`}}))}),is(o.product_id).catch(()=>{});let d=[];try{const h=await Za({mode:"similar",product_id:o.product_id,limit:4});d=h&&Array.isArray(h.items)&&h.items.length>0?h.items:await Ma(o.product_id,4);const c=e.querySelector("#related-products-grid");if(c&&d.length>0){c.innerHTML=d.map(L=>je(L)).join(""),Ue(c);const y=e.querySelector("#compare-similar-btn");y&&(y.style.display="inline-flex",y.addEventListener("click",async()=>{var v;const L=e.querySelector("#detail-compare-box");if(L){L.style.display="block",L.innerHTML='<div class="card"><p class="text-secondary text-sm">Generating side-by-side comparison...</p></div>';try{const R=await es({productIds:[o.product_id,d[0].product_id]}),H=R.products||[],x=R.spec_keys||[];L.innerHTML=`
                <div class="card card-elevated">
                  <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
                    <h3>AI Product Comparison</h3>
                    <button type="button" class="btn btn-ghost btn-sm" id="close-detail-compare">&times;</button>
                  </div>
                  <p class="text-sm" style="margin-bottom:var(--space-4);">${l(R.summary).replace(/\n/g,"<br>")}</p>
                  <div class="admin-table-wrap">
                    <table class="admin-table">
                      <thead>
                        <tr><th>Feature</th>${H.map(f=>`<th>${l(f.name)}</th>`).join("")}</tr>
                      </thead>
                      <tbody>
                        <tr><td>Price</td>${H.map(f=>`<td><strong>₹${Number(f.price).toLocaleString("en-IN")}</strong></td>`).join("")}</tr>
                        <tr><td>MRP</td>${H.map(f=>`<td>₹${Number(f.mrp).toLocaleString("en-IN")}</td>`).join("")}</tr>
                        <tr><td>Rating</td>${H.map(f=>`<td>${f.rating!=null?`★ ${f.rating}`:"N/A"}</td>`).join("")}</tr>
                        <tr><td>Stock</td>${H.map(f=>`<td>${f.in_stock?`${f.stock} units`:"Out of stock"}</td>`).join("")}</tr>
                        ${x.map(f=>`<tr><td>${l(f)}</td>${H.map(F=>{var M;return`<td>${l(((M=F.specifications)==null?void 0:M[f])||"Not specified")}</td>`}).join("")}</tr>`).join("")}
                      </tbody>
                    </table>
                  </div>
                </div>`,(v=L.querySelector("#close-detail-compare"))==null||v.addEventListener("click",()=>{L.style.display="none"})}catch(R){L.innerHTML=`<div class="card"><p class="text-secondary text-sm">${l(R.message||"Comparison unavailable")}</p></div>`}}}))}}catch{}try{const h=await ts(o.product_id,4),c=e.querySelector("#fbt-subtitle"),y=e.querySelector("#fbt-products-grid");h&&h.available&&Array.isArray(h.items)&&h.items.length>0?(c&&(c.textContent=h.message||"Co-ordered by verified customers"),y&&(y.innerHTML=h.items.map(L=>je(L)).join(""),Ue(y))):(c&&(c.textContent=(h==null?void 0:h.message)||"Unavailable — not enough multi-item order history yet."),y&&(y.style.display="none"))}catch{const h=e.querySelector("#fbt-section");h&&(h.style.display="none")}}catch(o){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Product not found</h3>
            <p>${l(o.message)}</p>
            <a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`}}function Ge({title:e,message:a,confirmText:n="Confirm",cancelText:t="Cancel",type:s="danger"}){return new Promise(i=>{const p=document.createElement("div");p.className="modal-overlay",p.innerHTML=`
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <h3 id="modal-title">${e}</h3>
        </div>
        <div class="modal-body">
          <p>${a}</p>
        </div>
        <div class="modal-footer">
          <button class="btn btn-ghost" id="modal-cancel">${t}</button>
          <button class="btn btn-${s}" id="modal-confirm">${n}</button>
        </div>
      </div>
    `,document.body.appendChild(p);const r=()=>{p.style.opacity="0",setTimeout(()=>p.remove(),200)};p.querySelector("#modal-confirm").addEventListener("click",()=>{r(),i(!0)}),p.querySelector("#modal-cancel").addEventListener("click",()=>{r(),i(!1)}),p.addEventListener("click",u=>{u.target===p&&(r(),i(!1))}),setTimeout(()=>p.querySelector("#modal-cancel").focus(),100)})}async function Ws(e){if(!!oe()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your cart...</p></div>
        </div>
      </div>`;try{const t=ee();let s=await Gt();s.items.length===0&&t.length>0&&(s=await ot(t.map(i=>({product_id:i.product_id,quantity:i.quantity})))),pe(s)}catch{}}function n(){var r;const t=ee(),s=Ht(),i=499,p=s>=i;if(t.length===0){e.innerHTML=`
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
              ${t.map(u=>`
                <div class="cart-item card" data-id="${u.product_id}">
                  <div class="cart-item-image">
                    <img
                      src="${Oe(u.image_url)}"
                      alt="${l(u.name)}"
                      style="width:56px;height:56px;object-fit:contain;border-radius:8px;"
                      onerror="this.onerror=null;this.src='${le}';"
                    />
                  </div>
                  <div class="cart-item-info">
                    <h4><a href="#/products/${u.product_id}">${l(u.name)}</a></h4>
                    <p class="text-secondary text-sm">${l(u.brand||se(u.category)||"")}</p>
                    <span class="product-price">₹${Number(u.price).toLocaleString("en-IN")}</span>
                    ${typeof u.stock=="number"&&u.stock<=10?`<span class="text-sm" style="color:var(--color-warning);margin-left:8px;">(${u.stock} left)</span>`:""}
                  </div>
                  <div class="cart-item-qty">
                    <div class="qty-selector">
                      <button type="button" class="btn btn-ghost qty-btn qty-dec" data-id="${u.product_id}" aria-label="Decrease">−</button>
                      <span class="qty-value">${u.quantity}</span>
                      <button type="button" class="btn btn-ghost qty-btn qty-inc" data-id="${u.product_id}" aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div class="cart-item-total">
                    <strong>₹${(u.price*u.quantity).toLocaleString("en-IN")}</strong>
                  </div>
                  <button type="button" class="btn btn-ghost cart-remove-btn" data-id="${u.product_id}" aria-label="Remove">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>`).join("")}
            </div>

            <div class="cart-summary card card-elevated">
              <h3 style="margin-bottom:var(--space-4);">Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal (${t.reduce((u,o)=>u+o.quantity,0)} items)</span>
                <span>₹${s.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${p?"text-success":""}" style="font-weight:600;">${p?"Free":"₹49"}</span>
              </div>
              ${p?"":`<p class="text-secondary text-sm" style="margin-top:4px;">Add ₹${(i-s).toLocaleString("en-IN")} more for Free Delivery.</p>`}
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total</span>
                <span>₹${(s+(p?0:49)).toLocaleString("en-IN")}</span>
              </div>
              <a href="#/checkout" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-4);" id="proceed-checkout-btn">Proceed to Checkout</a>
              <button type="button" class="btn btn-ghost" style="width:100%;margin-top:var(--space-2);font-size:var(--font-sm);" id="clear-cart-btn">Clear Cart</button>
            </div>
          </div>
        </div>
      </div>`,e.querySelectorAll(".qty-dec").forEach(u=>{u.addEventListener("click",async()=>{const o=u.dataset.id,m=ee().find(g=>g.product_id===o);if(m&&m.quantity>1){const g=m.quantity-1;if(oe())try{const _=await _t(o,g);pe(_)}catch(_){$(_.message||"Failed to update quantity","error");return}else St(o,g);n()}})}),e.querySelectorAll(".qty-inc").forEach(u=>{u.addEventListener("click",async()=>{const o=u.dataset.id,m=ee().find(g=>g.product_id===o);if(m){if(typeof m.stock=="number"&&m.quantity>=m.stock){$(`Maximum available stock (${m.stock}) reached`,"warning");return}const g=m.quantity+1;if(oe())try{const _=await _t(o,g);pe(_)}catch(_){$(_.message||"Failed to update quantity","error");return}else St(o,g);n()}})}),e.querySelectorAll(".cart-remove-btn").forEach(u=>{u.addEventListener("click",async()=>{const o=u.dataset.id;if(oe())try{const m=await Oa(o);pe(m)}catch(m){$(m.message||"Failed to remove item","error");return}else ha(o);$("Item removed from cart","info"),n()})}),(r=e.querySelector("#clear-cart-btn"))==null||r.addEventListener("click",async()=>{if(await Ge({title:"Clear Cart",message:"Are you sure you want to remove all items from your cart?",confirmText:"Clear All",type:"danger"})){if(oe())try{const o=await Ra();pe(o)}catch(o){$(o.message||"Failed to clear cart","error");return}else rt();$("Cart cleared","info"),n()}})}n()}async function Vs(e){function a(){const n=ke();if(n.length===0){e.innerHTML=`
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
            <p>${n.length} saved item${n.length!==1?"s":""}</p>
          </div>

          <div class="products-grid">
            ${n.map(t=>{const s=t.stock===void 0||t.stock>0;return`
                <article class="product-card card card-hover" data-id="${t.product_id}">
                  <div class="product-image-wrap">
                    <a href="#/products/${t.product_id}" class="product-image-link">
                      <img src="${Oe(t.image_url)}" alt="${l(t.name)}" class="product-img" onerror="this.onerror=null;this.src='${le}';">
                    </a>
                    <button type="button" class="wishlist-heart-btn active remove-wish-btn" data-id="${t.product_id}" aria-label="Remove from wishlist" title="Remove">
                      &times;
                    </button>
                  </div>
                  <div class="product-info">
                    <div class="product-brand-row">
                      <span class="product-brand">${l(t.brand||se(t.category))}</span>
                      <span class="product-rating-pill"><span class="star-icon">★</span> ${Number(t.rating||4.4).toFixed(1)}</span>
                    </div>
                    <h3 class="product-name"><a href="#/products/${t.product_id}">${l(t.name)}</a></h3>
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
      </div>`,e.querySelectorAll(".remove-wish-btn").forEach(t=>{t.addEventListener("click",()=>{$t(t.dataset.id),$("Removed from wishlist","info"),a()})}),e.querySelectorAll(".move-to-cart-btn").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.id,i=ke().find(r=>r.product_id===s);if(!i)return;const p=it(s);if(typeof i.stock=="number"&&p>=i.stock){$(`Maximum stock (${i.stock}) already in cart`,"warning");return}Nt(i,1),$t(s),$(`${i.name} moved to cart`,"success"),a()})})}a()}function Js(){return typeof crypto<"u"&&crypto.randomUUID?`chk-${crypto.randomUUID()}`:`chk-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}async function Ks(e){var N,d,h;if(!K()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required for Checkout</h3>
            <p>Please sign in to place your order securely.</p>
            <a href="#/login?redirect=/checkout" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In to Continue</a>
          </div>
        </div>
      </div>`;return}const a=!!oe(),n=ae();let t=[];if(a)try{const c=ee();let y=await Gt();y.items.length===0&&c.length>0&&(y=await ot(c.map(L=>({product_id:L.product_id,quantity:L.quantity})))),pe(y),t=await Ee().catch(()=>[])}catch{}const s=ee(),i=Ht(),p=i>=499,u=i+(p?0:49);if(s.length===0){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🛒</div>
            <h3>Nothing to checkout</h3>
            <p>Add some products to your cart before checking out.</p>
            <a href="#/products" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Browse Products</a>
          </div>
        </div>
      </div>`;return}const o=Js(),m=t.find(c=>c.is_default)||t[0]||null;e.innerHTML=`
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
                  ${t.map(c=>`
                    <label class="saved-address-option">
                      <input type="radio" name="selected_address" value="${c.address_id}" ${m&&m.address_id===c.address_id?"checked":""}>
                      <div class="address-card" style="width:100%;">
                        <div class="flex items-center gap-2">
                          <span class="badge badge-neutral">${l(c.label)}</span>
                          <strong>${l(c.full_name)}</strong>
                          ${c.is_default?'<span class="badge badge-success">Default</span>':""}
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:4px;">
                          ${l(c.address_line1)}, ${l(c.city)}, ${l(c.state)} — <strong>${l(c.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Mobile: ${l(c.phone)}</p>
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
                  <input type="text" id="checkout-name" class="form-input" value="${U((n==null?void 0:n.name)||"")}" placeholder="e.g. Mahendra Gurjar">
                </div>
                <div class="form-group">
                  <label class="form-label" for="checkout-phone">Mobile Number (10 digits) *</label>
                  <input type="tel" id="checkout-phone" class="form-input" value="${U((n==null?void 0:n.phone)||"")}" placeholder="9876543210">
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
                      <span class="text-secondary text-sm">Only active real payment method. Order is confirmed now; payment starts <strong>Pending</strong> until collected at delivery — ₹${u.toLocaleString("en-IN")}.</span>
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
              ${s.map(c=>`
                <div class="summary-item">
                  <div>
                    <span class="text-sm">${l(c.name)}</span>
                    <span class="text-secondary text-sm"> × ${c.quantity}</span>
                  </div>
                  <span class="text-sm">₹${(c.price*c.quantity).toLocaleString("en-IN")}</span>
                </div>`).join("")}
              <div class="divider"></div>
              <div class="summary-row">
                <span>Subtotal</span>
                <span>₹${i.toLocaleString("en-IN")}</span>
              </div>
              <div class="summary-row">
                <span>Delivery</span>
                <span class="${p?"text-success":""}" style="font-weight:600;">${p?"Free":"₹49"}</span>
              </div>
              <div class="divider"></div>
              <div class="summary-row summary-total">
                <span>Total Payable</span>
                <span>₹${u.toLocaleString("en-IN")}</span>
              </div>
              <div id="checkout-error" class="auth-error-msg" style="display:none;margin-top:var(--space-3);"></div>
              <button type="button" class="btn btn-primary btn-lg" style="width:100%;margin-top:var(--space-5);" id="place-order-btn">
                Place Order — ₹${u.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>`;const g=e.querySelector("#new-address-section");e.querySelectorAll('input[name="selected_address"]').forEach(c=>{c.addEventListener("change",()=>{g&&(g.style.display=c.value==="__NEW__"?"block":"none")})});const _=e.querySelector("#place-order-btn"),E=e.querySelector("#checkout-error"),T=e.querySelector("#demo-payment-panel"),b=e.querySelector("#demo-outcome-box");let C="demo_upi";function O(){var L;const y=(((L=e.querySelector('input[name="payment"]:checked'))==null?void 0:L.value)||"cod")==="demo_online";T&&(T.style.display=y?"block":"none"),_&&(_.textContent=y?"Select COD Above to Place Real Order":`Place COD Order — ₹${u.toLocaleString("en-IN")}`),E.style.display="none"}e.querySelectorAll('input[name="payment"]').forEach(c=>{c.addEventListener("change",O)}),O(),e.querySelectorAll(".demo-channel-btn").forEach(c=>{c.addEventListener("click",()=>{C=c.dataset.channel||"demo_upi",e.querySelectorAll(".demo-channel-btn").forEach(y=>y.classList.toggle("active",y===c))})}),(N=e.querySelector("#switch-to-cod-btn"))==null||N.addEventListener("click",()=>{const c=e.querySelector('input[name="payment"][value="cod"]');c&&(c.checked=!0,O(),$("Switched to Cash on Delivery (COD)","info"))});async function I(c){if(b){b.style.display="block",b.className="demo-outcome-banner",b.innerHTML="Running DEMO MODE simulation...";try{const y=await Va({channel:C,outcome:c,amount:u}),L=y.simulated_outcome==="DEMO_SUCCESS";b.className=`demo-outcome-banner ${L?"success":"failed"}`,b.innerHTML=`
        <strong>${L?"✓ Simulated Payment Success (DEMO MODE)":"✕ Simulated Payment Failure (DEMO MODE)"}</strong>
        <div style="margin-top:4px;">Attempt ID: <code>${l(y.attempt_id)}</code> • Channel: <strong>${l(y.channel)}</strong> • Amount: ₹${Number(y.amount).toLocaleString("en-IN")}</div>
        <div style="margin-top:4px;font-weight:600;">${l(y.disclaimer)} Real order payment status was NOT marked Paid.</div>
      `}catch(y){b.className="demo-outcome-banner failed",b.textContent=y.message||"Demo simulation failed."}}}(d=e.querySelector("#demo-sim-success-btn"))==null||d.addEventListener("click",()=>I("success")),(h=e.querySelector("#demo-sim-fail-btn"))==null||h.addEventListener("click",()=>I("failed")),_==null||_.addEventListener("click",async()=>{var R,H;E.style.display="none";const c=e.querySelector('input[name="selected_address"]:checked'),y=c?c.value:"__NEW__",L=((R=e.querySelector('input[name="payment"]:checked'))==null?void 0:R.value)||"cod";if(L!=="cod"){E.textContent="Online Payment is in DEMO MODE only and cannot submit a real paid order. Use the simulation buttons above or select Cash on Delivery (COD).",E.style.display="block",$("Select Cash on Delivery (COD) to place a real order","info");return}const v={payment_method:L,idempotency_key:o,items:s.map(x=>({product_id:x.product_id,quantity:x.quantity}))};if(y&&y!=="__NEW__")v.address_id=y;else{const x=e.querySelector("#checkout-name").value.trim(),f=e.querySelector("#checkout-phone").value.trim(),F=e.querySelector("#checkout-address").value.trim(),M=e.querySelector("#checkout-city").value.trim(),k=e.querySelector("#checkout-state").value.trim(),j=e.querySelector("#checkout-pin").value.trim();if(!x||!f||!F||!M||!k||!/^\d{6}$/.test(j)){E.textContent="Please complete all shipping fields including a valid 6-digit PIN code.",E.style.display="block";return}if(a&&((H=e.querySelector("#save-new-address-cb"))!=null&&H.checked))try{const z=await Ut({label:"Home",full_name:x,phone:f,address_line1:F,city:M,state:k,pincode:j,is_default:t.length===0});v.address_id=z.address_id}catch{v.shipping_address={full_name:x,phone:f,address_line1:F,city:M,state:k,pincode:j}}else v.shipping_address={full_name:x,phone:f,address_line1:F,city:M,state:k,pincode:j}}_.disabled=!0,_.textContent="Placing Order...";try{const x=await Na(v);rt(),$(`Order ${x.order_id} placed successfully!`,"success"),window.location.hash=`/order-confirmation/${x.order_id}`}catch(x){E.textContent=x.message||"Unable to place order. Please check stock and try again.",E.style.display="block",$(x.message||"Checkout failed","error"),_.disabled=!1,_.textContent=`Place COD Order — ₹${u.toLocaleString("en-IN")}`}})}async function Xs(e,a){const n=(a.id||"").toUpperCase();if(!K()){window.location.hash=`/login?redirect=/order-confirmation/${n}`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:780px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading your confirmation...</p></div>
      </div>
    </div>`;try{const t=await Re(n),s=t.shipping_address||{},i=t.items&&t.items.length>0?t.items:[{product_id:t.product_id,product_name:t.product_name,quantity:t.quantity,unit_price:t.amount/Math.max(1,t.quantity),line_total:t.amount}],p=t.payment_status||"Pending",r=p==="Paid"?"COD • Payment Collected":p==="Cancelled"?"COD • Cancelled":"COD • Payment Pending (Pay on Delivery)",u=p==="Paid"?"badge-success":p==="Cancelled"?"badge-error":"badge-warning";e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:820px;">
          <div class="card card-elevated confirmation-hero" style="text-align:center;margin-bottom:var(--space-6);">
            <div class="confirmation-check">✓</div>
            <h1 style="margin-bottom:var(--space-2);">Order Placed Successfully!</h1>
            <p class="text-secondary">Thank you for shopping with ShopSathi AI. Your order has been saved to your account.</p>
            <div class="flex items-center justify-center gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
              <span class="badge badge-primary" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-order-id">Order ID: ${l(t.order_id)}</span>
              <span class="badge badge-success" style="font-size:0.9rem;padding:6px 14px;">Status: ${l(t.status)}</span>
              <span class="badge ${u}" style="font-size:0.9rem;padding:6px 14px;" id="confirmed-payment-badge">${l(r)}</span>
            </div>
          </div>

          <div class="order-detail-grid">
            <div class="card">
              <h3 style="margin-bottom:var(--space-4);">Items Ordered</h3>
              ${i.map(o=>`
                <div class="detail-row">
                  <div>
                    <a href="#/products/${o.product_id}"><strong>${l(o.product_name)}</strong></a>
                    <div class="text-secondary text-sm">Qty: ${o.quantity} × ₹${Number(o.unit_price).toLocaleString("en-IN")}</div>
                  </div>
                  <strong>₹${Number(o.line_total).toLocaleString("en-IN")}</strong>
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
                  <strong>${l(t.expected_delivery||"3-5 business days")}</strong>
                </div>
                <div class="detail-row">
                  <span>Recipient</span>
                  <span>${l(s.full_name||t.customer_id)}</span>
                </div>
                ${s.address_line1?`
                  <div class="detail-row" style="align-items:flex-start;">
                    <span>Address</span>
                    <span style="text-align:right;max-width:240px;">
                      ${l(s.address_line1)}, ${l(s.city)}, ${l(s.state)} - ${l(s.pincode)}
                    </span>
                  </div>
                `:""}
                ${t.payment_reference?`
                  <div class="detail-row">
                    <span>Reference</span>
                    <span class="text-sm">${l(t.payment_reference)}</span>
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
            <p>${l(t.message)}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">Go to My Orders</a>
          </div>
        </div>
      </div>`}}const Qs=["ORD1001","ORD1002","ORD1003","ORD1004","ORD1005"],et=10;async function Ys(e){if(!K()){e.innerHTML=`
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
    </div>`;const a=e.querySelector("#orders-container"),n=e.querySelector("#order-lookup-input"),t=e.querySelector("#order-lookup-btn"),s=e.querySelector("#status-filter");let i=[],p=1,r="ALL";const u=()=>{const g=n.value.trim();g&&(window.location.hash=`/orders/${g.toUpperCase()}`)};t.addEventListener("click",u),n.addEventListener("keydown",g=>{g.key==="Enter"&&u()}),s.addEventListener("change",g=>{r=g.target.value,p=1,m()});function o(){return r==="ALL"?i:r==="Returned"?i.filter(g=>g.status==="Returned"||g.status==="Return Requested"):i.filter(g=>g.status===r)}function m(){const g=o(),_=g.length,E=Math.ceil(_/et)||1;if(p>E&&(p=E),p<1&&(p=1),_===0){a.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">📦</div>
          <h3>No orders found</h3>
          <p>${r!=="ALL"?`No orders with status "${r}".`:"When you place orders, they'll appear here."}</p>
          ${r!=="ALL"?'<button class="btn btn-secondary" style="margin-top:var(--space-4);" id="reset-filter-btn">Show All Orders</button>':'<a href="#/products" class="btn btn-primary" style="margin-top:var(--space-4);">Start Shopping</a>'}
        </div>`;const N=a.querySelector("#reset-filter-btn");N&&N.addEventListener("click",()=>{s.value="ALL",r="ALL",m()});return}const T=(p-1)*et,b=Math.min(T+et,_),C=g.slice(T,b);a.innerHTML=`
      <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);flex-wrap:wrap;gap:var(--space-2);">
        <span class="text-secondary text-sm">
          Showing <strong>${T+1}–${b}</strong> of <strong>${_}</strong> orders
        </span>
        <span class="badge badge-neutral">Page ${p} of ${E}</span>
      </div>

      <div class="orders-list">
        ${C.map(N=>en(N)).join("")}
      </div>

      ${E>1?`
        <div class="pagination flex items-center justify-center gap-2" style="margin-top:var(--space-8);flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="prev-page-btn" ${p===1?"disabled":""}>← Previous</button>
          ${Zs(p,E)}
          <button class="btn btn-secondary btn-sm" id="next-page-btn" ${p===E?"disabled":""}>Next →</button>
        </div>`:""}
    `;const O=a.querySelector("#prev-page-btn"),I=a.querySelector("#next-page-btn");O&&O.addEventListener("click",()=>{p>1&&(p--,m(),window.scrollTo({top:0,behavior:"smooth"}))}),I&&I.addEventListener("click",()=>{p<E&&(p++,m(),window.scrollTo({top:0,behavior:"smooth"}))}),a.querySelectorAll(".page-num-btn").forEach(N=>{N.addEventListener("click",d=>{const h=parseInt(d.target.dataset.page,10);h&&h!==p&&(p=h,m(),window.scrollTo({top:0,behavior:"smooth"}))})})}try{const g=ae();let _=[];if(g&&g.customer_id)try{_=await Ha(g.customer_id)}catch{_=await Fe()}else try{_=await Fe()}catch{_=(await Promise.allSettled(Qs.map(b=>Re(b)))).filter(b=>b.status==="fulfilled").map(b=>b.value)}i=(_||[]).sort((E,T)=>new Date(T.order_date)-new Date(E.order_date)),m()}catch(g){a.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">⚠️</div>
        <h3>Failed to load orders</h3>
        <p>${g.message}</p>
        <button class="btn btn-primary" style="margin-top:var(--space-4);" onclick="location.reload()">Try Again</button>
      </div>`}}function Zs(e,a){let n="";for(let t=1;t<=a;t++)t===1||t===a||t>=e-1&&t<=e+1?n+=`<button class="btn btn-sm ${t===e?"btn-primary":"btn-secondary"} page-num-btn" data-page="${t}">${t}</button>`:(t===e-2||t===e+2)&&(n+='<span class="text-secondary" style="padding:0 0.3rem;">...</span>');return n}function en(e){const a=tn(e.status),n=new Date(e.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});return`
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
          <span style="font-size:1.5rem;">${an(e.product_name)}</span>
          <div>
            <strong>${e.product_name}</strong>
            <div class="text-secondary text-sm">Qty: ${e.quantity} • ${n}</div>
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
    </div>`}function tn(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function an(e){if(!e)return"📦";const a=e.toLowerCase();return a.includes("headphone")||a.includes("watch")||a.includes("smart")?"🎧":a.includes("shoe")||a.includes("running")?"👟":a.includes("shirt")||a.includes("cotton")?"👔":a.includes("bottle")||a.includes("pillow")?"🏠":"📦"}const sn=["Order Placed","Confirmed","Packed","Shipped","Out for Delivery","Delivered"];async function nn(e,a){var t;const n=(t=a.id)==null?void 0:t.toUpperCase();if(!K()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your orders and account information.</p>
            <a href="#/login?redirect=/orders/${n}" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Checking your order...</p></div>
      </div>
    </div>`;try{const s=await Re(n);ea(e,s)}catch(s){const i=s.status===403||s.message&&s.message.includes("Access denied");e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <a href="#/orders" class="back-link">&larr; Back to Orders</a>
          <div class="empty-state" style="min-height:50vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>${i?"Order Access Restricted":"Order not found"}</h3>
            <p>${i?"You can only view orders associated with your account.":s.message||"Order not found."}</p>
            <a href="#/orders" class="btn btn-primary" style="margin-top:var(--space-4);">View My Orders</a>
          </div>
        </div>
      </div>`}}function ea(e,a){var o,m;const n=rn(a.status),t=["Pending","Processing","Order Placed","Confirmed","Preparing to Ship","Packed"].includes(a.status),s=a.status==="Delivered",i=new Date(a.order_date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"}),p=on(a.status),r=a.items&&a.items.length>0?a.items:[{product_id:a.product_id,product_name:a.product_name,quantity:a.quantity,unit_price:a.amount/Math.max(1,a.quantity),line_total:a.amount}],u=a.shipping_address||null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <a href="#/orders" class="back-link">&larr; Back to Orders</a>

        <div class="order-detail-header">
          <div>
            <h1>Order ${a.order_id}</h1>
            <p class="text-secondary">Placed on ${i}</p>
          </div>
          <span class="badge ${n.badge}" style="font-size:var(--font-sm);padding:8px 16px;">${n.icon} ${a.status}</span>
        </div>

        <!-- Timeline -->
        <div class="card" style="margin-bottom:var(--space-6);">
          <h3 style="margin-bottom:var(--space-6);">Order Timeline</h3>
          <div class="order-timeline">
            ${sn.map((g,_)=>{const E=_<=p,T=_===p,b=a.status==="Cancelled";return a.status==="Returned"||a.status,b&&_>0?_===1?`
                  <div class="timeline-step cancelled">
                    <div class="timeline-dot cancelled"></div>
                    <div class="timeline-label">
                      <strong>Cancelled</strong>
                      <span>Order has been cancelled</span>
                    </div>
                  </div>`:"":`
                <div class="timeline-step ${E?"complete":""} ${T?"current":""}">
                  <div class="timeline-dot ${E?"complete":""} ${T?"current":""}"></div>
                  <div class="timeline-label">
                    <strong>${g}</strong>
                    ${T?'<span class="text-primary" style="font-size:0.75rem;">Current</span>':""}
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
              ${r.map(g=>`
                <div class="detail-row">
                  <a href="#/products/${g.product_id}"><strong>${g.product_name}</strong> <span class="text-secondary text-sm">× ${g.quantity}</span></a>
                  <strong>₹${Number(g.line_total).toLocaleString("en-IN")}</strong>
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
              ${u&&u.address_line1?`
                <div class="detail-row" style="align-items:flex-start;">
                  <span>Shipping To</span>
                  <span style="text-align:right;max-width:260px;">${u.full_name||""}, ${u.address_line1}, ${u.city||""}, ${u.state||""} ${u.pincode||""}</span>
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
    </div>`,(o=e.querySelector("#cancel-order-btn"))==null||o.addEventListener("click",async()=>{if(await Ge({title:`Cancel Order ${a.order_id}?`,message:`Are you sure you want to cancel order ${a.order_id}? Any charged amount will be refunded within 3-5 business days.`,confirmText:"Yes, Cancel Order",type:"danger"}))try{const _=await zt(a.order_id);$(_.message||"Order cancelled successfully","success");const E=await Re(a.order_id);ea(e,E)}catch(_){$(_.message||"Failed to cancel order","error")}}),(m=e.querySelector("#ask-ai-order"))==null||m.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))})}function rn(e){return{Pending:{badge:"badge-neutral",icon:"⏳"},Processing:{badge:"badge-primary",icon:"🔄"},"Order Placed":{badge:"badge-primary",icon:"📋"},Confirmed:{badge:"badge-primary",icon:"✅"},Packed:{badge:"badge-accent",icon:"📦"},Shipped:{badge:"badge-accent",icon:"🚛"},"Out for Delivery":{badge:"badge-warning",icon:"🚚"},Delivered:{badge:"badge-success",icon:"✅"},Cancelled:{badge:"badge-error",icon:"❌"},Returned:{badge:"badge-neutral",icon:"↩️"},"Return Requested":{badge:"badge-warning",icon:"↩️"}}[e]||{badge:"badge-neutral",icon:"📋"}}function on(e){return{Pending:0,"Order Placed":0,Processing:0,Confirmed:1,Packed:2,Shipped:3,"Out for Delivery":4,Delivered:5}[e]??-1}async function cn(e){if(!K()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view return eligibility and refund details.</p>
            <a href="#/login?redirect=/returns" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Login to continue</a>
          </div>
        </div>
      </div>`;return}const a=window.location.hash,n=a.indexOf("?"),t=n!==-1?new URLSearchParams(a.slice(n)):new URLSearchParams,s=t.get("order")||"",i=t.get("action")||"";e.innerHTML=`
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
                <input type="text" id="refund-order-id" class="form-input" placeholder="e.g. ORD1004" value="${i==="refund"?s:""}" style="max-width:250px;">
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
    </div>`;let p="";e.querySelector("#check-eligibility-btn").addEventListener("click",async()=>{const r=e.querySelector("#return-order-id").value.trim().toUpperCase();if(!r){$("Please enter an Order ID","warning");return}p=r;const u=e.querySelector("#eligibility-result"),o=e.querySelector("#return-step-2"),m=e.querySelector("#return-step-3"),g=e.querySelector("#return-result");o.style.display="block",m.style.display="none",g.style.display="none",u.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking eligibility...</span></div>';try{const _=await Wt(r);_.eligible?(u.innerHTML=`
          <div class="eligibility-card eligible">
            <span class="badge badge-success">✅ Eligible for Return</span>
            <p style="margin-top:var(--space-2);">${_.reason}</p>
            ${_.days_since_delivery!==null?`<p class="text-secondary text-sm">Days since delivery: ${_.days_since_delivery}</p>`:""}
          </div>`,m.style.display="block"):u.innerHTML=`
          <div class="eligibility-card ineligible">
            <span class="badge badge-error">❌ Not Eligible</span>
            <p style="margin-top:var(--space-2);">${_.reason}</p>
          </div>`}catch(_){u.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${_.message}</p></div>`}}),e.querySelector("#submit-return-btn").addEventListener("click",async()=>{const r=e.querySelector("#return-reason").value.trim();if(!r){$("Please enter a reason for return","warning");return}if(!await Ge({title:"Create Return Request?",message:`Are you sure you want to create a return request for order ${p}?`,confirmText:"Yes, Submit Return",type:"primary"}))return;const o=e.querySelector("#return-result");o.style.display="block",o.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Submitting return request...</span></div>';try{const m=await Vt(p,r);e.querySelector("#return-reason").value="",o.innerHTML=`
        <div class="return-success-card card card-elevated" style="margin-top:var(--space-4);">
          <span style="font-size:2rem;">🎉</span>
          <h3>Return Request Submitted!</h3>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Return ID</span><strong>${m.return_id}</strong></div>
            <div class="detail-row"><span>Order</span><span>${m.order_id}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${m.status}</span></div>
            <div class="detail-row"><span>Reason</span><span>${m.reason}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${m.message}</p>
        </div>`,$("Return request submitted successfully!","success")}catch(m){o.innerHTML=`<div class="eligibility-card ineligible"><span class="badge badge-error">Error</span><p>${m.message}</p></div>`,$(m.message||"Failed to create return","error")}}),e.querySelector("#check-refund-btn").addEventListener("click",async()=>{const r=e.querySelector("#refund-order-id").value.trim().toUpperCase();if(!r){$("Please enter an Order ID","warning");return}const u=e.querySelector("#refund-result");u.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Checking refund status...</span></div>';try{const o=await Jt(r);u.innerHTML=`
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
        </div>`}catch(o){u.innerHTML=`<div class="eligibility-card ineligible"><p>${o.message}</p></div>`}}),e.querySelector("#return-ai-btn").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),s&&i!=="refund"&&e.querySelector("#check-eligibility-btn").click(),s&&i==="refund"&&e.querySelector("#check-refund-btn").click()}async function ln(e){var a,n,t,s;if(!K()){e.innerHTML=`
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
              <input type="text" id="ticket-customer-id" class="form-input" placeholder="e.g. CUST101" value="${((a=ae())==null?void 0:a.customer_id)||""}">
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
    </div>`,(n=e.querySelector("#scroll-to-ticket"))==null||n.addEventListener("click",()=>{var i;(i=e.querySelector("#ticket-create-section"))==null||i.scrollIntoView({behavior:"smooth"})}),(t=e.querySelector("#scroll-to-check"))==null||t.addEventListener("click",()=>{var i;(i=e.querySelector("#ticket-check-section"))==null||i.scrollIntoView({behavior:"smooth"})}),(s=e.querySelector("#open-ai-support"))==null||s.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("open-ai-panel"))}),e.querySelector("#create-ticket-btn").addEventListener("click",async()=>{const i=e.querySelector("#ticket-customer-id").value.trim(),p=e.querySelector("#ticket-category").value,r=e.querySelector("#ticket-order-id").value.trim(),u=e.querySelector("#ticket-description").value.trim(),o=e.querySelector("#ticket-priority").value,m=e.querySelector("#ticket-create-result");if(!i||!u){$("Please fill Customer ID and Description","warning");return}m.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Creating ticket...</span></div>';try{const g=await Kt({customerId:i,description:u,category:p||void 0,priority:o,orderId:r||void 0});e.querySelector("#ticket-description").value="";const _=e.querySelector("#ticket-order-id");_&&(_.value=""),m.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>✅ Ticket Created</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket ID</span><strong>${g.ticket_id}</strong></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${g.priority}</span></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-success">${g.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${g.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${g.message}</p>
        </div>`,$("Support ticket created!","success")}catch(g){m.innerHTML=`<div class="eligibility-card ineligible"><p>${g.message}</p></div>`,$(g.message||"Failed to create ticket","error")}}),e.querySelector("#check-ticket-btn").addEventListener("click",async()=>{const i=e.querySelector("#check-ticket-id").value.trim();if(!i){$("Please enter a Ticket ID","warning");return}const p=e.querySelector("#ticket-check-result");p.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Loading ticket...</span></div>';try{const r=await Xt(i),u=r.status==="Escalated"?"badge-warning":r.status==="Resolved"?"badge-success":"badge-primary";p.innerHTML=`
        <div class="card card-elevated">
          <div class="detail-rows">
            <div class="detail-row"><span>Ticket</span><strong>${r.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge ${u}">${r.status}</span></div>
            <div class="detail-row"><span>Priority</span><span class="badge badge-primary">${r.priority}</span></div>
            <div class="detail-row"><span>Category</span><span>${r.category}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${r.assigned_to}</span></div>
            <div class="detail-row"><span>Description</span><span class="text-sm">${r.description}</span></div>
            ${r.reason_for_escalation?`<div class="detail-row"><span>Escalation Reason</span><span class="text-sm">${r.reason_for_escalation}</span></div>`:""}
          </div>
        </div>`}catch(r){p.innerHTML=`<div class="eligibility-card ineligible"><p>${r.message}</p></div>`}}),e.querySelector("#escalate-btn").addEventListener("click",async()=>{const i=e.querySelector("#escalate-ticket-id").value.trim();if(!i){$("Please enter a Ticket ID","warning");return}if(!await Ge({title:"Escalate to Human Support?",message:`This will escalate ticket ${i} to a Tier 2 Human Support Agent. Continue?`,confirmText:"Yes, Escalate",type:"primary"}))return;const r=e.querySelector("#escalate-result");r.innerHTML='<div class="flex items-center gap-3"><div class="spinner"></div><span>Escalating...</span></div>';try{const u=await Qt(i);r.innerHTML=`
        <div class="return-success-card card card-elevated">
          <h4>👨‍💼 Ticket Escalated</h4>
          <div class="detail-rows" style="margin-top:var(--space-3);">
            <div class="detail-row"><span>Ticket</span><strong>${u.ticket_id}</strong></div>
            <div class="detail-row"><span>Status</span><span class="badge badge-warning">${u.status}</span></div>
            <div class="detail-row"><span>Assigned To</span><span>${u.assigned_to}</span></div>
          </div>
          <p class="text-secondary text-sm" style="margin-top:var(--space-3);">${u.message}</p>
        </div>`,$("Ticket escalated to human support","success")}catch(u){r.innerHTML=`<div class="eligibility-card ineligible"><p>${u.message}</p></div>`,$(u.message||"Failed to escalate","error")}})}async function dn(e){const a=ae();if(!K()||!a){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Login Required</h3>
            <p>Please log in to view your account profile and saved addresses.</p>
            <a href="#/login?redirect=/profile" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}const n=!!oe();let t=a,s=[],i=0,p=null;if(e.innerHTML=`
    <div class="page-content">
      <div class="container" style="max-width:880px;">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading profile...</p></div>
      </div>
    </div>`,n)try{const[u,o,m,g]=await Promise.all([La(),Ee().catch(()=>[]),Fe().catch(()=>[]),os().catch(()=>null)]);t=u,wt(u),s=o||[],i=Array.isArray(m)?m.length:0,p=g}catch{}else try{const u=await Fe();i=Array.isArray(u)?u.length:0}catch{i=0}function r(){var m,g,_,E,T,b;const u=(t.role||"customer").toLowerCase()==="admin"?"Administrator":"Verified Customer";e.innerHTML=`
      <div class="page-content">
        <div class="container" style="max-width:900px;">
          <div class="page-header flex items-center justify-between" style="flex-wrap:wrap;gap:var(--space-4);">
            <div>
              <h1>My Account</h1>
              <p class="text-secondary text-sm">Manage your profile details, saved delivery addresses, and orders.</p>
            </div>
            ${He()?'<a href="#/admin" class="btn btn-primary" id="profile-admin-btn">Open Admin Dashboard →</a>':""}
          </div>

          <div class="profile-grid">
            <!-- Account Overview + Edit Form -->
            <section class="card">
              <div class="profile-header">
                <div class="profile-avatar">
                  <span>${l((t.name||"?").charAt(0).toUpperCase())}</span>
                </div>
                <div>
                  <h2 id="profile-display-name">${l(t.name)}</h2>
                  <div class="flex items-center gap-2" style="margin-top:var(--space-1);flex-wrap:wrap;">
                    <span class="badge badge-primary">${l(t.customer_id)}</span>
                    <span class="badge ${He()?"badge-warning":"badge-accent"}">${u}</span>
                    <span class="badge badge-neutral">${i} Orders</span>
                  </div>
                </div>
              </div>

              <div class="divider"></div>

              <form id="profile-update-form" style="margin-top:var(--space-4);">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label" for="prof-name">Full Name</label>
                    <input type="text" id="prof-name" class="form-input" value="${U(t.name)}" required minlength="2" ${n?"":"disabled"}>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="prof-phone">Mobile Number</label>
                    <input type="tel" id="prof-phone" class="form-input" value="${U(t.phone||"")}" required minlength="10" ${n?"":"disabled"}>
                  </div>
                </div>
                <div class="form-group" style="margin-top:var(--space-3);">
                  <label class="form-label">Email Address</label>
                  <input type="email" class="form-input" value="${U(t.email||"")}" disabled>
                </div>
                ${n?'<button type="submit" class="btn btn-primary" id="save-profile-btn" style="margin-top:var(--space-4);">Save Profile Changes</button>':'<p class="text-secondary text-sm" style="margin-top:var(--space-3);">Sign in via password to edit your profile and manage saved addresses.</p>'}
              </form>
            </section>

            <!-- Address Book -->
            <section class="card">
              <div class="flex items-center justify-between" style="margin-bottom:var(--space-4);">
                <h3>Saved Delivery Addresses</h3>
                ${n?'<button type="button" class="btn btn-outline btn-sm" id="toggle-add-addr-btn">+ Add Address</button>':""}
              </div>

              ${n?`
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
                      <input type="text" id="addr-name" class="form-input" value="${U(t.name)}" required>
                    </div>
                  </div>
                  <div class="form-row" style="margin-top:var(--space-3);">
                    <div class="form-group">
                      <label class="form-label">Phone (10 digits) *</label>
                      <input type="tel" id="addr-phone" class="form-input" value="${U(t.phone||"")}" required>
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
                  ${s.length===0?'<p class="text-secondary text-sm">No saved addresses yet. Add one above for faster checkout.</p>':s.map(C=>`
                      <div class="address-card ${C.is_default?"default":""}" data-addr-id="${C.address_id}">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="badge badge-neutral">${l(C.label)}</span>
                            <strong>${l(C.full_name)}</strong>
                            ${C.is_default?'<span class="badge badge-success">Default</span>':""}
                          </div>
                          <div class="flex gap-2">
                            ${C.is_default?"":`<button type="button" class="btn btn-ghost btn-sm set-default-addr" data-id="${C.address_id}">Make Default</button>`}
                            <button type="button" class="btn btn-ghost btn-sm delete-addr-btn" style="color:var(--color-error);" data-id="${C.address_id}">Delete</button>
                          </div>
                        </div>
                        <p class="text-secondary text-sm" style="margin-top:6px;">
                          ${l(C.address_line1)}${C.address_line2?`, ${l(C.address_line2)}`:""},
                          ${l(C.city)}, ${l(C.state)} — <strong>${l(C.pincode)}</strong>
                        </p>
                        <p class="text-secondary text-sm">Phone: ${l(C.phone)}</p>
                      </div>
                    `).join("")}
                </div>
              `:'<p class="text-secondary text-sm">Address book requires a signed-in JWT session.</p>'}
            </section>
          </div>

          ${n&&p?`
            <section class="card" style="margin-top:var(--space-6);" id="profile-whatsapp-card">
              <div class="flex items-center justify-between gap-2" style="flex-wrap:wrap;">
                <div>
                  <h3>WhatsApp Order Alerts &amp; Support Verification</h3>
                  <p class="text-secondary text-sm">Registered Mobile: <strong>${l(p.phone_number)}</strong> — Manage verified WhatsApp order updates &amp; opt-out preferences.</p>
                </div>
                <span class="badge ${p.verified_identity?"badge-success":"badge-neutral"}">
                  ${p.verified_identity?"Phone Verified":"Unverified for Orders"}
                </span>
              </div>
              <div class="flex items-center justify-between gap-3" style="margin-top:var(--space-4);flex-wrap:wrap;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="wa-optin-toggle" ${p.opted_in?"checked":""}>
                  Receive automated order, COD collection, return &amp; refund updates on WhatsApp
                </label>
                ${p.verified_identity?`<span class="text-success text-xs" style="font-weight:600;">✓ Linked securely to ${l(t.customer_id)}</span>`:'<button type="button" class="btn btn-outline btn-sm" id="wa-verify-phone-btn">Verify My Phone for WhatsApp Support</button>'}
              </div>
            </section>
          `:""}

          <!-- Quick Links -->
          <div class="profile-links-grid" style="margin-top:var(--space-6);">
            <a href="#/orders" class="card card-hover profile-link">
              <span>📦</span>
              <strong>My Orders (${i})</strong>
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
      </div>`,(m=e.querySelector("#profile-update-form"))==null||m.addEventListener("submit",async C=>{if(C.preventDefault(),!n)return;const O=e.querySelector("#prof-name").value.trim(),I=e.querySelector("#prof-phone").value.trim(),N=e.querySelector("#save-profile-btn");N.disabled=!0;try{const d=await Ea({name:O,phone:I});t=d,wt(d),$("Profile updated successfully","success"),r()}catch(d){$(d.message||"Failed to update profile","error"),N.disabled=!1}});const o=e.querySelector("#add-address-form");(g=e.querySelector("#toggle-add-addr-btn"))==null||g.addEventListener("click",()=>{o.style.display=o.style.display==="none"?"block":"none"}),(_=e.querySelector("#cancel-add-addr-btn"))==null||_.addEventListener("click",()=>{o.style.display="none"}),o==null||o.addEventListener("submit",async C=>{C.preventDefault();const O=e.querySelector("#save-address-btn");O.disabled=!0;try{await Ut({label:e.querySelector("#addr-label").value,full_name:e.querySelector("#addr-name").value.trim(),phone:e.querySelector("#addr-phone").value.trim(),address_line1:e.querySelector("#addr-line1").value.trim(),city:e.querySelector("#addr-city").value.trim(),state:e.querySelector("#addr-state").value.trim(),pincode:e.querySelector("#addr-pin").value.trim(),is_default:e.querySelector("#addr-default").checked}),s=await Ee(),$("Delivery address saved","success"),r()}catch(I){$(I.message||"Invalid address details","error"),O.disabled=!1}}),e.querySelectorAll(".set-default-addr").forEach(C=>{C.addEventListener("click",async()=>{try{await Aa(C.dataset.id,{is_default:!0}),s=await Ee(),$("Default delivery address updated","success"),r()}catch(O){$(O.message||"Failed to update default address","error")}})}),(E=e.querySelector("#wa-optin-toggle"))==null||E.addEventListener("change",async C=>{try{p=await cs({opted_in:C.target.checked}),$(p.opted_in?"WhatsApp notifications enabled":"Opted out of WhatsApp notifications","info")}catch(O){$(O.message||"Could not update WhatsApp preference","error")}}),(T=e.querySelector("#wa-verify-phone-btn"))==null||T.addEventListener("click",async()=>{try{p=await ls(),$("WhatsApp phone verified for your orders","success"),r()}catch(C){$(C.message||"Verification failed","error")}}),e.querySelectorAll(".delete-addr-btn").forEach(C=>{C.addEventListener("click",async()=>{try{await qa(C.dataset.id),s=await Ee(),$("Address removed","info"),r()}catch(O){$(O.message||"Failed to delete address","error")}})}),(b=e.querySelector("#logout-btn"))==null||b.addEventListener("click",async()=>{if(n)try{await Ca()}catch{}ga(),rt(),$("Logged out successfully","info"),window.location.hash="/login"})}r()}const pn=[{id:"CUST101",identifier:"mahendra.gurjar@shopsathi.ai",name:"Mahendra Gurjar",roleLabel:"Customer",hint:"ShopSathi@123"},{id:"CUST102",identifier:"admin@shopsathi.ai",name:"ShopSathi Admin",roleLabel:"Admin",hint:"Admin@123"},{id:"CUST103",identifier:"hr@shopsathi.ai",name:"ShopSathi HR",roleLabel:"Operations",hint:"ShopSathi@123"}];async function un(e){var T;const a=window.location.hash,n=a.indexOf("?"),t=n!==-1?new URLSearchParams(a.slice(n)):new URLSearchParams,s=t.get("redirect")||null,i=t.get("mode")==="register"?"register":"login";e.innerHTML=`
    <div class="page-content">
      <div class="login-page">
        <div class="login-card card card-elevated">
          <div class="text-center" style="margin-bottom:var(--space-5);">
            ${nt(170)}
            <p class="text-secondary text-sm" style="margin-top:var(--space-2);">Smart Shopping. Better Choices.</p>
          </div>

          <!-- Auth Tabs -->
          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${i==="login"?"active":""}" data-tab="login" id="tab-login">Sign In</button>
            <button type="button" class="auth-tab ${i==="register"?"active":""}" data-tab="register" id="tab-register">Create Account</button>
          </div>

          <!-- Sign In Form -->
          <form id="login-form" style="display:${i==="login"?"block":"none"};">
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
          <form id="register-form" style="display:${i==="register"?"block":"none"};">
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
              ${pn.map(b=>`
                <button type="button" class="login-customer-btn card card-hover" data-ident="${U(b.identifier)}" data-pw="${U(b.hint)}">
                  <div class="profile-avatar" style="width:38px;height:38px;font-size:0.95rem;">
                    <span>${b.name.charAt(0)}</span>
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div class="flex items-center justify-between gap-2">
                      <strong style="font-size:0.9rem;">${b.name}</strong>
                      <span class="badge ${b.roleLabel==="Admin"?"badge-warning":"badge-primary"}" style="font-size:0.68rem;">${b.roleLabel}</span>
                    </div>
                    <span class="text-secondary" style="font-size:0.75rem;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.id} • ${b.identifier}</span>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>`;const p=e.querySelector("#tab-login"),r=e.querySelector("#tab-register"),u=e.querySelector("#login-form"),o=e.querySelector("#register-form"),m=e.querySelector("#login-error"),g=e.querySelector("#register-error");function _(b){p.classList.toggle("active",b==="login"),r.classList.toggle("active",b==="register"),u.style.display=b==="login"?"block":"none",o.style.display=b==="register"?"block":"none",m.style.display="none",g.style.display="none"}p==null||p.addEventListener("click",()=>_("login")),r==null||r.addEventListener("click",()=>_("register"));async function E(b,C="Welcome back"){const O=ee();if(ma(b.access_token,b.customer),O.length>0)try{const I=await ot(O.map(N=>({product_id:N.product_id,quantity:N.quantity})));pe(I)}catch{}$(`${C}, ${b.customer.name}!`,"success"),s?window.location.hash=s:(b.customer.role||"").toLowerCase()==="admin"?window.location.hash="/admin":window.location.hash="/"}u==null||u.addEventListener("submit",async b=>{b.preventDefault(),m.style.display="none";const C=e.querySelector("#login-identifier").value.trim(),O=e.querySelector("#login-password").value,I=e.querySelector("#login-submit-btn");I.disabled=!0,I.textContent="Signing in...";try{const N=await xt({identifier:C,password:O});await E(N,"Welcome back")}catch(N){m.textContent=N.message||"Invalid credentials.",m.style.display="block"}finally{I.disabled=!1,I.textContent="Sign In"}}),o==null||o.addEventListener("submit",async b=>{b.preventDefault(),g.style.display="none";const C=e.querySelector("#reg-name").value.trim(),O=e.querySelector("#reg-email").value.trim(),I=e.querySelector("#reg-phone").value.trim(),N=e.querySelector("#reg-password").value,d=e.querySelector("#register-submit-btn");d.disabled=!0,d.textContent="Creating account...";try{const h=await _a({name:C,email:O,phone:I,password:N});await E(h,"Account created")}catch(h){g.textContent=h.message||"Could not create account.",g.style.display="block"}finally{d.disabled=!1,d.textContent="Create Account"}}),e.querySelectorAll(".login-customer-btn").forEach(b=>{b.addEventListener("click",async()=>{const C=b.dataset.ident,O=b.dataset.pw;b.disabled=!0;try{const I=await xt({identifier:C,password:O});await E(I,"Signed in")}catch(I){$(I.message||"Demo login failed","error"),b.disabled=!1}})}),(T=e.querySelector("#guest-browse-btn"))==null||T.addEventListener("click",()=>{va({customer_id:"CUST105",name:"Guest",role:"Guest User",email:"guest@shopsathi.ai",isGuest:!0}),$("Browsing as Guest","info"),window.location.hash="/products"})}const Ot={about:{title:"About ShopSathi AI",subtitle:"Smart Shopping. Better Choices.",body:`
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
    `}};async function mn(e,a){const n=(a.slug||"about").toLowerCase(),t=Ot[n]||Ot.about;e.innerHTML=`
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
  `}const Rt=["Pending","Confirmed","Processing","Packed","Shipped","Out for Delivery","Delivered","Cancelled"];async function vn(e){if(!K()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">🔒</div>
            <h3>Administrator Sign-In Required</h3>
            <p>Please sign in with an administrator account to access the ShopSathi Admin Portal.</p>
            <a href="#/login?redirect=/admin" class="btn btn-primary btn-lg" style="margin-top:var(--space-4);">Sign In</a>
          </div>
        </div>
      </div>`;return}if(!He()){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;" id="admin-forbidden-state">
            <div class="empty-state-icon">⛔</div>
            <h3>403 — Access Denied</h3>
            <p>Your account does not have administrator privileges. Admin actions are protected on the backend.</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Return to Storefront</a>
          </div>
        </div>
      </div>`;return}let a="overview",n=null,t=[];const s={query:"",category:"",lowStockOnly:!1,page:1},i={query:"",status:"ALL",paymentMethod:"ALL",paymentStatus:"ALL",dateFrom:"",dateTo:"",page:1};let p="",r=null,u=!1,o=null,m=null;e.innerHTML=`
    <div class="page-content">
      <div class="container">
        <div class="loading-container"><div class="spinner spinner-lg"></div><p>Loading Admin Dashboard...</p></div>
      </div>
    </div>`;try{[n,t]=await Promise.all([te(10),Fa().catch(()=>[])])}catch(d){e.innerHTML=`
      <div class="page-content">
        <div class="container">
          <div class="empty-state" style="min-height:60vh;">
            <div class="empty-state-icon">⚠️</div>
            <h3>Unable to load Admin Dashboard</h3>
            <p>${l(d.message)}</p>
            <a href="#/" class="btn btn-primary" style="margin-top:var(--space-4);">Back Home</a>
          </div>
        </div>
      </div>`;return}async function g(){var d;e.innerHTML=`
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
              <strong class="kpi-value">₹${Number(n.total_revenue||0).toLocaleString("en-IN")}</strong>
              <span class="kpi-sub">Excluding cancelled/returned</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Total Orders</span>
              <strong class="kpi-value">${n.total_orders}</strong>
              <span class="kpi-sub">${n.pending_orders} pending • ${n.delivered_orders} delivered</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Catalog Products</span>
              <strong class="kpi-value">${n.total_products}</strong>
              <span class="kpi-sub">${n.active_products} active SKUs</span>
            </div>
            <div class="card admin-kpi-card">
              <span class="kpi-label">Registered Customers</span>
              <strong class="kpi-value">${n.total_customers}</strong>
              <span class="kpi-sub">${n.active_customers} active accounts</span>
            </div>
            <div class="card admin-kpi-card ${n.low_stock_count>0?"kpi-alert":""}">
              <span class="kpi-label">Low-Stock Alerts (&le;${n.low_stock_threshold})</span>
              <strong class="kpi-value">${n.low_stock_count}</strong>
              <span class="kpi-sub">Active items needing restock</span>
            </div>
          </section>

          <!-- Navigation Tabs -->
          <div class="admin-tabs" role="tablist">
            <button type="button" class="admin-tab ${a==="overview"?"active":""}" data-tab="overview">Overview</button>
            <button type="button" class="admin-tab ${a==="products"?"active":""}" data-tab="products">Products &amp; Inventory</button>
            <button type="button" class="admin-tab ${a==="orders"?"active":""}" data-tab="orders">Orders (${n.total_orders})</button>
            <button type="button" class="admin-tab ${a==="payments"?"active":""}" data-tab="payments">Payments &amp; Demo</button>
            <button type="button" class="admin-tab ${a==="whatsapp"?"active":""}" data-tab="whatsapp">WhatsApp Support</button>
            <button type="button" class="admin-tab ${a==="customers"?"active":""}" data-tab="customers">Customers (${n.total_customers})</button>
            <button type="button" class="admin-tab ${a==="ai-insights"?"active":""}" data-tab="ai-insights">AI Insights</button>
          </div>

          <div id="admin-tab-body"></div>
        </div>
      </div>`,(d=e.querySelector("#admin-refresh-btn"))==null||d.addEventListener("click",async()=>{n=await te(10),await g(),$("Dashboard metrics refreshed","info")}),e.querySelectorAll(".admin-tab").forEach(h=>{h.addEventListener("click",async()=>{a=h.dataset.tab,e.querySelectorAll(".admin-tab").forEach(c=>c.classList.toggle("active",c.dataset.tab===a)),await _()})}),await _()}async function _(){const d=e.querySelector("#admin-tab-body");d&&(d.innerHTML='<div class="loading-container" style="padding:var(--space-8);"><div class="spinner"></div></div>',a==="overview"?await E(d):a==="products"?await T(d):a==="orders"?await b(d):a==="payments"?await C(d):a==="whatsapp"?await N(d):a==="customers"?await O(d):a==="ai-insights"&&await I(d))}async function E(d){const h=Object.entries(n.status_breakdown||{});d.innerHTML=`
      <div class="admin-kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Collected (Real)</span>
          <strong class="kpi-value" style="color:#059669;">₹${Number(n.cod_collected_amount||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${n.cod_collected_count||0} COD order(s) marked Collected</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">COD Payment Pending</span>
          <strong class="kpi-value" style="color:#D97706;">₹${Number(n.cod_pending_amount||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${n.cod_pending_count||0} active COD order(s) awaiting collection</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">Demo Online Attempts (Non-Revenue)</span>
          <strong class="kpi-value">${n.demo_attempts_total||0}</strong>
          <span class="kpi-sub">${n.demo_success_count||0} demo ok • ${n.demo_failed_count||0} demo failed (₹0 real revenue)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Order Status Breakdown</h3>
          <div class="flex gap-2" style="flex-wrap:wrap;">
            ${h.map(([c,y])=>`
              <div class="status-stat-pill">
                <span>${l(c)}</span>
                <strong>${y}</strong>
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
                ${(n.recent_orders||[]).map(c=>`
                  <tr>
                    <td><strong>${l(c.order_id)}</strong></td>
                    <td>${l(c.customer_id)}</td>
                    <td>₹${Number(c.amount).toLocaleString("en-IN")}</td>
                    <td><span class="badge badge-neutral">${l(c.status)}</span></td>
                    <td><button type="button" class="btn btn-ghost btn-sm quick-manage-order" data-id="${c.order_id}">Manage</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-4);">Low-Stock Inventory (&le; ${n.low_stock_threshold} units)</h3>
          ${n.low_stock_products.length===0?'<p class="text-secondary text-sm">All active products are well stocked.</p>':`<div class="admin-table-wrap">
                <table class="admin-table">
                  <thead><tr><th>Product</th><th>Stock</th><th>Quick Restock</th></tr></thead>
                  <tbody>
                    ${n.low_stock_products.map(c=>`
                      <tr>
                        <td>
                          <strong>${l(c.name)}</strong>
                          <div class="text-secondary" style="font-size:0.75rem;">${c.product_id} • ${l(se(c.category))}</div>
                        </td>
                        <td><span class="badge ${c.stock<=0?"badge-error":"badge-warning"}">${c.stock}</span></td>
                        <td>
                          <div class="flex gap-1">
                            <input type="number" min="0" value="${c.stock}" class="form-input admin-stock-input" data-pid="${c.product_id}" style="width:70px;padding:4px 8px;">
                            <button type="button" class="btn btn-primary btn-sm save-quick-stock" data-pid="${c.product_id}">Save</button>
                          </div>
                        </td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`,d.querySelectorAll(".quick-manage-order").forEach(c=>{c.addEventListener("click",async()=>{i.query=c.dataset.id,a="orders",await g()})}),d.querySelectorAll(".save-quick-stock").forEach(c=>{c.addEventListener("click",async()=>{const y=c.dataset.pid,L=d.querySelector(`.admin-stock-input[data-pid="${y}"]`),v=parseInt(L==null?void 0:L.value,10);if(isNaN(v)||v<0){$("Stock must be >= 0","warning");return}try{await Lt(y,v),n=await te(10),$(`Stock for ${y} updated to ${v}`,"success"),await g()}catch(R){$(R.message||"Failed to update stock","error")}})})}async function T(d){var L,v,R,H,x,f,F,M;let h;try{h=await ja(s)}catch(k){d.innerHTML=`<div class="card"><p class="text-secondary">${l(k.message)}</p></div>`;return}const c=t.length>0?t:[{name:"Electronics",display_name:"Electronics"},{name:"Fashion",display_name:"Fashion"},{name:"Footwear",display_name:"Footwear"},{name:"Home",display_name:"Home & Kitchen"},{name:"Beauty & Personal Care",display_name:"Beauty & Personal Care"},{name:"Sports & Fitness",display_name:"Sports & Fitness"}];d.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-prod-search" class="form-input" value="${U(s.query)}" placeholder="Search product ID, name, brand..." style="max-width:260px;">
            <select id="admin-prod-cat" class="form-input" style="max-width:200px;">
              <option value="">All Categories</option>
              ${c.map(k=>`<option value="${U(k.name)}" ${s.category===k.name?"selected":""}>${l(k.display_name)}</option>`).join("")}
            </select>
            <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
              <input type="checkbox" id="admin-prod-lowstock" ${s.lowStockOnly?"checked":""}> Low Stock (&le;10)
            </label>
          </div>
          <button type="button" class="btn btn-primary" id="admin-toggle-add-prod">${u?"Close Form":"+ Add Product"}</button>
        </div>

        <!-- Add or Edit Product Form -->
        ${u||r?`
          <form id="admin-product-form" class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <h3 style="margin-bottom:var(--space-4);">${r?`Edit Product (${r.product_id})`:"Add New Catalog Product"}</h3>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Product Name *</label>
                <input type="text" id="ap-name" class="form-input" value="${U((r==null?void 0:r.name)||"")}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select id="ap-category" class="form-input" required>
                  ${c.map(k=>`<option value="${U(k.name)}" ${((r==null?void 0:r.category)||"Electronics")===k.name?"selected":""}>${l(k.display_name)}</option>`).join("")}
                </select>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Brand</label>
                <input type="text" id="ap-brand" class="form-input" value="${U((r==null?void 0:r.brand)||"ShopSathi")}">
              </div>
              <div class="form-group">
                <label class="form-label">Subcategory</label>
                <input type="text" id="ap-subcat" class="form-input" value="${U((r==null?void 0:r.subcategory)||"")}" placeholder="e.g. Headphones">
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Selling Price (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-price" class="form-input" value="${(r==null?void 0:r.price)||""}" required>
              </div>
              <div class="form-group">
                <label class="form-label">MRP (₹) *</label>
                <input type="number" step="0.01" min="1" id="ap-mrp" class="form-input" value="${(r==null?void 0:r.mrp)||""}" required>
              </div>
            </div>
            <div class="form-row" style="margin-top:var(--space-3);">
              <div class="form-group">
                <label class="form-label">Stock Quantity *</label>
                <input type="number" min="0" id="ap-stock" class="form-input" value="${(r==null?void 0:r.stock)??25}" required>
              </div>
              <div class="form-group" style="display:flex;align-items:flex-end;gap:16px;padding-bottom:8px;">
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-returnable" ${(r==null?void 0:r.returnable)??!0?"checked":""}> 7-Day Returnable
                </label>
                <label class="flex items-center gap-2 text-sm" style="cursor:pointer;">
                  <input type="checkbox" id="ap-featured" ${r!=null&&r.is_featured?"checked":""}> Featured
                </label>
              </div>
            </div>
            <div class="form-group" style="margin-top:var(--space-3);">
              <label class="form-label">Description</label>
              <textarea id="ap-desc" class="form-input" rows="2">${l((r==null?void 0:r.description)||"")}</textarea>
            </div>
            <div class="flex gap-2" style="margin-top:var(--space-4);">
              <button type="submit" class="btn btn-primary" id="ap-submit-btn">${r?"Save Changes":"Create Product"}</button>
              <button type="button" class="btn btn-ghost" id="ap-cancel-btn">Cancel</button>
            </div>
          </form>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${h.items.length} of ${h.total} products (Page ${h.page}/${h.total_pages})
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
              ${h.items.map(k=>`
                <tr class="${k.is_active?"":"row-inactive"}">
                  <td><strong>${l(k.product_id)}</strong></td>
                  <td>
                    <strong>${l(k.name)}</strong>
                    <div class="text-secondary" style="font-size:0.75rem;">${l(k.brand||"")}</div>
                  </td>
                  <td>${l(se(k.category))}</td>
                  <td>
                    <strong>₹${Number(k.price).toLocaleString("en-IN")}</strong>
                    ${k.mrp&&k.mrp>k.price?`<span class="text-secondary text-sm" style="text-decoration:line-through;margin-left:4px;">₹${Number(k.mrp).toLocaleString("en-IN")}</span>`:""}
                  </td>
                  <td>
                    <div class="flex items-center gap-1">
                      <input type="number" min="0" value="${k.stock}" class="form-input admin-row-stock" data-pid="${k.product_id}" style="width:70px;padding:4px 6px;">
                      <button type="button" class="btn btn-outline btn-sm update-stock-btn" data-pid="${k.product_id}">✓</button>
                    </div>
                  </td>
                  <td><span class="badge ${k.is_active?"badge-success":"badge-error"}">${k.is_active?"Active":"Inactive"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-ghost btn-sm edit-prod-btn" data-prod='${U(JSON.stringify(k))}'>Edit</button>
                      ${k.is_active?`<button type="button" class="btn btn-ghost btn-sm deactivate-prod-btn" style="color:var(--color-error);" data-pid="${k.product_id}">Deactivate</button>`:`<button type="button" class="btn btn-ghost btn-sm reactivate-prod-btn" style="color:var(--color-success);" data-pid="${k.product_id}">Activate</button>`}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${h.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ap-prev-page" ${h.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${h.page} of ${h.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ap-next-page" ${h.page>=h.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let y=null;(L=d.querySelector("#admin-prod-search"))==null||L.addEventListener("input",k=>{clearTimeout(y),y=setTimeout(async()=>{s.query=k.target.value.trim(),s.page=1,await T(d)},250)}),(v=d.querySelector("#admin-prod-cat"))==null||v.addEventListener("change",async k=>{s.category=k.target.value,s.page=1,await T(d)}),(R=d.querySelector("#admin-prod-lowstock"))==null||R.addEventListener("change",async k=>{s.lowStockOnly=k.target.checked,s.page=1,await T(d)}),(H=d.querySelector("#admin-toggle-add-prod"))==null||H.addEventListener("click",async()=>{r=null,u=!u,await T(d)}),(x=d.querySelector("#ap-cancel-btn"))==null||x.addEventListener("click",async()=>{r=null,u=!1,await T(d)}),(f=d.querySelector("#admin-product-form"))==null||f.addEventListener("submit",async k=>{k.preventDefault();const j={name:d.querySelector("#ap-name").value.trim(),category:d.querySelector("#ap-category").value,brand:d.querySelector("#ap-brand").value.trim()||"ShopSathi",subcategory:d.querySelector("#ap-subcat").value.trim()||null,price:parseFloat(d.querySelector("#ap-price").value),mrp:parseFloat(d.querySelector("#ap-mrp").value),stock:parseInt(d.querySelector("#ap-stock").value,10),returnable:d.querySelector("#ap-returnable").checked,is_featured:d.querySelector("#ap-featured").checked,description:d.querySelector("#ap-desc").value.trim()};try{if(r)await Ct(r.product_id,j),$(`Updated ${r.product_id}`,"success");else{const z=await Ba(j);$(`Created product ${z.product_id}`,"success")}r=null,u=!1,n=await te(10),await g()}catch(z){$(z.message||"Product save failed","error")}}),d.querySelectorAll(".update-stock-btn").forEach(k=>{k.addEventListener("click",async()=>{var Q;const j=k.dataset.pid,z=parseInt((Q=d.querySelector(`.admin-row-stock[data-pid="${j}"]`))==null?void 0:Q.value,10);if(isNaN(z)||z<0){$("Invalid stock quantity","warning");return}try{await Lt(j,z),n=await te(10),$(`Stock for ${j} set to ${z}`,"success"),await T(d)}catch(P){$(P.message||"Stock update failed","error")}})}),d.querySelectorAll(".edit-prod-btn").forEach(k=>{k.addEventListener("click",async()=>{r=JSON.parse(k.dataset.prod),u=!1,await T(d)})}),d.querySelectorAll(".deactivate-prod-btn").forEach(k=>{k.addEventListener("click",async()=>{const j=k.dataset.pid;try{await Ua(j,!1),n=await te(10),$(`Product ${j} deactivated`,"info"),await T(d)}catch(z){$(z.message||"Deactivation failed","error")}})}),d.querySelectorAll(".reactivate-prod-btn").forEach(k=>{k.addEventListener("click",async()=>{const j=k.dataset.pid;try{await Ct(j,{is_active:!0}),n=await te(10),$(`Product ${j} activated`,"success"),await T(d)}catch(z){$(z.message||"Activation failed","error")}})}),(F=d.querySelector("#ap-prev-page"))==null||F.addEventListener("click",async()=>{s.page=Math.max(1,s.page-1),await T(d)}),(M=d.querySelector("#ap-next-page"))==null||M.addEventListener("click",async()=>{s.page++,await T(d)})}async function b(d){var y,L,v,R,H,x,f,F,M,k,j,z,Q;let h;try{h=await Ga(i)}catch(P){d.innerHTML=`<div class="card"><p class="text-secondary">${l(P.message)}</p></div>`;return}d.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <div class="flex gap-2" style="flex:1;flex-wrap:wrap;">
            <input type="search" id="admin-ord-search" class="form-input" value="${U(i.query)}" placeholder="Search Order ID, customer, tracking..." style="max-width:240px;">
            <select id="admin-ord-status" class="form-input" style="max-width:170px;">
              <option value="ALL">All Statuses</option>
              ${Rt.map(P=>`<option value="${P}" ${i.status===P?"selected":""}>${P}</option>`).join("")}
            </select>
            <select id="admin-ord-pay-method" class="form-input" style="max-width:150px;">
              <option value="ALL" ${i.paymentMethod==="ALL"?"selected":""}>All Methods</option>
              <option value="cod" ${i.paymentMethod==="cod"?"selected":""}>COD Only</option>
            </select>
            <select id="admin-ord-pay-status" class="form-input" style="max-width:175px;">
              <option value="ALL" ${i.paymentStatus==="ALL"?"selected":""}>All Pay States</option>
              <option value="Pending" ${i.paymentStatus==="Pending"?"selected":""}>Pending Collection</option>
              <option value="Paid" ${i.paymentStatus==="Paid"?"selected":""}>Collected (Paid)</option>
              <option value="Cancelled" ${i.paymentStatus==="Cancelled"?"selected":""}>Cancelled</option>
              <option value="Refunded" ${i.paymentStatus==="Refunded"?"selected":""}>Refunded</option>
            </select>
            <input type="date" id="admin-ord-from" class="form-input" value="${U(i.dateFrom)}" title="From Date" style="max-width:145px;">
            <input type="date" id="admin-ord-to" class="form-input" value="${U(i.dateTo)}" title="To Date" style="max-width:145px;">
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="admin-ord-reset">Reset</button>
        </div>

        ${o?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);" id="admin-order-inspector">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Manage Order ${l(o.order_id)}</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-ord-inspector">Close</button>
            </div>
            <div class="order-detail-grid">
              <div>
                <p class="text-sm"><strong>Customer:</strong> ${l(o.customer_id)} • <strong>Total:</strong> ₹${Number(o.amount).toLocaleString("en-IN")} (${l((o.payment_method||"cod").toUpperCase())} / ${o.payment_status==="Paid"?"Collected":l(o.payment_status||"Pending")})</p>
                ${o.shipping_address?`
                  <p class="text-secondary text-sm" style="margin-top:4px;">
                    <strong>Shipping:</strong> ${l(o.shipping_address.full_name||"")},
                    ${l(o.shipping_address.address_line1||"")},
                    ${l(o.shipping_address.city||"")} ${l(o.shipping_address.pincode||"")}
                  </p>
                `:""}
                ${(o.payment_method||"cod").toLowerCase()==="cod"&&!["Cancelled","Returned","Return Requested"].includes(o.status)?`
                  <div class="flex gap-2" style="margin-top:var(--space-3);flex-wrap:wrap;align-items:center;">
                    <span class="text-xs text-secondary">COD Collection:</span>
                    ${o.payment_status!=="Paid"?'<button type="button" class="btn btn-primary btn-sm" id="ao-mark-cod-paid-btn">Mark COD Collected (Paid)</button>':'<button type="button" class="btn btn-outline btn-sm" id="ao-mark-cod-pending-btn">Reset COD to Pending</button>'}
                  </div>
                `:""}
              </div>
              <form id="admin-update-order-form" class="flex gap-2" style="flex-wrap:wrap;align-items:flex-end;">
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">New Status</label>
                  <select id="ao-status" class="form-input">
                    ${Rt.map(P=>`<option value="${P}" ${o.status===P?"selected":""}>${P}</option>`).join("")}
                  </select>
                </div>
                <div class="form-group" style="min-width:150px;">
                  <label class="form-label">Courier</label>
                  <input type="text" id="ao-courier" class="form-input" value="${U(o.courier_name||"")}" placeholder="e.g. Delhivery">
                </div>
                <div class="form-group" style="min-width:160px;">
                  <label class="form-label">Tracking #</label>
                  <input type="text" id="ao-tracking" class="form-input" value="${U(o.tracking_number||"")}" placeholder="e.g. DL892101">
                </div>
                <button type="submit" class="btn btn-primary" id="ao-save-btn">Update Order</button>
              </form>
            </div>
          </div>
        `:""}

        <p class="text-secondary text-sm" style="margin-bottom:var(--space-3);">
          Showing ${h.items.length} of ${h.total} orders (Page ${h.page}/${h.total_pages})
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
              ${h.items.map(P=>`
                <tr>
                  <td><strong>${l(P.order_id)}</strong><div class="text-secondary" style="font-size:0.72rem;">${new Date(P.order_date).toLocaleDateString("en-IN")}</div></td>
                  <td>${l(P.customer_id)}</td>
                  <td>${l(P.product_name)} <span class="text-secondary text-sm">(×${P.quantity})</span></td>
                  <td><strong>₹${Number(P.amount).toLocaleString("en-IN")}</strong></td>
                  <td><span class="text-sm">${l((P.payment_method||"cod").toUpperCase())}</span> <span class="badge ${P.payment_status==="Paid"?"badge-success":"badge-neutral"}">${l(P.payment_status||"Pending")}</span></td>
                  <td><span class="badge badge-primary">${l(P.status)}</span></td>
                  <td class="text-sm">${P.tracking_number?`${l(P.courier_name||"")} #${l(P.tracking_number)}`:'<span class="text-secondary">—</span>'}</td>
                  <td><button type="button" class="btn btn-outline btn-sm manage-ord-btn" data-order='${U(JSON.stringify(P))}'>Manage</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        ${h.total_pages>1?`
          <div class="flex items-center justify-center gap-2" style="margin-top:var(--space-5);">
            <button type="button" class="btn btn-outline btn-sm" id="ao-prev-page" ${h.page<=1?"disabled":""}>← Prev</button>
            <span class="text-sm text-secondary">Page ${h.page} of ${h.total_pages}</span>
            <button type="button" class="btn btn-outline btn-sm" id="ao-next-page" ${h.page>=h.total_pages?"disabled":""}>Next →</button>
          </div>
        `:""}
      </div>`;let c=null;(y=d.querySelector("#admin-ord-search"))==null||y.addEventListener("input",P=>{clearTimeout(c),c=setTimeout(async()=>{i.query=P.target.value.trim(),i.page=1,await b(d)},250)}),(L=d.querySelector("#admin-ord-status"))==null||L.addEventListener("change",async P=>{i.status=P.target.value,i.page=1,await b(d)}),(v=d.querySelector("#admin-ord-pay-method"))==null||v.addEventListener("change",async P=>{i.paymentMethod=P.target.value,i.page=1,await b(d)}),(R=d.querySelector("#admin-ord-pay-status"))==null||R.addEventListener("change",async P=>{i.paymentStatus=P.target.value,i.page=1,await b(d)}),(H=d.querySelector("#admin-ord-from"))==null||H.addEventListener("change",async P=>{i.dateFrom=P.target.value,i.page=1,await b(d)}),(x=d.querySelector("#admin-ord-to"))==null||x.addEventListener("change",async P=>{i.dateTo=P.target.value,i.page=1,await b(d)}),(f=d.querySelector("#admin-ord-reset"))==null||f.addEventListener("click",async()=>{i.query="",i.status="ALL",i.paymentMethod="ALL",i.paymentStatus="ALL",i.dateFrom="",i.dateTo="",i.page=1,o=null,await b(d)}),(F=d.querySelector("#ao-mark-cod-paid-btn"))==null||F.addEventListener("click",async()=>{if(o)try{const P=await Ze(o.order_id,"Paid","Marked collected in Admin Portal");o=P,n=await te(10),$(`Order ${P.order_id} COD marked Collected`,"success"),await b(d)}catch(P){$(P.message||"Unable to mark COD collected","error")}}),(M=d.querySelector("#ao-mark-cod-pending-btn"))==null||M.addEventListener("click",async()=>{if(o)try{const P=await Ze(o.order_id,"Pending","Reset to Pending in Admin Portal");o=P,n=await te(10),$(`Order ${P.order_id} COD reset to Pending`,"info"),await b(d)}catch(P){$(P.message||"Unable to reset COD status","error")}}),d.querySelectorAll(".manage-ord-btn").forEach(P=>{P.addEventListener("click",async()=>{o=JSON.parse(P.dataset.order),await b(d)})}),(k=d.querySelector("#close-ord-inspector"))==null||k.addEventListener("click",async()=>{o=null,await b(d)}),(j=d.querySelector("#admin-update-order-form"))==null||j.addEventListener("submit",async P=>{if(P.preventDefault(),!!o)try{const ue=await za(o.order_id,{status:d.querySelector("#ao-status").value,courier_name:d.querySelector("#ao-courier").value.trim(),tracking_number:d.querySelector("#ao-tracking").value.trim()});o=ue,n=await te(10),$(`Order ${ue.order_id} updated to ${ue.status}`,"success"),await b(d)}catch(ue){$(ue.message||"Status update rejected","error")}}),(z=d.querySelector("#ao-prev-page"))==null||z.addEventListener("click",async()=>{i.page=Math.max(1,i.page-1),await b(d)}),(Q=d.querySelector("#ao-next-page"))==null||Q.addEventListener("click",async()=>{i.page++,await b(d)})}async function C(d){let h;try{h=await Wa()}catch(L){d.innerHTML=`<div class="card"><p class="text-secondary">${l(L.message||"Unable to load payment overview")}</p></div>`;return}const c=h.real_cod||{},y=h.demo_online||{};d.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-4);flex-wrap:wrap;">
          <div>
            <h3>Real Cash on Delivery (COD) Collections</h3>
            <p class="text-secondary text-sm">Only active real payment method. Pending COD orders turn Collected (Paid) upon delivery or authorized collection.</p>
          </div>
          <span class="badge badge-success">Active Payment Method: COD</span>
        </div>

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Orders Total</span>
            <strong class="kpi-value">${c.cod_orders_count||0}</strong>
            <span class="kpi-sub">${c.cod_cancelled_returned_count||0} cancelled / returned</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Pending</span>
            <strong class="kpi-value" style="color:#D97706;">${c.cod_pending_count||0}</strong>
            <span class="kpi-sub">₹${Number(c.cod_pending_amount||0).toLocaleString("en-IN")} awaiting collection</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">COD Collected (Paid)</span>
            <strong class="kpi-value" style="color:#059669;">${c.cod_collected_count||0}</strong>
            <span class="kpi-sub">₹${Number(c.cod_collected_amount||0).toLocaleString("en-IN")} real collected revenue</span>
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
              ${(c.recent_cod_orders||[]).map(L=>`
                <tr>
                  <td><strong>${l(L.order_id)}</strong></td>
                  <td>${l(L.customer_id)}</td>
                  <td><span class="badge badge-neutral">${l(L.status)}</span></td>
                  <td><strong>₹${Number(L.amount).toLocaleString("en-IN")}</strong></td>
                  <td>
                    <span class="badge ${L.payment_status==="Paid"?"badge-success":"badge-warning"}">
                      ${L.payment_status==="Paid"?"Collected (Paid)":l(L.payment_status||"Pending")}
                    </span>
                  </td>
                  <td>
                    ${L.payment_status!=="Paid"?`<button type="button" class="btn btn-primary btn-sm quick-collect-cod-btn" data-oid="${U(L.order_id)}">Mark Collected</button>`:'<span class="text-secondary text-xs">Collected</span>'}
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

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:var(--space-5);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Online Attempts</span>
            <strong class="kpi-value">${y.total_attempts||0}</strong>
            <span class="kpi-sub">Isolated educational simulations</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Success</span>
            <strong class="kpi-value" style="color:#2563EB;">${y.success_count||0}</strong>
            <span class="kpi-sub">₹0 real revenue credited</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Demo Simulated Failures</span>
            <strong class="kpi-value" style="color:#DC2626;">${y.failed_count||0}</strong>
            <span class="kpi-sub">UI error-handling demos</span>
          </div>
        </div>

        <h4 style="margin-bottom:var(--space-3);">Recent Demo Simulation Attempts</h4>
        ${(y.recent_attempts||[]).length===0?'<p class="text-secondary text-sm">No demo payment simulations logged yet.</p>':`<div class="admin-table-wrap">
              <table class="admin-table" id="admin-demo-table">
                <thead>
                  <tr><th>Attempt ID</th><th>Customer</th><th>Channel</th><th>Demo Outcome</th><th>Simulated Amount</th><th>Real Payment?</th></tr>
                </thead>
                <tbody>
                  ${y.recent_attempts.map(L=>`
                    <tr>
                      <td><code>${l(L.attempt_id)}</code></td>
                      <td>${l(L.customer_id)}</td>
                      <td>${l(L.channel)}</td>
                      <td><span class="badge ${L.simulated_outcome==="DEMO_SUCCESS"?"badge-primary":"badge-error"}">${l(L.simulated_outcome)}</span></td>
                      <td>₹${Number(L.amount).toLocaleString("en-IN")}</td>
                      <td><span class="badge badge-neutral">No (Demo Only)</span></td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>`}
      </div>`,d.querySelectorAll(".quick-collect-cod-btn").forEach(L=>{L.addEventListener("click",async()=>{const v=L.dataset.oid;try{await Ze(v,"Paid","Collected from Payments & Demo tab"),n=await te(10),$(`COD payment marked Collected for ${v}`,"success"),await C(d)}catch(R){$(R.message||"Collection failed","error")}})})}async function O(d){var y,L;let h=[];try{h=await Ja(p)}catch(v){d.innerHTML=`<div class="card"><p class="text-secondary">${l(v.message)}</p></div>`;return}d.innerHTML=`
      <div class="card">
        <div class="admin-toolbar">
          <input type="search" id="admin-cust-search" class="form-input" value="${U(p)}" placeholder="Search customer name, email, phone, ID..." style="max-width:320px;">
        </div>

        ${m?`
          <div class="card" style="background:var(--color-bg);margin-bottom:var(--space-5);padding:var(--space-5);">
            <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);">
              <h3>Order History for ${l(m.customerId)} (${m.orders.length})</h3>
              <button type="button" class="btn btn-ghost btn-sm" id="close-cust-orders">Close</button>
            </div>
            ${m.orders.length===0?'<p class="text-secondary text-sm">This customer has not placed any orders yet.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead><tr><th>Order ID</th><th>Product</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      ${m.orders.map(v=>`
                        <tr>
                          <td><strong>${l(v.order_id)}</strong></td>
                          <td>${l(v.product_name)}</td>
                          <td>₹${Number(v.amount).toLocaleString("en-IN")}</td>
                          <td><span class="badge badge-primary">${l(v.status)}</span></td>
                          <td>${new Date(v.order_date).toLocaleDateString("en-IN")}</td>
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
              ${h.map(v=>`
                <tr class="${v.is_active?"":"row-inactive"}">
                  <td><strong>${l(v.customer_id)}</strong></td>
                  <td><strong>${l(v.name)}</strong></td>
                  <td>
                    <div class="text-sm">${l(v.email)}</div>
                    <div class="text-secondary" style="font-size:0.75rem;">${l(v.phone)}</div>
                  </td>
                  <td><span class="badge ${v.role==="admin"?"badge-warning":"badge-neutral"}">${l(v.role)}</span></td>
                  <td>${v.order_count}</td>
                  <td>₹${Number(v.total_spent).toLocaleString("en-IN")}</td>
                  <td><span class="badge ${v.is_active?"badge-success":"badge-error"}">${v.is_active?"Active":"Disabled"}</span></td>
                  <td>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-outline btn-sm view-cust-orders-btn" data-cid="${v.customer_id}">Orders</button>
                      ${v.customer_id!=="CUST102"?`<button type="button" class="btn btn-ghost btn-sm toggle-cust-status-btn" data-cid="${v.customer_id}" data-next="${!v.is_active}">${v.is_active?"Disable":"Activate"}</button>`:""}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`;let c=null;(y=d.querySelector("#admin-cust-search"))==null||y.addEventListener("input",v=>{clearTimeout(c),c=setTimeout(async()=>{p=v.target.value.trim(),await O(d)},250)}),d.querySelectorAll(".view-cust-orders-btn").forEach(v=>{v.addEventListener("click",async()=>{const R=v.dataset.cid;try{const H=await Ka(R);m={customerId:R,orders:H},await O(d)}catch(H){$(H.message||"Failed to fetch customer orders","error")}})}),(L=d.querySelector("#close-cust-orders"))==null||L.addEventListener("click",async()=>{m=null,await O(d)}),d.querySelectorAll(".toggle-cust-status-btn").forEach(v=>{v.addEventListener("click",async()=>{const R=v.dataset.cid,H=v.dataset.next==="true";try{await Xa(R,H),n=await te(10),$(`Customer ${R} ${H?"activated":"disabled"}`,"info"),await O(d)}catch(x){$(x.message||"Failed to update customer status","error")}})})}async function I(d){let h;try{h=await rs(!0)}catch(y){d.innerHTML=`<div class="card"><p class="text-secondary">${l(y.message||"Unable to load AI Insights")}</p></div>`;return}const c=h.sales_trend||{};d.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-ai-summary-card">
        <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);flex-wrap:wrap;gap:8px;">
          <h3>AI Executive Store Summary</h3>
          <span class="badge ${h.used_gemini?"badge-primary":"badge-neutral"}">
            ${h.used_gemini?"Gemini Summarized":"Grounded DB Analytics"}
          </span>
        </div>
        <div class="text-sm" style="line-height:1.7;">${l(h.executive_summary).replace(/\n/g,"<br>")}</div>
      </div>

      <div class="admin-kpi-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:var(--space-6);">
        <div class="card admin-kpi-card">
          <span class="kpi-label">7-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(c.revenue_7d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${c.orders_7d||0} non-cancelled order(s)</span>
        </div>
        <div class="card admin-kpi-card">
          <span class="kpi-label">30-Day Sales Activity</span>
          <strong class="kpi-value">₹${Number(c.revenue_30d||0).toLocaleString("en-IN")}</strong>
          <span class="kpi-sub">${c.orders_30d||0} non-cancelled order(s)</span>
        </div>
      </div>

      <div class="admin-overview-grid">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Most Purchased Products (Real Orders)</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
              <tbody>
                ${(h.most_purchased||[]).map(y=>`
                  <tr>
                    <td><strong>${l(y.name)}</strong><div class="text-secondary text-xs">${l(y.product_id)} • ${l(se(y.category))}</div></td>
                    <td><strong>${y.units_sold}</strong></td>
                    <td>₹${Number(y.revenue).toLocaleString("en-IN")}</td>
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
                ${(h.category_demand||[]).map(y=>`
                  <tr>
                    <td><strong>${l(se(y.category))}</strong></td>
                    <td>${y.units_sold}</td>
                    <td>₹${Number(y.revenue).toLocaleString("en-IN")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <h4 style="margin-bottom:var(--space-2);">Most Viewed Products</h4>
          ${(h.most_viewed||[]).length===0?'<p class="text-secondary text-sm">No product detail views recorded yet.</p>':`<ul style="padding-left:18px;font-size:0.85rem;line-height:1.7;">
                ${h.most_viewed.map(y=>`<li><strong>${l(y.name)}</strong> (${l(y.product_id)}) — ${y.views} view(s)</li>`).join("")}
              </ul>`}
        </div>
      </div>`}async function N(d){let h;try{h=await ds()}catch(f){d.innerHTML=`<div class="card"><p class="text-secondary">${l(f.message||"Unable to load WhatsApp overview")}</p></div>`;return}const c=h.connection||{},y=h.metrics||{},L=h.recent_messages||[],v=h.notifications||[],R=h.escalations||[],H=h.conversations||[],x=h.approved_templates||[];d.innerHTML=`
      <div class="card" style="margin-bottom:var(--space-6);" id="admin-whatsapp-status-card">
        <div class="flex items-center justify-between gap-2" style="margin-bottom:var(--space-3);flex-wrap:wrap;">
          <div>
            <h3>Kipps.AI &amp; WhatsApp Integration Status</h3>
            <p class="text-secondary text-sm">${l(c.note||"")}</p>
          </div>
          <span class="badge ${c.live_configured?"badge-success":"badge-warning"}">
            ${c.live_configured?"Live Kipps Connected":"Adapter Foundation (Credentials Pending)"}
          </span>
        </div>

        <div class="admin-kpi-grid" style="grid-template-columns:repeat(5,minmax(0,1fr));margin-top:var(--space-4);">
          <div class="card admin-kpi-card">
            <span class="kpi-label">Inbound Messages</span>
            <strong class="kpi-value">${y.inbound_count||0}</strong>
            <span class="kpi-sub">${H.length} phone thread(s)</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Outbound Messages</span>
            <strong class="kpi-value">${y.outbound_count||0}</strong>
            <span class="kpi-sub">${y.sent_count||0} delivered live</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Failed / Mocked Outbound</span>
            <strong class="kpi-value" style="color:#D97706;">${y.failed_or_mocked_count||0}</strong>
            <span class="kpi-sub">Retryable from log below</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Human Escalations</span>
            <strong class="kpi-value">${y.escalations_count||0}</strong>
            <span class="kpi-sub">WhatsApp support tickets</span>
          </div>
          <div class="card admin-kpi-card">
            <span class="kpi-label">Order Notifications</span>
            <strong class="kpi-value">${y.notifications_count||0}</strong>
            <span class="kpi-sub">${x.length} approved templates</span>
          </div>
        </div>

        ${(c.missing_credentials||[]).length>0?`
          <p class="text-xs text-secondary" style="margin-top:var(--space-3);">
            <strong>Required env keys for live Kipps delivery:</strong> ${c.missing_credentials.map(f=>`<code>${l(f)}</code>`).join(", ")}
          </p>
        `:""}
      </div>

      <div class="admin-overview-grid" style="margin-bottom:var(--space-6);">
        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Incoming &amp; Outgoing Message Logs</h3>
          ${L.length===0?'<p class="text-secondary text-sm">No WhatsApp webhook messages or outbound notifications recorded yet.</p>':`<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-messages-table">
                  <thead>
                    <tr><th>Dir</th><th>Phone / Customer</th><th>Intent / Event</th><th>Message</th><th>Delivery</th><th>Action</th></tr>
                  </thead>
                  <tbody>
                    ${L.map(f=>`
                      <tr>
                        <td><span class="badge ${f.direction==="inbound"?"badge-primary":"badge-neutral"}">${l(f.direction)}</span></td>
                        <td>
                          <div class="text-sm"><strong>${l(f.phone_number)}</strong></div>
                          <div class="text-xs text-secondary">${l(f.customer_id||"Unlinked")}</div>
                        </td>
                        <td class="text-xs">${l(f.intent||f.event_type||"-")}</td>
                        <td class="text-xs" style="max-width:240px;">${l(String(f.body||"").slice(0,120))}</td>
                        <td>
                          <span class="badge ${f.delivery_status==="sent"?"badge-success":f.delivery_status==="failed"?"badge-error":"badge-neutral"}">
                            ${l(f.delivery_status)}
                          </span>
                          ${f.retry_count>0?`<div class="text-xs text-secondary">Retries: ${f.retry_count}</div>`:""}
                        </td>
                        <td>
                          ${f.direction==="outbound"&&["failed","mocked_not_configured"].includes(f.delivery_status)?`<button type="button" class="btn btn-outline btn-sm wa-retry-btn" data-mid="${f.id}">Retry</button>`:'<span class="text-xs text-secondary">—</span>'}
                        </td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>

        <div class="card">
          <h3 style="margin-bottom:var(--space-3);">Support Conversations &amp; Escalations</h3>
          ${R.length===0?'<p class="text-secondary text-sm" style="margin-bottom:var(--space-4);">No WhatsApp human escalations open.</p>':`<div class="admin-table-wrap" style="margin-bottom:var(--space-4);">
                <table class="admin-table">
                  <thead><tr><th>Ticket</th><th>Customer</th><th>Order</th><th>Status</th></tr></thead>
                  <tbody>
                    ${R.map(f=>`
                      <tr>
                        <td><strong>${l(f.ticket_id)}</strong></td>
                        <td>${l(f.customer_id)}</td>
                        <td>${l(f.order_id||"General")}</td>
                        <td><span class="badge badge-warning">${l(f.status)}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}

          <h4 style="margin-bottom:var(--space-2);">Notification Delivery Log &amp; Templates</h4>
          ${v.length===0?'<p class="text-secondary text-sm">No automated state notifications triggered yet.</p>':`<div class="admin-table-wrap">
                <table class="admin-table" id="admin-wa-notifs-table">
                  <thead><tr><th>Order</th><th>Event</th><th>Template</th><th>Status</th></tr></thead>
                  <tbody>
                    ${v.map(f=>`
                      <tr>
                        <td><strong>${l(f.order_id||"-")}</strong></td>
                        <td>${l(f.event_type)}</td>
                        <td><code style="font-size:0.72rem;">${l(f.template_name)}</code></td>
                        <td><span class="badge badge-neutral">${l(f.status)}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>`}
        </div>
      </div>`,d.querySelectorAll(".wa-retry-btn").forEach(f=>{f.addEventListener("click",async()=>{const F=parseInt(f.dataset.mid,10);try{const M=await ps(F);$(`Retry #${M.retry_count} completed (${M.delivery_status})`,"info"),await N(d)}catch(M){$(M.message||"Retry failed","error")}})})}await g()}X("/",Bs);X("/products",Gs);X("/products/:id",zs);X("/cart",Ws);X("/wishlist",Vs);X("/checkout",Ks);X("/order-confirmation/:id",Xs);X("/orders",Ys);X("/orders/:id",nn);X("/returns",cn);X("/support",ln);X("/profile",dn);X("/login",un);X("/info/:slug",mn);X("/admin",vn);const ct=document.getElementById("app"),gn=ka();ct.appendChild(gn);const ze=document.createElement("main");ze.id="main-content";ze.setAttribute("role","main");ct.appendChild(ze);const hn=wa();ct.appendChild(hn);const yn=Fs();document.body.appendChild(yn);pa(ze);
