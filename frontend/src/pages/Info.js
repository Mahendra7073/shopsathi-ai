/**
 * ShopSathi Informational & Policy Pages (#/info/:slug)
 */

const INFO_CONTENT = {
  about: {
    title: 'About ShopSathi AI',
    subtitle: 'Smart Shopping. Better Choices.',
    body: `
      <p><strong>ShopSathi AI</strong> is a full-stack Indian e-commerce and AI customer support platform developed as a B.Tech CSE Minor Project at <strong>MBM University, Jodhpur</strong> by Mahendra Gurjar (24UCSE4018) and Kailash (24UCSE4014).</p>
      <p style="margin-top:var(--space-4);">The platform pairs a 100-product catalog across six everyday departments (Electronics, Fashion, Footwear, Home &amp; Kitchen, Beauty &amp; Personal Care, and Sports &amp; Fitness) with a deterministic multilingual Chat &amp; Voice assistant supporting English, Hindi, and Hinglish.</p>
    `,
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'We are here to help 24/7',
    body: `
      <p><strong>Customer Support Email:</strong> support@shopsathi.ai</p>
      <p style="margin-top:var(--space-3);"><strong>Academic Institution:</strong> Department of Computer Science &amp; Engineering, MBM University, Jodhpur, Rajasthan</p>
      <p style="margin-top:var(--space-3);">Need instant help with an order, return, or refund? Open the <a href="#/support">Support Center</a> or click <strong>Ask ShopSathi AI</strong>.</p>
    `,
  },
  'return-policy': {
    title: 'Return & Refund Policy',
    subtitle: 'Transparent 7-day customer protection',
    body: `
      <ul class="policy-list">
        <li>Returns are accepted within <strong>7 calendar days</strong> of delivery on eligible products.</li>
        <li>Items must be unused, in original packaging, with tags and invoice intact.</li>
        <li>Personal hygiene, oral care, skincare, bottles, and innerwear items are marked <strong>Non-Returnable (Final Sale)</strong>.</li>
        <li>Refunds are processed within <strong>3–5 business days</strong> to the original payment method upon quality check.</li>
      </ul>
      <div style="margin-top:var(--space-6);">
        <a href="#/returns" class="btn btn-primary">Go to Returns &amp; Refunds</a>
      </div>
    `,
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Customer data isolation & privacy commitment',
    body: `
      <p>ShopSathi AI enforces strict server-side customer data isolation using authenticated session headers (<code>X-Customer-ID</code>). Customers can only view or modify orders, returns, refunds, and support tickets belonging to their own account.</p>
      <p style="margin-top:var(--space-4);">Cart and wishlist preferences are stored locally in your browser via <code>localStorage</code>. Never share passwords, OTPs, card CVVs, or UPI PINs in chat.</p>
    `,
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Platform usage & demo terms',
    body: `
      <p>ShopSathi AI currently operates as an academic and demonstration storefront showcasing catalog discovery, order tracking, 7-day return eligibility verification, refund status lookup, and support ticket escalation.</p>
      <p style="margin-top:var(--space-4);">Product prices, MRP discounts, catalog ratings, and delivery pincode estimates displayed on this site are seeded demonstration records.</p>
    `,
  },
};

export async function renderInfo(container, params) {
  const slug = (params.slug || 'about').toLowerCase();
  const page = INFO_CONTENT[slug] || INFO_CONTENT.about;

  container.innerHTML = `
    <div class="page-content">
      <div class="container" style="max-width:820px;">
        <nav class="breadcrumb">
          <a href="#/">Home</a> <span>/</span> <span>${page.title}</span>
        </nav>
        <div class="card" style="padding:var(--space-8);">
          <h1>${page.title}</h1>
          <p class="text-secondary" style="margin-top:var(--space-2);margin-bottom:var(--space-6);">${page.subtitle}</p>
          <div class="divider"></div>
          <div style="line-height:1.8;color:var(--color-text);">${page.body}</div>
        </div>
      </div>
    </div>
  `;
}
