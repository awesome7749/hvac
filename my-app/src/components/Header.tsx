import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">❄️</span>
          <span className="header__logo-text">MA HVAC</span>
        </Link>

        <nav className={`header__nav ${mobileMenuOpen ? 'open' : ''}`}>
          <Link 
            to="/" 
            className={`header__nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/wizard" 
            className={`header__nav-link ${isActive('/wizard') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Start Project
          </Link>
          <Link 
            to="/mass-save" 
            className={`header__nav-link ${isActive('/mass-save') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Rebates
          </Link>
          <Link 
            to="/faq" 
            className={`header__nav-link ${isActive('/faq') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            FAQ
          </Link>
        </nav>

        <div className="header__actions">
          <a href="tel:+1234567890" className="header__phone">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>(123) 456-7890</span>
          </a>
          <Link to="/wizard" className="header__cta">
            Get Started
          </Link>
        </div>

        <button 
          className="header__mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {mobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;

