import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { products, formatPrice } from '../data';
import './Navbar.css';

export const Navbar = () => {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser } = useAuth();
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle ESC key to close search modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', handleKeyDown);
      // Autofocus input
      setTimeout(() => {
        if (searchInputRef.current) searchInputRef.current.focus();
      }, 100);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // Lock body scroll when mobile menu or search overlay is open
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, isSearchOpen]);


  // Live search products
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = products.filter(
      p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSearchResultClick = (productId) => {
    navigate(`/product/${productId}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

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
             <button 
               className="icon-action hover-scale" 
               onClick={() => setIsSearchOpen(true)}
               aria-label="Search"
             >
               <Search size={22} />
             </button>
             
             <NavLink to="/account" className="icon-action hover-scale hide-on-mobile" aria-label="Account">
               <User size={22} className={currentUser ? 'text-primary' : ''} />
               {currentUser && <span className="user-status-indicator"></span>}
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

      {/* Fullscreen Search Overlay */}
      {isSearchOpen && (
        <div className="search-overlay">
          <div className="search-container">
            <form onSubmit={handleSearchSubmit} className="search-header">
              <input 
                ref={searchInputRef}
                type="text" 
                placeholder="SEARCH COLLECTION" 
                className="search-input-field"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="button" 
                className="search-close-btn"
                onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }}
              >
                <X size={32} />
              </button>
            </form>

            {searchResults.length > 0 ? (
              <div className="search-results-list">
                {searchResults.map(product => (
                  <button 
                    key={product.id}
                    className="search-result-item"
                    onClick={() => handleSearchResultClick(product.id)}
                  >
                    <img src={product.image} alt={product.name} className="search-result-img" />
                    <div className="search-result-details" style={{ textAlign: 'left' }}>
                      <h3>{product.name}</h3>
                      <p>{formatPrice(product.price)} — <span style={{ textTransform: 'uppercase', fontSize: '0.75rem', opacity: 0.8 }}>{product.category}</span></p>
                    </div>
                  </button>
                ))}
              </div>
            ) : searchQuery.trim() !== '' ? (
              <p className="text-secondary mono text-center mt-10">No items found matching "{searchQuery}"</p>
            ) : (
              <p className="text-secondary mono text-center mt-10 text-xs tracking-widest uppercase">Start typing to search the atelier catalog...</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
