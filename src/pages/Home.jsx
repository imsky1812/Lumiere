import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products, formatPrice } from '../data';
import { Button } from '../components/Button';
import './Home.css';

export const Home = () => {
  const navigate = useNavigate();

  const essentials = ['p10', 'p2', 'p13', 'p14', 'p1', 'p5', 'p8', 'p19']
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  const categories = [
    { name: 'Outerwear', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop' },
    { name: 'Tops', img: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=600&auto=format&fit=crop' },
    { name: 'Bottoms', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop' },
    { name: 'Shoes', img: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop' },
    { name: 'Accessories', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop' }
  ];

  return (
    <div className="home-page">
      
      {/* 1. Hero Section */}
      <section className="hero-section container">
        <div className="hero-content">
          <h1 className="hero-headline animate-fade-up">
            <span style={{ display: 'block' }}>REDEFINE </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              THE 
              <span className="inline-hero-img-wrap">
                <img 
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=200&auto=format&fit=crop" 
                  alt="Atelier detail" 
                  className="inline-hero-img"
                />
              </span>
            </span>
            <span style={{ display: 'block', color: 'var(--primary)' }}>SILHOUETTE</span>
          </h1>
          <p className="hero-subheadline animate-fade-up" style={{ animationDelay: '100ms' }}>
            Experimental garments engineered with technical precision. 
            Designed for the modern atelier.
          </p>
          <div className="hero-actions animate-fade-up" style={{ animationDelay: '200ms' }}>
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate('/shop')}
            >
              SHOP COLLECTION
            </Button>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '400ms' }}>
          <img 
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop" 
            alt="Editorial fashion" 
            className="hero-image"
          />
        </div>
      </section>

      {/* 1.5 Infinite Typography Marquee */}
      <div className="marquee-track">
        <div className="marquee-list">
          <span className="marquee-item">LUMIÈRE ATELIER</span>
          <span className="marquee-item">PRIVATE VIEWING INVITATION</span>
          <span className="marquee-item">SPRING SUMMER 2026</span>
          <span className="marquee-item">MODULAR OUTERWEAR SYSTEMS</span>
          {/* Duplicated for seamless loop */}
          <span className="marquee-item">LUMIÈRE ATELIER</span>
          <span className="marquee-item">PRIVATE VIEWING INVITATION</span>
          <span className="marquee-item">SPRING SUMMER 2026</span>
          <span className="marquee-item">MODULAR OUTERWEAR SYSTEMS</span>
        </div>
      </div>

      {/* 2. Atelier Noir - Concept 01 */}
      <section className="section container">
        <div className="atelier-section animate-fade-up">
          <div className="atelier-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop" 
              alt="Atelier Noir" 
              className="atelier-image"
            />
          </div>
          <div className="atelier-info">
            <span className="section-number">01</span>
            <h2 className="section-title">ATELIER NOIR</h2>
            <p className="footer-tagline" style={{ maxWidth: '400px', marginBottom: 'var(--spacing-6)' }}>
              A study in shadows and light. Our signature collection utilizes a "Dark Luxury" spectrum where the depth is found in the subtle shifts of texture.
            </p>
            <NavLink to="/collections" className="editorial-link">
              Explore the Collection
            </NavLink>
          </div>
        </div>
      </section>

      {/* 3. Ethereal Form - Concept 02 */}
      <section className="section container">
        <div className="atelier-section reverse animate-fade-up">
          <div className="atelier-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=800&auto=format&fit=crop" 
              alt="Ethereal Form" 
              className="atelier-image"
            />
          </div>
          <div className="atelier-info">
            <span className="section-number">02</span>
            <h2 className="section-title">ETHEREAL FORM</h2>
            <p className="footer-tagline" style={{ maxWidth: '400px', marginBottom: 'var(--spacing-6)' }}>
              Fluid movements and structural integrity. Every piece is designed to mirror the exclusivity of a high-fashion digital atelier.
            </p>
            <NavLink to="/collections" className="editorial-link">
              View Lookbook
            </NavLink>
          </div>
        </div>
      </section>

      {/* 4. Season Essentials - Carousel 03 */}
      <section className="section container" style={{ overflow: 'hidden' }}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--spacing-10)' }}>
          <div>
            <span className="section-number">03</span>
            <h2 className="section-title">SEASON ESSENTIALS</h2>
          </div>
          <NavLink to="/shop" className="editorial-link" style={{ marginBottom: 'var(--spacing-2)' }}>
            VIEW ALL PRODUCTS
          </NavLink>
        </div>

        <div className="essentials-carousel">
          {essentials.map((item) => (
            <NavLink key={item.id} to={`/product/${item.id}`} className="essential-card">
              <div className="essential-img-wrapper">
                <img src={item.image} alt={item.name} className="essential-img" />
              </div>
              <div className="essential-info">
                <h3 className="product-name">{item.name}</h3>
                <span className="product-price">{formatPrice(item.price)}</span>
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      {/* 5. Shop by Category - Grid 04 */}
      <section className="section container">
        <div className="section-header" style={{ marginBottom: 'var(--spacing-10)' }}>
          <span className="section-number">04</span>
          <h2 className="section-title">SHOP BY CATEGORY</h2>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat) => {
            const count = products.filter(p => p.category.toLowerCase() === cat.name.toLowerCase()).length;
            return (
              <div 
                key={cat.name} 
                className="category-card-wrap"
                onClick={() => navigate(`/shop?category=${encodeURIComponent(cat.name)}`)}
              >
                <div className="category-card-img-wrapper">
                  <img src={cat.img} alt={cat.name} className="category-card-img" />
                  <div className="category-card-overlay">
                    <span className="category-card-count mono">{count} ITEMS</span>
                    <h3 className="category-card-name">{cat.name}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Minimal CTA */}
      <section className="section container" style={{ textAlign: 'center', padding: 'var(--spacing-20) 0' }}>
         <h2 className="hero-headline" style={{ fontSize: 'var(--text-h1)', marginBottom: 'var(--spacing-8)' }}>
           NOT A TEMPLATE. <br/> A DIGITAL VISION.
         </h2>
          <Button variant="secondary" size="lg" onClick={() => navigate('/about')}>
            OUR ATELIER PHILOSOPHY
          </Button>
      </section>

    </div>
  );
};
