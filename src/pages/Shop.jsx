import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutGrid, List, ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';
import './Shop.css';

export const Shop = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get('category') || 'All';
  });
  const [searchVal, setSearchVal] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get('search') || '';
  });
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortMethod, setSortMethod] = useState('Featured');
  
  // Advanced filters state
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [maxPrice, setMaxPrice] = useState(2000);

  const categories = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories', 'Shoes'];
  const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Rating: High to Low'];
  
  // All sizes and colors present in data.js
  const allSizes = ['S', 'M', 'L', 'XL', '8', '9', '10', '11', 'One Size'];
  const allColors = ['#0e0e13', '#48474d', '#19191f'];

  // Sync params when location changes (e.g. searching from Navbar)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const newCategory = params.get('category') || 'All';
    const newSearch = params.get('search') || '';
    setActiveCategory(newCategory);
    setSearchVal(newSearch);
    setCurrentPage(1);
  }, [location.search]);

  // Filter actions
  const toggleSizeFilter = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
    setCurrentPage(1);
  };

  const toggleColorFilter = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(2000);
    if (searchVal) {
      setSearchVal('');
      // Update URL to remove search query
      const params = new URLSearchParams(location.search);
      params.delete('search');
      navigate({ search: params.toString() });
    }
    setCurrentPage(1);
  };

  const removeSearchFilter = () => {
    setSearchVal('');
    const params = new URLSearchParams(location.search);
    params.delete('search');
    navigate({ search: params.toString() });
    setCurrentPage(1);
  };

  // Filter & Sort Logic
  let filteredProducts = products.filter(product => {
    // 1. Category Filter
    if (activeCategory !== 'All' && product.category !== activeCategory) {
      return false;
    }

    // 2. Search Value Filter
    if (searchVal) {
      const q = searchVal.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // 3. Sizes Filter
    if (selectedSizes.length > 0) {
      const hasSize = product.sizes.some(size => selectedSizes.includes(size));
      if (!hasSize) return false;
    }

    // 4. Colors Filter
    if (selectedColors.length > 0) {
      const hasColor = product.colors.some(color => selectedColors.includes(color));
      if (!hasColor) return false;
    }

    // 5. Price Filter
    if (product.price > maxPrice) {
      return false;
    }

    return true;
  });

  // Sorting
  if (sortMethod === 'Price: Low to High') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortMethod === 'Price: High to Low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortMethod === 'Rating: High to Low') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Dynamic Pagination parameters
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
    
    // Sync to URL
    const params = new URLSearchParams(location.search);
    if (cat === 'All') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    navigate({ search: params.toString() });
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const hasActiveFilters = selectedSizes.length > 0 || selectedColors.length > 0 || maxPrice < 2000 || searchVal;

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
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            {/* Advanced Filters Trigger */}
            <button 
              className={`filter-btn-toggle ${isFilterOpen ? 'active' : ''}`}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <SlidersHorizontal size={14} />
              <span>Filters</span>
            </button>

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
                <div className="sort-menu dropdown-card animate-fade-in" style={{ zIndex: 10 }}>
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

        {/* Expandable Filter Panel */}
        <div className={`filter-panel ${isFilterOpen ? 'open' : ''}`}>
          <div className="filter-grid-layout">
            
            {/* Sizes Column */}
            <div className="filter-column">
              <h4>Size</h4>
              <div className="size-filter-grid">
                {allSizes.map(size => (
                  <button 
                    key={size}
                    className={`btn-pill-filter ${selectedSizes.includes(size) ? 'active' : ''}`}
                    onClick={() => toggleSizeFilter(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors Column */}
            <div className="filter-column">
              <h4>Color</h4>
              <div className="color-filter-grid">
                {allColors.map(color => (
                  <button 
                    key={color}
                    className={`swatch-small ${selectedColors.includes(color) ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => toggleColorFilter(color)}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Price Column */}
            <div className="filter-column">
              <h4>Max Price</h4>
              <div className="price-slider-container">
                <input 
                  type="range" 
                  min="300" 
                  max="2000" 
                  step="50"
                  value={maxPrice} 
                  onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
                  className="price-slider"
                />
                <div className="flex justify-between mt-2 mono text-xs" style={{ color: 'var(--on-surface-variant)' }}>
                  <span>$300</span>
                  <span className="text-primary font-bold">${maxPrice}</span>
                </div>
              </div>
            </div>

            {/* Action Column */}
            <div className="filter-column" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              {hasActiveFilters && (
                <button className="clear-filters-btn" onClick={clearAllFilters}>
                  Clear All Filters
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Active Filter Badges */}
        {hasActiveFilters && (
          <div className="active-filters-summary">
            <span className="mono text-xs uppercase text-secondary mr-2" style={{ letterSpacing: '0.05em' }}>Active Filters:</span>
            
            {searchVal && (
              <span className="active-filter-badge">
                Search: "{searchVal}"
                <button onClick={removeSearchFilter}><X size={10} /></button>
              </span>
            )}

            {selectedSizes.map(size => (
              <span key={size} className="active-filter-badge">
                Size: {size}
                <button onClick={() => toggleSizeFilter(size)}><X size={10} /></button>
              </span>
            ))}

            {selectedColors.map(color => (
              <span key={color} className="active-filter-badge">
                Color: <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: color, marginRight: '2px' }} /> {color}
                <button onClick={() => toggleColorFilter(color)}><X size={10} /></button>
              </span>
            ))}

            {maxPrice < 2000 && (
              <span className="active-filter-badge">
                Price: Under ${maxPrice}
                <button onClick={() => { setMaxPrice(2000); setCurrentPage(1); }}><X size={10} /></button>
              </span>
            )}

            <button className="clear-filters-btn" style={{ fontSize: '0.65rem', marginLeft: 'auto' }} onClick={clearAllFilters}>
              Reset
            </button>
          </div>
        )}

        {/* Product Grid Layout */}
        <div className={`shop-grid ${viewMode === 'list' ? 'list-view' : 'grid-view'} mt-6`}>
           {paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
           ))}
        </div>

        {/* Empty State */}
        {paginatedProducts.length === 0 && (
          <div className="empty-state text-center" style={{ padding: 'var(--spacing-10) 0' }}>
            <h3 className="text-h3">No products found.</h3>
            <p className="text-secondary mt-2">Try adjusting your filters or search query.</p>
            {hasActiveFilters && (
              <button 
                className="clear-filters-btn mt-4" 
                style={{ display: 'inline-block', textAlign: 'center' }} 
                onClick={clearAllFilters}
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}

        {/* Dynamic Pagination */}
        {filteredProducts.length > 0 && (
          <div className="pagination mt-8">
            <button 
               className="page-nav hover-scale"
               onClick={() => handlePageChange(currentPage - 1)}
               disabled={currentPage === 1}
            >
              <ChevronLeft size={20} /> Prev
            </button>
            
            <div className="page-numbers mono">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`page-dot ${currentPage === page ? 'active' : ''}`}
                  onClick={() => handlePageChange(page)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {page}
                </button>
              ))}
            </div>

            <button 
               className="page-nav hover-scale"
               onClick={() => handlePageChange(currentPage + 1)}
               disabled={currentPage === totalPages}
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
