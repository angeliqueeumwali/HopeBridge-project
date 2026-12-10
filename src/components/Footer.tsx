import { config, TO_BE_ADDED } from '../config';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/images/logo.png" alt="HopeBridge Residential Care LLC logo" className="footer-logo" />
        </div>
        <div>
          <h4>Quick links</h4>
          <ul className="plain">
            <li><a href="#/">Home</a></li>
            <li><a href="#/about">About Us</a></li>
            <li><a href="#/services">Our Services</a></li>
            <li><a href="#/careers">Join Our Team</a></li>
            <li><a href="#/donate">Donate</a></li>
            <li><a href="#/contact">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="plain">
            <li>Phone: {config.phone || TO_BE_ADDED}</li>
            {config.additionalPhone && <li>Additional Phone: {config.additionalPhone}</li>}
            <li>Email: {config.email || TO_BE_ADDED}</li>
            <li>Address: {config.address || TO_BE_ADDED}</li>
            <li>Location: {config.location}</li>
          </ul>
        </div>
      </div>
      <div className="wrap copyright">
        © {CURRENT_YEAR} {config.companyName} · {config.domain}
      </div>
    </footer>
  );
}
