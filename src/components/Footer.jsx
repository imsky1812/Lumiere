import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          {/* Column 1: Brand & Tagline */}
          <div className="footer-col">
            <h2 className="footer-logo">LUMIÈRE</h2>
            <p className="footer-tagline">
              Defining the boundary between digital precision and physical elegance. Access private atelier viewing invitations.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Shop</h4>
            <div className="footer-links">
              <NavLink to="/shop" className="footer-link">New Arrivals</NavLink>
              <NavLink to="/collections" className="footer-link">Atelier Noir</NavLink>
              <NavLink to="/collections" className="footer-link">Ethereal Form</NavLink>
              <NavLink to="/shop" className="footer-link">Accessories</NavLink>
            </div>
          </div>

          {/* Column 3: Support */}
          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <div className="footer-links">
              <NavLink to="/shipping" className="footer-link">Shipping</NavLink>
              <NavLink to="/returns" className="footer-link">Returns</NavLink>
              <NavLink to="/contact" className="footer-link">Contact</NavLink>
              <NavLink to="/privacy" className="footer-link">Privacy</NavLink>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-col">
            <h4 className="footer-heading">Join the Inner Circle</h4>
            <p className="footer-link" style={{ fontSize: '0.75rem', marginBottom: 'var(--spacing-2)' }}>
              No noise, just vision. STAY UPDATED ON OUR LATEST DROPS.
            </p>
            <div className="newsletter-input-group">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="newsletter-input"
              />
              <button className="newsletter-btn">Sign Up</button>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} LUMIÈRE. ALL RIGHTS RESERVED.
          </p>
          
          <div className="social-links footer-links" style={{ flexDirection: 'row', gap: 'var(--spacing-4)' }}>
            <a href="#" className="footer-link text-xs">INSTAGRAM</a>
            <a href="#" className="footer-link text-xs">TWITTER</a>
            <a href="#" className="footer-link text-xs">BEHANCE</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
