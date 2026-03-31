import React from 'react';
import './About.css';

export const About = () => {
  return (
    <div className="about-page page-container animate-fade-in">
      <div className="container" style={{ maxWidth: '800px' }}>
        <span className="font-label text-primary uppercase tracking-widest mb-4 block">01 — ESSENCE</span>
        <h1 className="hero-headline mb-12">THE ARCHITECTURE<br/>OF FORM.</h1>
        
        <div className="editorial-grid">
          <div className="editorial-text">
            <p className="text-body mb-8">
              LUMIÈRE was born from a singular obsession: the delicate equilibrium between structural integrity and fluid movement. Our atelier functions as a laboratory where traditional craftsmanship meets digital-age precision.
            </p>
            <p className="text-secondary mb-12">
              We do not follow seasons; we follow evolution. Each piece is a study in monochromatic depth, utilizing technical membranes and repurposed natural fibers to create garments that respond to the human silhouette.
            </p>
          </div>
          <div className="editorial-image-placeholder mb-20" style={{ background: 'var(--bg-container-low)', aspectRatio: '16/9' }} />
          
          <span className="font-label text-primary uppercase tracking-widest mb-4 block">02 — PHILOSOPHY</span>
          <h2 className="text-h2 mb-8">SUSTAINABLE NOIR</h2>
          <p className="text-body mb-20">
            Our commitment to the environment is reflected in our palette. By focusing on a "Permanent Noir" collection, we eliminate the waste of seasonal trends, creating a timeless wardrobe that anchors the wearer in absolute clarity.
          </p>
        </div>
      </div>
    </div>
  );
};
