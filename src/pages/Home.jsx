import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      <section className={`hero ${isVisible ? 'visible' : ''}`}>
        <div className="hero-content">
          <h1 className="hero-title">Crafting Comfort,<br />Building Dreams</h1>
          <p className="hero-subtitle">Bright Agencies began with a vision — to create timeless furniture that blends craftsmanship, durability, and elegant design. What started as a small workshop has grown into a trusted studio crafting custom and ready-made furniture for homes across the region.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Luxury furniture" />
        </div>
      </section>

      <section className="features animate-on-scroll">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card" style={{ '--delay': '0s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="feature-icon">🏆</div>
              <h3>Premium Quality</h3>
              <p>Handcrafted furniture using the finest materials and traditional techniques</p>
            </div>
            <div className="feature-card" style={{ '--delay': '0.3s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="feature-icon">🌱</div>
              <h3>Sustainable</h3>
              <p>Eco-friendly manufacturing process with responsibly sourced materials</p>
            </div>
            <div className="feature-card" style={{ '--delay': '0.6s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="feature-icon">🛠️</div>
              <h3>Customizable</h3>
              <p>Tailored solutions to match your unique style and space requirements</p>
            </div>
          </div>
        </div>
      </section>

      <section className="showcase animate-on-scroll">
        <div className="container">
          <h2 className="section-title">Our Signature Collections</h2>
          <div className="showcase-grid">
            <div className="showcase-item">
              <img src="https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Mattresses" />
              <div className="showcase-overlay">
                <h3>Premium Mattresses</h3>
                <p>Orthopedic comfort for perfect sleep</p>
                <Link to="/products" className="btn btn-outline">View Collection</Link>
              </div>
            </div>
            <div className="showcase-item">
              <img src="https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Chairs" />
              <div className="showcase-overlay">
                <h3>Ergonomic Chairs</h3>
                <p>Style meets functionality</p>
                <Link to="/products" className="btn btn-outline">View Collection</Link>
              </div>
            </div>
            <div className="showcase-item">
              <img src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Dining Tables" />
              <div className="showcase-overlay">
                <h3>Dining Tables</h3>
                <p>Where families gather</p>
                <Link to="/products" className="btn btn-outline">View Collection</Link>
              </div>
            </div>
            <div className="showcase-item">
              <img src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Cots" />
              <div className="showcase-overlay">
                <h3>Luxury Cots</h3>
                <p>Rest in elegance</p>
                <Link to="/products" className="btn btn-outline">View Collection</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section animate-on-scroll">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Space?</h2>
            <p>Let us help you create the perfect environment with our custom furniture solutions</p>
            <Link to="/contact" className="btn btn-primary">Start Your Project</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
