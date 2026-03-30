import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutGrid, List, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';
import './Shop.css';

export const Shop = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedCategoryParam = queryParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(selectedCategoryParam);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortMethod, setSortMethod] = useState('Featured');
  
  const categories = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories', 'Shoes'];
  const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'];

  // Filtering
  let displayedProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  // Sorting
  if (sortMethod === 'Price: Low to High') displayedProducts.sort((a,b) => a.price - b.price);
  if (sortMethod === 'Price: High to Low') displayedProducts.sort((a,b) => b.price - a.price);

  return (
    <div className="shop-page page-container animate-fade-in">
      <div className="container">
        
        <h1 className="shop-title">The Collection</h1>

        {/* Sticky Filter Bar */}
        <div className="filter-bar">
          <div className="filter-categories hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`btn-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => { setActiveCategory(cat); setCurrentPage(1); }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            
            {/* Custom Sort Dropdown */}
            <div className="relative sort-dropdown-container">
              <button 
                className="sort-btn"
                onClick={() => setIsSortOpen(!isSortOpen)}
              >
                Sort: <span className="text-secondary">{sortMethod}</span>
                <ChevronDown size={16} className={`sort-icon ${isSortOpen ? 'open' : ''}`} />
              </button>
              
              {isSortOpen && (
                <div className="sort-menu dropdown-card animate-fade-in">
                  {sortOptions.map(opt => (
                    <button 
                      key={opt} 
                      className="sort-option hover-scale"
                      onClick={() => { setSortMethod(opt); setIsSortOpen(false); }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="view-toggles desktop-only">
               <button 
                 className={`view-btn ${viewMode==='grid' ? 'active':''}`}
                 onClick={() => setViewMode('grid')}
               >
                 <LayoutGrid size={20}/>
               </button>
               <button 
                 className={`view-btn ${viewMode==='list' ? 'active':''}`}
                 onClick={() => setViewMode('list')}
               >
                 <List size={20}/>
               </button>
            </div>
          </div>
        </div>

        {/* Product Grid Layout */}
        <div className={`shop-grid ${viewMode === 'list' ? 'list-view' : 'grid-view'} mt-6`}>
           {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
           ))}
        </div>

        {/* Empty State */}
        {displayedProducts.length === 0 && (
          <div className="empty-state">
            <h3 className="text-h3">No products found.</h3>
            <p className="text-secondary mt-2">Try selecting a different category.</p>
          </div>
        )}

        {/* Pagination */}
        {displayedProducts.length > 0 && (
          <div className="pagination mt-8">
            <button 
               className="page-nav hover-scale"
               onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
               disabled={currentPage === 1}
            >
              <ChevronLeft size={20} /> Prev
            </button>
            
            <div className="page-numbers mono">
              <span className={`page-dot ${currentPage === 1 ? 'active' : ''}`}>1</span>
              {displayedProducts.length > 9 && <span className={`page-dot ${currentPage === 2 ? 'active' : ''}`}>2</span>}
            </div>

            <button 
               className="page-nav hover-scale"
               onClick={() => setCurrentPage(p => p + 1)}
               disabled={displayedProducts.length <= 9} // mockup lock
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
