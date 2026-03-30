import React from 'react';
import { NavLink } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        
        {/* Column 1: Logo & Tagline */}
        <div className="footer-col">
          <h2 className="footer-logo">LUMIÈRE</h2>
          <p className="footer-tagline text-secondary mt-2">
            Redefining modern luxury through technical precision and uncompromising aesthetics.
          </p>
        </div>

        {/* Column 2: Shop Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Shop</h4>
          <div className="footer-links">
            <NavLink to="/shop?category=Outerwear" className="footer-link hover-scale">Outerwear</NavLink>
            <NavLink to="/shop?category=Tops" className="footer-link hover-scale">Tops</NavLink>
            <NavLink to="/shop?category=Bottoms" className="footer-link hover-scale">Bottoms</NavLink>
            <NavLink to="/shop?category=Accessories" className="footer-link hover-scale">Accessories</NavLink>
            <NavLink to="/shop?category=Shoes" className="footer-link hover-scale">Shoes</NavLink>
          </div>
        </div>

        {/* Column 3: Company Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <div className="footer-links">
            <NavLink to="/about" className="footer-link hover-scale">About Us</NavLink>
            <NavLink to="/journal" className="footer-link hover-scale">Journal</NavLink>
            <NavLink to="/careers" className="footer-link hover-scale">Careers</NavLink>
            <NavLink to="/contact" className="footer-link hover-scale">Contact</NavLink>
          </div>
        </div>

        {/* Column 4: Social */}
        <div className="footer-col">
          <h4 className="footer-heading">Follow Us</h4>
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon hover-scale" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon hover-scale" aria-label="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon hover-scale" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon hover-scale" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom container">
        <p className="copyright text-secondary text-xs">
          &copy; {new Date().getFullYear()} LUMIÈRE. All rights reserved.
        </p>
        
        <div className="payment-icons text-secondary">
          <span className="text-xs font-semibold">VISA</span>
          <span className="text-xs font-semibold">MC</span>
          <span className="text-xs font-semibold">UPI</span>
          <span className="text-xs font-semibold">RuPay</span>
        </div>

        <div className="legal-links">
          <NavLink to="/privacy" className="footer-link text-xs hover-scale">Privacy</NavLink>
          <span className="divider">·</span>
          <NavLink to="/terms" className="footer-link text-xs hover-scale">Terms</NavLink>
        </div>
      </div>
    </footer>
  );
};
