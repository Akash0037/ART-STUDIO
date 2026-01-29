import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import BackToTop from './components/BackToTop';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      {/* Centralized scroll reset for every page change */}
      <ScrollToTop />
      
      <div className={`min-h-screen ${isMenuOpen ? 'menu-active' : ''}`}>
        
        {/* Navigation */}
        <Navbar isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
        
        {/* Main Content Wrapper */}
        <div id="app-root-container" className={isMenuOpen ? 'menu-open' : ''}>
          <main className="flex-grow pt-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>

        <BackToTop />
      </div>
    </Router>
  );
};

export default App;
