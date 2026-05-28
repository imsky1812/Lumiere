import React from 'react';
import './About.css';

export const About = () => {
  return (
    <div className="about-page page-container animate-fade-in">
      <div className="container">
        
        {/* Main Section Grid */}
        <div className="about-grid">
          
          {/* Left Column: Manifesto Scroll */}
          <div className="manifesto-section">
            <h1 className="hero-headline mb-16" style={{ lineHeight: '0.95', marginBottom: 'var(--spacing-10)' }}>
              THE ART OF<br/>
              <span style={{ color: 'var(--primary)' }}>SILHOUETTE.</span>
            </h1>
            
            <div className="manifesto-step">
              <span className="manifesto-label">01 / CONCEPT</span>
              <h2 className="manifesto-title">KINETIC GEOMETRY</h2>
              <p className="manifesto-text accent">
                LUMIÈRE exists at the threshold of structural form and absolute movement. We build garments not merely to cover, but to dialogue with gravity, air, and anatomical tension.
              </p>
              <p className="manifesto-text">
                Every silhouette is engineered as an architectural framework. Our design lab integrates mathematical drafting with pure fluid drapery, resulting in dynamic outerwear and modular garments that shift visual planes as the wearer moves.
              </p>
            </div>

            <div className="manifesto-step">
              <span className="manifesto-label">02 / COLOR THEORY</span>
              <h2 className="manifesto-title">THE NOIR SPECTRUM</h2>
              <p className="manifesto-text accent">
                By focusing on a spectrum of absolute obsidian, charcoal, and dark stone, we strip away visual noise. The design language is localized entirely within texture, weight, and silhouette.
              </p>
              <p className="manifesto-text">
                We believe in permanent evolution rather than brief seasonal trends. This chromatic restraint enforces extreme tailoring precision—where every seam line, hidden pocket enclosure, and bonding strip is executed with clear intent.
              </p>
            </div>

            <div className="manifesto-step">
              <span className="manifesto-label">03 / PERFORMANCE</span>
              <h2 className="manifesto-title">ATELIER ARCHITECTURE</h2>
              <p className="manifesto-text accent">
                A combination of high-density performance shells, technical knitwear, and organic wool blends sourced from traditional mills.
              </p>
              <p className="manifesto-text">
                From digital simulations of textile tensions under motion to rigorous physical prototyping, our production protocol guarantees durability. We seal joints with custom technical tape, reinforce load points with nylon webbing, and integrate asymmetric closures to adapt to the active urban frame.
              </p>
            </div>
            
          </div>
          
          {/* Right Column: Sticky Editorial Photo */}
          <div className="sticky-image-container">
            <img 
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop" 
              alt="Editorial fashion look" 
              className="sticky-image"
            />
          </div>
          
        </div>
        
      </div>
    </div>
  );
};
