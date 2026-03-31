import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Home.css';

export const Home = () => {
  const navigate = useNavigate();

  const essentials = [
    { id: 1, name: 'Obsidian Runner', price: '$450.00', img: 'https://picsum.photos/seed/shoes1/800/1000' },
    { id: 2, name: 'Structural Blazer', price: '$890.00', img: 'https://picsum.photos/seed/jacket1/800/1000' },
    { id: 3, name: 'Monolith Tote', price: '$1,200.00', img: 'https://picsum.photos/seed/bag1/800/1000' },
    { id: 4, name: 'Eclipse Visor', price: '$320.00', img: 'https://picsum.photos/seed/acc1/800/1000' },
  ];

  return (
    <div className="home-page">
      
      {/* 1. Hero Section */}
      <section className="hero-section container">
        <div className="hero-content">
          <h1 className="hero-headline animate-fade-up">
            <span style={{ display: 'block' }}>REDEFINE THE</span>
            <span style={{ display: 'block', color: 'var(--primary)' }}>SILHOUETTE</span>
          </h1>
          <p className="hero-subheadline animate-fade-up" style={{ animationDelay: '100ms' }}>
            Experimental garments engineered with technical precision. 
            Designed for the modern atelier.
          </p>
          <div className="hero-actions animate-fade-up" style={{ animationDelay: '200ms' }}>
            <button 
              className="premium-btn btn-primary" 
              onClick={() => navigate('/shop')}
            >
              SHOP COLLECTION
            </button>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in" style={{ animationDelay: '400ms' }}>
          <img 
            src="https://picsum.photos/seed/lumiere-hero/1200/1600" 
            alt="Editorial fashion" 
            className="hero-image"
          />
        </div>
      </section>

      {/* 2. Atelier Noir - Concept 01 */}
      <section className="section container">
        <div className="atelier-section animate-fade-up">
          <div className="atelier-image-wrapper">
            <img 
              src="https://picsum.photos/seed/noir/800/1000" 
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
            <NavLink to="/collections" className="footer-link" style={{ borderBottom: '1px solid var(--secondary)', display: 'inline-block' }}>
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
              src="https://picsum.photos/seed/ethereal/800/1000" 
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
            <NavLink to="/collections" className="footer-link" style={{ borderBottom: '1px solid var(--secondary)', display: 'inline-block' }}>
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
          <NavLink to="/shop" className="footer-link" style={{ marginBottom: 'var(--spacing-2)' }}>
            VIEW ALL PRODUCTS
          </NavLink>
        </div>

        <div className="essentials-carousel">
          {essentials.map((item) => (
            <div key={item.id} className="essential-card">
              <div className="essential-img-wrapper">
                <img src={item.img} alt={item.name} className="essential-img" />
              </div>
              <div className="essential-info">
                <h3 className="product-name">{item.name}</h3>
                <span className="product-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Minimal CTA */}
      <section className="section container" style={{ textAlign: 'center', padding: 'var(--spacing-20) 0' }}>
         <h2 className="hero-headline" style={{ fontSize: 'var(--text-h1)', marginBottom: 'var(--spacing-8)' }}>
           NOT A TEMPLATE. <br/> A DIGITAL VISION.
         </h2>
         <button className="premium-btn btn-secondary" onClick={() => navigate('/about')}>
           OUR ATELIER PHILOSOPHY
         </button>
      </section>

    </div>
  );
};
