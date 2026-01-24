import { useEffect } from 'react';

function About() {
  useEffect(() => {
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
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">About Us</h1>
          <p className="page-subtitle">Crafting Excellence Since 1995</p>
        </div>
      </section>

      <section className="about-story animate-on-scroll">
        <div className="container">
          <div className="story-grid">
            <div className="story-image">
              <img src="https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Our workshop" />
            </div>
            <div className="story-content">
              <h2>Our Story</h2>
              <p>Founded in 1995, Comfort Craft began as a small family workshop with a simple mission: to create furniture that brings comfort and joy to every home.</p>
              <p>Over the past 25+ years, we have grown from a modest operation into a leading furniture manufacturer, but our core values remain unchanged. We still believe in the power of craftsmanship, the importance of quality materials, and the value of customer satisfaction.</p>
              <p>Today, we combine traditional woodworking techniques with modern manufacturing processes to create furniture that stands the test of time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section animate-on-scroll">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card" style={{ '--delay': '0s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="value-icon">💎</div>
              <h3>Quality First</h3>
              <p>We never compromise on the quality of materials or craftsmanship. Every piece is built to last generations.</p>
            </div>
            <div className="value-card" style={{ '--delay': '0.2s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="value-icon">🤝</div>
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our priority. We work closely with you to bring your vision to life.</p>
            </div>
            <div className="value-card" style={{ '--delay': '0.4s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>We source materials responsibly and minimize waste in our manufacturing process.</p>
            </div>
            <div className="value-card" style={{ '--delay': '0.6s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="value-icon">🎨</div>
              <h3>Innovation</h3>
              <p>While honoring tradition, we embrace modern design and manufacturing innovations.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
