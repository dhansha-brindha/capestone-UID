/* Great Finspire — Shared JavaScript */

const NAV_HTML = `
<nav>
  <div class="nav-logo">
    <div class="nav-logo-inner">
      <a href="index.html">
        <svg viewBox="0 0 60 60" fill="none">
          <polygon points="30,4 54,18 54,42 30,56 6,42 6,18" fill="none" stroke="#3bbf93" stroke-width="3"/>
          <rect x="18" y="22" width="5" height="18" fill="#1a3a4a"/>
          <rect x="26" y="16" width="5" height="24" fill="#3bbf93"/>
          <rect x="34" y="26" width="5" height="14" fill="#1a3a4a"/>
        </svg>
      </a>
      <div class="nav-logo-text">
        <span class="brand">Great Finspire</span>
        <span class="tagline">Your Wealth, Our Expertise</span>
      </div>
    </div>
    <span class="amfi">AMFI Registered Mutual Fund Distributor</span>
  </div>
  <div class="nav-links">
    <a href="index.html" data-page="index">Home</a>
    <a href="about.html" data-page="about">About Us</a>
    <div class="dropdown">
      <a href="#">Services &#9660;</a>
      <div class="dropdown-menu">
        <a href="mutual-fund.html" data-page="mutual-fund">Mutual Funds</a>
        <a href="aif.html" data-page="aif">AIF</a>
        <a href="health-insurance.html" data-page="health-insurance">Health Insurance</a>
        <a href="life-insurance.html" data-page="life-insurance">Life Insurance</a>
      </div>
    </div>
    <div class="dropdown">
      <a href="#">MF Research &#9660;</a>
      <div class="dropdown-menu">
        <a href="fund-performance.html" data-page="fund-performance">Fund Performance</a>
        <a href="sip-calculator.html" data-page="sip-calculator">SIP Calculator</a>
        <a href="nri-corner.html" data-page="nri-corner">NRI Corner</a>
      </div>
    </div>
    <div class="dropdown">
      <a href="#">Calculators &#9660;</a>
      <div class="dropdown-menu">
        <a href="sip-calculator.html">SIP Calculator</a>
        <a href="sip-calculator.html#lumpsum">Lumpsum Calculator</a>
        <a href="sip-calculator.html#goal">Goal Calculator</a>
      </div>
    </div>
    <a href="news.html" data-page="news">News</a>
    <a href="contact.html" data-page="contact">Contact Us</a>
    <a href="login.html" class="btn-login">&#128274; Login</a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-grid">
    <div class="footer-col">
      <h4>Office — Calicut</h4>
      <address>
        Great Finspire<br>
        4th Floor, Finspire Tower,<br>
        MG Road, Calicut,<br>
        Kerala - 673001
      </address>
      <div class="contact-line">📱 +91 90000 00001</div>
      <div class="contact-line">✉️ Connect@greatfinspire.in</div>
    </div>
    <div class="footer-col">
      <h4>Office — Kochi</h4>
      <address>
        Great Finspire<br>
        3rd Floor, Greenfield Hub,<br>
        Infopark Phase 1, Kochi,<br>
        Kerala - 682030
      </address>
      <div class="contact-line">📱 +91 90000 00002</div>
      <div class="contact-line">✉️ Connect@greatfinspire.in</div>
    </div>
    <div class="footer-col">
      <h4>Useful Links</h4>
      <ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="mutual-fund.html">Our Services</a></li>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="#">Commission Disclosures</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Our Offerings</h4>
      <ul>
        <li><a href="sip-calculator.html">Calculators</a></li>
        <li><a href="news.html">Blog &amp; News</a></li>
        <li><a href="nri-corner.html">NRI Corner</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>FAQs</h4>
      <ul>
        <li><a href="mutual-fund.html">Mutual Fund FAQs</a></li>
        <li><a href="nri-corner.html">NRI Corner FAQs</a></li>
        <li><a href="aif.html">AIF FAQs</a></li>
      </ul>
    </div>
  </div>

  <div class="app-buttons">
    <a href="#" class="app-btn">
      <svg viewBox="0 0 24 24" fill="none"><path d="M3 20.5v-17c0-.83 1-1.3 1.7-.8l14 8.5c.7.4.7 1.4 0 1.8l-14 8.5c-.7.5-1.7 0-1.7-.8z" fill="#4CAF50"/></svg>
      <div class="app-text"><small>GET IT ON</small><strong>Google Play</strong></div>
    </a>
    <a href="#" class="app-btn">
      <svg viewBox="0 0 24 24" fill="white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
      <div class="app-text"><small>Download on the</small><strong>App Store</strong></div>
    </a>
  </div>

  <div class="footer-amfi">
    <div class="amfi-logo">AMFI</div>
    <p>AMFI (Association of Mutual Funds in India) Certified Mutual Fund Distributor. ARN-XXXXXX. ARN Valid from - 01.01.2024 | Valid till - 31.12.2026<br>
    Mutual Fund investments are subject to market risks, read all scheme related documents carefully before investing.</p>
  </div>

  <div class="footer-bottom">
    <p>©2025 Great Finspire. All Rights Reserved</p>
    <p>Designed &amp; Developed by <a href="#">greatfinspire.in</a></p>
  </div>
</footer>
<button class="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">&#8679;</button>`;

document.addEventListener('DOMContentLoaded', function () {
  var navEl = document.getElementById('shared-nav');
  if (navEl) navEl.outerHTML = NAV_HTML;
  var footerEl = document.getElementById('shared-footer');
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;
  var page = document.body.getAttribute('data-page') || '';
  document.querySelectorAll('nav a[data-page]').forEach(function(link) {
    if (link.getAttribute('data-page') === page) link.classList.add('active-link');
  });
});
