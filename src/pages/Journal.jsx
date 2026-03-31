import React from 'react';
import './Journal.css';

export const Journal = () => {
  const articles = [
    { id: 1, title: "The Resilience of Natural Obsidian", category: "MATERIALS", date: "MAR 24, 2026" },
    { id: 2, title: "Architecture of the Human Form", category: "PHILOSOPHY", date: "MAR 18, 2026" },
    { id: 3, title: "Digital Craftsmanship in the Neoverse", category: "TECH", date: "MAR 10, 2026" }
  ];

  return (
    <div className="journal-page page-container animate-fade-in">
      <div className="container">
        <h1 className="hero-headline mb-20">JOURNAL</h1>
        
        <div className="journal-list">
          {articles.map((art) => (
            <div key={art.id} className="journal-entry">
               <div className="entry-meta">
                  <span className="font-label text-primary">{art.category}</span>
                  <span className="font-label text-secondary">{art.date}</span>
               </div>
               <h2 className="entry-title hover-scale">{art.title}</h2>
               <div className="entry-divider" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
