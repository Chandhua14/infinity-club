import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Games from "./pages/Games";
import Coding from "./pages/Coding";
import Editing from "./pages/Editing";
import Members from "./pages/Members";
import Contact from "./pages/Contact";
import "./App.css";

// Custom hook to track active route
function useActivePath() {
  const location = useLocation();
  return location.pathname;
}

// Navbar Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activePath = useActivePath();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/games", label: "Games", icon: "🎮" },
    { path: "/coding", label: "Coding", icon: "💻" },
    { path: "/editing", label: "Editing", icon: "🎬" },
    { path: "/members", label: "Members", icon: "👥" },
    { path: "/contact", label: "Upcoming Programs", icon: "📅" }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <div className="logo">
            <span className="logo-icon">🎮</span>
            <span className="logo-text">
              <span className="logo-main">INFINITY CLUB</span>
              <span className="logo-sub">Where Creativity Meets Technology</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.path} className="nav-item">
              <Link 
                to={item.path} 
                className={`nav-link ${activePath === item.path ? 'active' : ''}`}
                onClick={closeMenu}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                <span className="active-indicator"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        
        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/coding" element={<Coding />} />
            <Route path="/editing" element={<Editing />} />
            <Route path="/members" element={<Members />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🎮 Gaming & Coding Club</h3>
              <p>Where creativity meets technology. Join us to explore, learn, and create amazing projects together!</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/games">Games</Link></li>
                <li><Link to="/coding">Coding</Link></li>
                <li><Link to="/contact">Upcoming Programs</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect With Us</h4>
              <div className="social-links">
                <a href="#" aria-label="Discord">📱 Discord</a>
                <a href="#" aria-label="Instagram">📸 Instagram</a>
                <a href="#" aria-label="GitHub">💻 GitHub</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Gaming & Coding Club. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;