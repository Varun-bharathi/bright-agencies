import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Orthopedic Memory Foam Mattress',
      category: 'mattresses',
      price: '₹25,999',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Memory foam', '10-year warranty', 'Dust mite resistant']
    },
    {
      id: 2,
      name: 'Luxury Spring Mattress',
      category: 'mattresses',
      price: '₹32,999',
      image: 'https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Pocket springs', 'Cooling gel layer', '15-year warranty']
    },
    {
      id: 3,
      name: 'Ergonomic Office Chair',
      category: 'chairs',
      price: '₹12,999',
      image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Lumbar support', 'Adjustable height', 'Breathable mesh']
    },
    {
      id: 4,
      name: 'Classic Dining Chair Set',
      category: 'chairs',
      price: '₹18,999',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Set of 4', 'Solid wood', 'Cushioned seats']
    },
    {
      id: 5,
      name: 'Executive Leather Chair',
      category: 'chairs',
      price: '₹24,999',
      image: 'https://images.pexels.com/photos/7785922/pexels-photo-7785922.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Genuine leather', 'Reclining', 'Premium comfort']
    },
    {
      id: 6,
      name: 'Modern 6-Seater Dining Table',
      category: 'tables',
      price: '₹42,999',
      image: 'https://images.pexels.com/photos/6527061/pexels-photo-6527061.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Solid oak wood', 'Extendable', 'Seats 6-8 people']
    },
    {
      id: 7,
      name: 'Rustic Farmhouse Table',
      category: 'tables',
      price: '₹38,999',
      image: 'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Reclaimed wood', 'Handcrafted', 'Unique design']
    },
    {
      id: 8,
      name: 'Glass Top Dining Table',
      category: 'tables',
      price: '₹35,999',
      image: 'https://images.pexels.com/photos/1909791/pexels-photo-1909791.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Tempered glass', 'Metal frame', 'Easy to clean']
    },
    {
      id: 9,
      name: 'King Size Wooden Cot',
      category: 'cots',
      price: '₹45,999',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Solid teak wood', 'Storage drawers', 'King size']
    },
    {
      id: 10,
      name: 'Designer Upholstered Bed',
      category: 'cots',
      price: '₹52,999',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Luxury fabric', 'LED headboard', 'Queen size']
    },
    {
      id: 11,
      name: 'Classic Wooden Bed Frame',
      category: 'cots',
      price: '₹39,999',
      image: 'https://images.pexels.com/photos/6585597/pexels-photo-6585597.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Sheesham wood', 'Traditional design', 'Very sturdy']
    },
    {
      id: 12,
      name: 'Premium Latex Mattress',
      category: 'mattresses',
      price: '₹48,999',
      image: 'https://images.pexels.com/photos/7315242/pexels-photo-7315242.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['100% natural latex', 'Hypoallergenic', '20-year warranty']
    },
    {
      id: 13,
      name: 'Signature Dressing Table with Mirror',
      category: 'dressing',
      price: '₹27,999',
      image: 'https://images.pexels.com/photos/6311651/pexels-photo-6311651.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Full-height mirror', 'Soft-close drawers', 'Warm teak finish']
    },
    {
      id: 14,
      name: 'Modern Sliding Door Cupboard',
      category: 'cupboards',
      price: '₹49,999',
      image: 'https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Sliding doors', 'Adjustable shelves', 'Matte oak veneer']
    },
    {
      id: 15,
      name: 'Family Lounge Sofa (3+1+1)',
      category: 'sofas',
      price: '₹58,999',
      image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
      features: ['Stain-resistant fabric', 'High-density foam', 'Solid wood frame']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'mattresses', label: 'Mattresses' },
    { id: 'chairs', label: 'Chairs' },
    { id: 'tables', label: 'Dining Tables' },
    { id: 'cots', label: 'Cots' },
    { id: 'dressing', label: 'Dressing Tables' },
    { id: 'cupboards', label: 'Cup Boards' },
    { id: 'sofas', label: 'Sofas' }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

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
  }, [activeCategory]);

  return (
    <div className="products-page">
      <section className="page-hero">
        <div className="container">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Discover our premium furniture collection</p>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="category-filter">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className="product-card animate-on-scroll" style={{ '--delay': `${index * 0.15}s`, animationDelay: `${index * 0.1}s` }}>
                <div className="feature-wave">
                  <svg className="wave-svg" viewBox="0 0 200 40" preserveAspectRatio="none">
                    <path d="M0,20 Q25,10 50,20 T100,20 T150,20 T200,20 L200,40 L0,40 Z" fill="currentColor" />
                  </svg>
                  <svg className="wave-svg wave-svg-2" viewBox="0 0 200 40" preserveAspectRatio="none">
                    <path d="M0,25 Q25,15 50,25 T100,25 T150,25 T200,25 L200,40 L0,40 Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-overlay">
                    <Link to="/contact" className="btn btn-primary">Inquire Now</Link>
                  </div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                  <ul className="product-features">
                    {product.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="custom-section animate-on-scroll">
        <div className="container">
          <div className="custom-content">
            <h2>Need Something Custom?</h2>
            <p>We specialize in creating bespoke furniture tailored to your exact specifications. From dimensions to materials, we can bring your vision to life.</p>
            <Link to="/contact" className="btn btn-primary">Request Custom Design</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
