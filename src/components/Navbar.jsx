import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export const Navbar = () => {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Example placeholder for wishlist
  const wishlistCount = 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/collections' },
    { name: 'About', path: '/about' },
    { name: 'Journal', path: '/journal' },
  ];

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          
          {/* Mobile Hamburger */}
          <button 
            className="mobile-menu-toggle md-hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo Left */}
          <NavLink to="/" className="nav-logo hover-scale">
            LUMIÈRE
          </NavLink>

          {/* Nav Links Center Desktop */}
          <div className="nav-links desktop-only">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Icons Cluster */}
          <div className="nav-actions">
             <button className="icon-action hover-scale" aria-label="Search">
               <Search size={22} />
             </button>
             
             <NavLink to="/account" className="icon-action hover-scale hide-on-mobile" aria-label="Account">
               <User size={22} />
             </NavLink>

             <NavLink to="/wishlist" className="icon-action hover-scale" aria-label="Wishlist">
               <Heart size={22} />
               {wishlistCount > 0 && <span className="badge-count animate-pop">{wishlistCount}</span>}
             </NavLink>

             <NavLink to="/cart" className="icon-action hover-scale" aria-label="Cart">
               <ShoppingBag size={22} />
               {cartCount > 0 && <span className="badge-count cart-badge animate-pop">{cartCount}</span>}
             </NavLink>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-In Full Screen Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <button 
          className="mobile-close-btn hover-scale" 
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        
        <div className="mobile-links">
          {navLinks.map((link, idx) => (
            <NavLink 
              key={link.name} 
              to={link.path}
              className="mobile-link"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </NavLink>
          ))}
          <div className="mobile-divider" />
          <NavLink to="/account" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>
            My Account
          </NavLink>
        </div>
      </div>
    </>
  );
};
