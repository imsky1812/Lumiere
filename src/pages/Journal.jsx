import React from 'react';
import './Journal.css';

export const Journal = () => {
  const articles = [
    { 
      id: 1, 
      title: "The Resilience of Natural Obsidian", 
      category: "MATERIALS", 
      date: "MAR 24, 2026",
      desc: "An inquiry into volcanic glass—its molecular density, light-refracting properties, and translation into high-performance technical membranes engineered for the digital vanguard.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
    },
    { 
      id: 2, 
      title: "Architecture of the Human Form", 
      category: "PHILOSOPHY", 
      date: "MAR 18, 2026",
      desc: "Deconstructing kinetic movement. How structural garments contour and respond in relation to anatomical skeletal joints and human posture dynamics.",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop"
    },
    { 
      id: 3, 
      title: "Digital Craftsmanship in the Neoverse", 
      category: "TECH", 
      date: "MAR 10, 2026",
      desc: "Exploring the boundary where procedural fabric simulation and virtual tailoring algorithms merge with physical high-fashion production protocols.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const featured = articles[0];
  const secondary = articles.slice(1);

  return (
    <div className="journal-page page-container animate-fade-in">
      <div className="container">
        
        {/* Journal Header */}
        <header className="journal-header">
          <h1 className="hero-headline" style={{ marginBottom: 'var(--spacing-2)' }}>LUMIÈRE JOURNAL</h1>
          <span className="journal-subtitle">DISCOURSES ON MATERIAL, FORM & SPACE</span>
        </header>

        {/* 1. Featured Article */}
        <section className="featured-entry">
          <div className="featured-img-wrapper">
            <img src={featured.image} alt={featured.title} className="featured-img" />
          </div>
          <div className="entry-content">
            <div className="meta-row">
              <span className="meta-category">{featured.category}</span>
              <span className="meta-date">{featured.date}</span>
            </div>
            <h2 className="featured-title">{featured.title}</h2>
            <p className="entry-desc">{featured.desc}</p>
            <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>Read Inquiry</span>
          </div>
        </section>

        {/* 2. Secondary Grid */}
        <section className="journal-grid">
          {secondary.map((art) => (
            <article key={art.id} className="grid-entry">
              <div className="grid-img-wrapper">
                <img src={art.image} alt={art.title} className="grid-img" />
              </div>
              <div className="entry-content">
                <div className="meta-row">
                  <span className="meta-category">{art.category}</span>
                  <span className="meta-date">{art.date}</span>
                </div>
                <h3 className="grid-title">{art.title}</h3>
                <p className="entry-desc">{art.desc}</p>
                <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>Read Inquiry</span>
              </div>
            </article>
          ))}
        </section>

      </div>
    </div>
  );
};
