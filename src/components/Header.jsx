import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [waveStyle, setWaveStyle] = useState({});
  const location = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    updateWavePosition();
  }, [location]);

  useEffect(() => {
    updateWavePosition();
    window.addEventListener('resize', updateWavePosition);
    return () => window.removeEventListener('resize', updateWavePosition);
  }, []);

  const updateWavePosition = () => {
    if (!navRef.current) return;
    
    const activeLink = navRef.current.querySelector('.nav-link.active');
    if (activeLink) {
      const navRect = navRef.current.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      
      setWaveStyle({
        left: `${linkRect.left - navRect.left}px`,
        width: `${linkRect.width}px`,
        opacity: 1,
      });
    } else {
      setWaveStyle({ opacity: 0 });
    }
  };

  const handleLinkHover = (e) => {
    if (!navRef.current) return;
    
    const navRect = navRef.current.getBoundingClientRect();
    const linkRect = e.currentTarget.getBoundingClientRect();
    
    setWaveStyle({
      left: `${linkRect.left - navRect.left}px`,
      width: `${linkRect.width}px`,
      opacity: 1,
    });
  };

  const handleLinkLeave = () => {
    updateWavePosition();
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/manufacturing', label: 'Manufacturing' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-icon">🛋️</span>
          <span className="logo-text">Bright Agencies</span>
        </Link>

        <nav 
          ref={navRef}
          className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        >
          <div className="nav-wave" style={waveStyle}>
            <svg className="wave-svg" viewBox="0 0 200 30" preserveAspectRatio="none">
              <path d="M0,15 Q25,5 50,15 T100,15 T150,15 T200,15 L200,30 L0,30 Z" fill="currentColor" />
            </svg>
            <svg className="wave-svg wave-svg-2" viewBox="0 0 200 30" preserveAspectRatio="none">
              <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,30 L0,30 Z" fill="currentColor" />
            </svg>
            <svg className="wave-svg wave-svg-3" viewBox="0 0 200 30" preserveAspectRatio="none">
              <path d="M0,18 Q25,8 50,18 T100,18 T150,18 T200,18 L200,30 L0,30 Z" fill="currentColor" />
            </svg>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              <span className="nav-link-text">{item.label}</span>
            </Link>
          ))}
        </nav>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
