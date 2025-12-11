import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Manufacturing from './pages/Manufacturing';
import Contact from './pages/Contact';
import './App.css';

function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState('page-enter');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setStage('page-exit');
    }
  }, [location, displayLocation]);

  useEffect(() => {
    if (stage === 'page-exit') {
      const timeout = setTimeout(() => {
        setDisplayLocation(location);
        setStage('page-enter');
      }, 350);
      return () => clearTimeout(timeout);
    }
  }, [stage, location]);

  return (
    <div className={`page-transition ${stage}`}>
      <Routes location={displayLocation}>
        {children}
      </Routes>
    </div>
  );
}

function App() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    document.title = 'Comfort Craft - Premium Furniture Manufacturing';
    const loaderTimer = setTimeout(() => setShowLoader(false), 900);
    return () => clearTimeout(loaderTimer);
  }, []);

  return (
    <Router>
      <div className="app">
        <Header />
        <AnimatedBackground />
        {showLoader && (
          <div className="page-loader">
            <div className="loader-icon">🛋️</div>
            <div className="loader-dots">
              <span />
              <span />
              <span />
            </div>
            <p>Preparing comfort...</p>
          </div>
        )}
        <main className="main-content">
          <PageTransition>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/contact" element={<Contact />} />
          </PageTransition>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
