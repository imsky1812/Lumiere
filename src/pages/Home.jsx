import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data';
import './Home.css';

export const Home = () => {
  const navigate = useNavigate();

  // Scroll to content on hero arrow click
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="home-page animate-fade-in">
      
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-bg-noise"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-headline animate-fade-up">
              <span className="block italic">Redefine</span>
              <span className="block">Your Style</span>
            </h1>
            <p className="hero-subheadline text-secondary mt-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
              Discover curated collections of modern luxury apparel and accessories engineered for the urban environment.
            </p>
            <div className="hero-actions mt-6 animate-fade-up" style={{ animationDelay: '400ms' }}>
              <Button onClick={() => navigate('/shop')} variant="primary" icon={ArrowRight}>
                Shop New Arrivals
              </Button>
              <Button onClick={() => navigate('/collections')} variant="secondary">
                View Collections
              </Button>
            </div>
          </div>
          
          <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '600ms' }}>
             <img src="https://picsum.photos/seed/hero/800/1000" alt="Fashion model" className="hero-image parallax-float" />
          </div>
        </div>
        
        <button onClick={scrollToContent} className="scroll-indicator bounce-animation" aria-label="Scroll down">
          <ArrowDown size={32} />
        </button>
      </section>

      {/* 2. Marquee Strip */}
      <section className="marquee-strip">
        <div className="marquee-content">
          <span>SUSTAINABLE MATERIALS</span><span className="dot">·</span>
          <span>FREE GLOBAL SHIPPING</span><span className="dot">·</span>
          <span>LIFETIME WARRANTY</span><span className="dot">·</span>
          <span>MODERN LUXURY</span><span className="dot">·</span>
          <span>SUSTAINABLE MATERIALS</span><span className="dot">·</span>
          <span>FREE GLOBAL SHIPPING</span><span className="dot">·</span>
          <span>LIFETIME WARRANTY</span><span className="dot">·</span>
          <span>MODERN LUXURY</span>
        </div>
      </section>

      {/* 3. Featured Collections */}
      <section className="section pb-0">
        <div className="container">
          <h2 className="section-title">Collections</h2>
          <div className="collections-grid">
            
            <div className="collection-card coll-large">
              <img src="https://picsum.photos/seed/coll1/800/800" alt="Outerwear" className="collection-img" />
              <div className="collection-info">
                <div>
                  <h3 className="collection-title">Technical Shield</h3>
                  <p className="collection-count mono">12 Items</p>
                </div>
                <NavLink to="/shop?category=Outerwear" className="collection-link">Explore <ArrowRight size={18}/></NavLink>
              </div>
            </div>

            <div className="collection-card coll-small">
              <img src="https://picsum.photos/seed/coll2/600/800" alt="Accessories" className="collection-img" />
              <div className="collection-info">
                <div>
                  <h3 className="collection-title">Core Accessories</h3>
                  <p className="collection-count mono">8 Items</p>
                </div>
                <NavLink to="/shop?category=Accessories" className="collection-link">Explore <ArrowRight size={18}/></NavLink>
              </div>
            </div>

            <div className="collection-card coll-wide">
              <img src="https://picsum.photos/seed/coll3/1200/600" alt="Footwear" className="collection-img" />
              <div className="collection-info">
                <div>
                  <h3 className="collection-title">Footwear Series 02</h3>
                  <p className="collection-count mono">4 Items</p>
                </div>
                <NavLink to="/shop?category=Shoes" className="collection-link">Explore <ArrowRight size={18}/></NavLink>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Product Highlights Row */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Drops</h2>
            <Button variant="text" onClick={() => navigate('/shop')}>View All</Button>
          </div>
          
          <div className="highlights-scroll">
            {products.slice(0, 4).map(product => (
              <div key={product.id} className="highlight-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Split Feature Banners */}
      <section className="split-banner">
         <div className="banner-image">
            <img src="https://picsum.photos/seed/split1/1000/1000" alt="Lifestyle shot" />
         </div>
         <div className="banner-content">
            <h2>Form Follows Function</h2>
            <p className="text-secondary mt-4 mb-6">Every seam, zipper, and fabric choice is engineered to perform seamlessly in urban environments without compromising on aesthetics.</p>
            <Button variant="secondary" onClick={() => navigate('/about')}>Our Philosophy</Button>
         </div>
      </section>

      {/* 6. Testimonials */}
      <section className="section">
         <div className="container">
           <h2 className="section-title text-center">Field Tested</h2>
           <div className="testimonials-grid mt-6">
              {[
                { name: "Alex K.", city: "New York", text: "The Obsidian jacket completely replaced three winter coats for me. Ridiculously versatile.", rating: 5 },
                { name: "Jordan M.", city: "London", text: "Finally, techwear that doesn't look like I'm going hiking. The silhouette is perfect.", rating: 5 },
                { name: "Sam T.", city: "Tokyo", text: "Incredible attention to detail on the cargo trousers. The magnetic closures are a game changer.", rating: 4 }
              ].map((t, idx) => (
                <div key={idx} className="testimonial-card">
                   <div className="stars text-warning mb-4">{'★'.repeat(t.rating)}</div>
                   <p className="testimonial-text">"{t.text}"</p>
                   <p className="testimonial-author mt-4 font-bold mono">{t.name} — {t.city}</p>
                </div>
              ))}
           </div>
         </div>
      </section>

      {/* 7. Newsletter */}
      <section className="section pb-8">
        <div className="container">
          <div className="newsletter-card">
            <h2>Join the Inner Circle</h2>
            <p className="text-secondary mt-2 mb-6 max-w-md mx-auto">Subscribe for early access to limited drops, exclusive editorial content, and special pricing.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
               <input type="email" placeholder="Your email address" className="newsletter-input mono" required />
               <Button variant="primary" type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};
