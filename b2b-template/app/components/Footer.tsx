export default function Footer() {
  return (
    <footer className="footer-b2b">
      <div className="container">
        <div className="footer-b2b-grid">
          {/* Col 1: Brand + newsletter + security badges */}
          <div className="footer-brand">
            <span className="footer-logo">{/* TODO: copy */}CompanyName</span>
            <p className="footer-tagline">
              {/* TODO: copy */}
              The enterprise platform that helps revenue teams close more deals, faster.
            </p>
            {/* TODO: wire newsletter */}
            <form className="footer-newsletter" action="#" method="post">
              <input
                type="email"
                name="email"
                placeholder="Work email"
                aria-label="Email for newsletter"
              />
              <button type="submit">Subscribe to updates</button>
            </form>
            <div className="footer-security-badges">
              <span className="footer-security-badge">SOC 2</span>
              <span className="footer-security-badge">GDPR</span>
              <span className="footer-security-badge">ISO 27001</span>
            </div>
          </div>

          {/* Col 2: Product */}
          <div>
            <span className="footer-col-title">Product</span>
            <ul className="footer-links">
              <li><a href="/product">Features</a></li>
              <li><a href="/pricing">Pricing</a></li>
              <li><a href="#">Changelog {/* TODO */}</a></li>
              <li><a href="#">Roadmap {/* TODO */}</a></li>
              <li><a href="#">Status {/* TODO */}</a></li>
            </ul>
          </div>

          {/* Col 3: Solutions */}
          <div>
            <span className="footer-col-title">Solutions</span>
            <ul className="footer-links">
              <li><a href="/solutions/financial-services">Financial Services</a></li>
              <li><a href="/solutions/healthcare">Healthcare</a></li>
              <li><a href="/solutions/retail">Retail</a></li>
              <li><a href="/solutions/technology">Technology</a></li>
              <li><a href="/solutions/for-revenue-ops">Revenue Ops</a></li>
              <li><a href="/solutions/for-it-ops">IT Ops</a></li>
              <li><a href="/solutions/for-finance">Finance</a></li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div>
            <span className="footer-col-title">Company</span>
            <ul className="footer-links">
              <li><a href="/about">About</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/press">Press</a></li>
              <li><a href="/partners">Partners</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Col 5: Legal */}
          <div>
            <span className="footer-col-title">Legal</span>
            <ul className="footer-links">
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="/terms">Terms</a></li>
              <li><a href="/dpa">DPA</a></li>
              <li><a href="/cookies">Cookies</a></li>
              <li><a href="/subprocessors">Subprocessors</a></li>
              <li><a href="/security">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-b2b-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} {/* TODO: copy */}CompanyName, Inc. All rights reserved.
          </span>
          <ul className="footer-socials">
            <li><a href="#" aria-label="Twitter">Twitter</a></li>
            <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
            <li><a href="#" aria-label="GitHub">GitHub</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
