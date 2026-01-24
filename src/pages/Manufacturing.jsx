import { useEffect } from 'react';

function Manufacturing() {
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

  const processes = [
    {
      step: '01',
      title: 'Material Selection',
      description: 'We carefully select premium quality raw materials from certified sustainable sources.',
      icon: '🌲'
    },
    {
      step: '02',
      title: 'Design & Planning',
      description: 'Our expert designers create detailed blueprints and cutting plans to minimize waste.',
      icon: '📐'
    },
    {
      step: '03',
      title: 'Precision Cutting',
      description: 'Using state-of-the-art CNC machines and traditional tools for accurate cuts.',
      icon: '⚙️'
    },
    {
      step: '04',
      title: 'Assembly',
      description: 'Skilled craftsmen carefully assemble each piece using traditional joinery techniques.',
      icon: '🔨'
    },
    {
      step: '05',
      title: 'Finishing',
      description: 'Multiple layers of eco-friendly finish are applied for durability and beauty.',
      icon: '🎨'
    },
    {
      step: '06',
      title: 'Quality Control',
      description: 'Every piece undergoes rigorous inspection to meet our high standards.',
      icon: '✓'
    }
  ];

  return (
    <div className="manufacturing-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Manufacturing Process</h1>
          <p className="page-subtitle">Where craftsmanship meets innovation</p>
        </div>
      </section>

      <section className="intro-section animate-on-scroll">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-image">
              <img src="https://images.pexels.com/photos/4792509/pexels-photo-4792509.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Manufacturing facility" />
            </div>
            <div className="intro-content">
              <h2>Our Manufacturing Excellence</h2>
              <p>At Comfort Craft, we blend traditional woodworking artistry with modern manufacturing technology to create furniture that stands the test of time.</p>
              <p>Our 50,000 sq ft facility houses cutting-edge machinery alongside skilled craftsmen who have honed their skills over decades. This unique combination ensures every piece meets our exacting standards.</p>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">15k+</div>
                  <div className="stat-label">Products Soled</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">30</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10k+</div>
                  <div className="stat-label">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section animate-on-scroll">
        <div className="container">
          <h2 className="section-title">Our Production Process</h2>
          <div className="process-grid">
            {processes.map((process, index) => (
              <div key={index} className="process-card animate-on-scroll" style={{ '--delay': `${index * 0.2}s`, animationDelay: `${index * 0.15}s` }}>
                <div className="feature-wave">
                  <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                    <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                  </svg>
                  <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                    <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="process-step">{process.step}</div>
                <div className="process-icon">{process.icon}</div>
                <h3>{process.title}</h3>
                <p>{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="technology-section animate-on-scroll">
        <div className="container">
          <h2 className="section-title">Technology & Tools</h2>
          <div className="tech-grid">
            <div className="tech-card" style={{ '--delay': '0s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <img src="https://images.pexels.com/photos/5974058/pexels-photo-5974058.jpeg?auto=compress&cs=tinysrgb&w=600" alt="CNC Machine" />
              <h3>CNC Machines</h3>
              <p>Computer-controlled cutting for precision and consistency</p>
            </div>
            <div className="tech-card" style={{ '--delay': '0.3s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <img src="https://images.pexels.com/photos/4792288/pexels-photo-4792288.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Hand Tools" />
              <h3>Traditional Tools</h3>
              <p>Time-tested hand tools for fine detailing and finishing</p>
            </div>
            <div className="tech-card" style={{ '--delay': '0.6s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <img src="https://images.pexels.com/photos/7218530/pexels-photo-7218530.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Quality Testing" />
              <h3>Quality Testing</h3>
              <p>Advanced testing equipment ensures durability</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sustainability-section animate-on-scroll">
        <div className="container">
          <div className="sustainability-content">
            <div className="sustainability-text">
              <h2>Sustainable Manufacturing</h2>
              <p>We are committed to environmental responsibility in every aspect of our manufacturing process.</p>
              <ul className="sustainability-list">
                <li><strong>Sustainable Sourcing:</strong> All wood comes from FSC-certified forests</li>
                <li><strong>Waste Reduction:</strong> 90% of our wood waste is recycled or repurposed</li>
                <li><strong>Energy Efficiency:</strong> Solar panels power 60% of our facility</li>
                <li><strong>Eco-Friendly Finishes:</strong> Water-based, low-VOC coatings only</li>
                <li><strong>Packaging:</strong> Biodegradable and recycled materials</li>
              </ul>
            </div>
            <div className="sustainability-image">
              <img src="https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Sustainable forestry" />
            </div>
          </div>
        </div>
      </section>

      <section className="certifications-section animate-on-scroll">
        <div className="container">
          <h2 className="section-title">Certifications & Standards</h2>
          <div className="certifications-grid">
            <div className="cert-card" style={{ '--delay': '0s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="cert-icon">🏆</div>
              <h3>ISO 9001:2015</h3>
              <p>Quality Management</p>
            </div>
            <div className="cert-card" style={{ '--delay': '0.2s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="cert-icon">🌱</div>
              <h3>FSC Certified</h3>
              <p>Sustainable Forestry</p>
            </div>
            <div className="cert-card" style={{ '--delay': '0.4s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="cert-icon">✓</div>
              <h3>BIS Approved</h3>
              <p>Indian Standards</p>
            </div>
            <div className="cert-card" style={{ '--delay': '0.6s' }}>
              <div className="feature-wave">
                <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
                <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                </svg>
              </div>
              <div className="cert-icon">🌍</div>
              <h3>Green Certified</h3>
              <p>Eco-Friendly Products</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Manufacturing;
