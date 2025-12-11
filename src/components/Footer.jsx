import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Bright Agencies</h3>
            <p>Crafting quality furniture since 1995. We specialize in mattresses, chairs, dining tables, and cots that combine comfort with durability.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/manufacturing">Manufacturing</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Products</h4>
            <ul className="footer-links">
              <li><Link to="/products">Mattresses</Link></li>
              <li><Link to="/products">Chairs</Link></li>
              <li><Link to="/products">Dining Tables</Link></li>
              <li><Link to="/products">Cots</Link></li>
              <li><Link to="/products">Dressing Tables</Link></li>
              <li><Link to="/products">Cupboards</Link></li>
              <li><Link to="/products">Sofas</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li>📍 3/2 30 Bharathinagar k vadamadurai coimbatore 641017</li>
              <li>📞 +91 9842284449 </li> 
              <li>✉️ info@comfortcraft.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Comfort Craft. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
