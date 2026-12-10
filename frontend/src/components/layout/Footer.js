/**
 * ShopSathi E-Commerce Footer
 */
import { logoFull } from '../common/Logo.js';

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${logoFull(152, 'light')}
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
  `;
  return footer;
}
