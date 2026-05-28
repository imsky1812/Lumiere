import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Share, Star, ShoppingBag, Heart, Check, Plus, Minus, Truck, RefreshCw } from 'lucide-react';
import { products, formatPrice } from '../data';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import './ProductDetail.css';

const DEFAULT_REVIEWS = {
  p1: [
    { name: 'Sarah K.', rating: 5, text: 'Incredible comfort. The silhouette is extremely unique. I wear it daily.', date: '2026-04-12' },
    { name: 'David L.', rating: 4, text: 'High quality materials, but slightly snug. Recommend sizing up half a size.', date: '2026-05-01' }
  ],
  p2: [
    { name: 'James M.', rating: 5, text: 'A masterpiece. Fits perfectly and looks very striking. Worth every penny.', date: '2026-03-22' },
    { name: 'Elena R.', rating: 5, text: 'Beautiful draping and high tech fabric. LUMIÈRE is defining the future.', date: '2026-04-18' }
  ],
  p3: [
    { name: 'Marcus T.', rating: 5, text: 'Stunning simplicity. Holds everything I need with zero clutter.', date: '2026-05-10' }
  ],
  p4: [
    { name: 'Naomi V.', rating: 4, text: 'Great design and high quality lens. Protects well and looks very cyberpunk.', date: '2026-04-29' }
  ],
  p5: [
    { name: 'Robert H.', rating: 5, text: 'Completely waterproof. Tested it in heavy downpours. The asymmetry is very cool.', date: '2026-05-15' }
  ]
};

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();
  const { addToast } = useToast();

  const product = products.find(p => p.id === id) || products[0];

  const [mainImageIdx, setMainImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  // Reviews State
  const [reviewsList, setReviewsList] = useState([]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');

  // Load reviews from localStorage or defaults
  useEffect(() => {
    const storageKey = `lumiere_reviews_${product.id}`;
    const savedReviews = localStorage.getItem(storageKey);
    if (savedReviews) {
      try {
        setReviewsList(JSON.parse(savedReviews));
      } catch (e) {
        console.error('Failed to parse reviews', e);
      }
    } else {
      const defaultList = DEFAULT_REVIEWS[product.id] || [];
      setReviewsList(defaultList);
      localStorage.setItem(storageKey, JSON.stringify(defaultList));
    }
  }, [product.id]);

  // Sync reviews to local storage
  const saveReviews = (newList) => {
    setReviewsList(newList);
    localStorage.setItem(`lumiere_reviews_${product.id}`, JSON.stringify(newList));
  };

  // Reset options and main image index when product ID changes
  useEffect(() => {
    setMainImageIdx(0);
    setSelectedSize(product.sizes ? product.sizes[0] : '');
    setSelectedColor(product.colors ? product.colors[0] : '');
    setQuantity(1);
  }, [product.id, product.sizes, product.colors]);

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, selectedSize, selectedColor, quantity);
      addToast(`${product.name} added to bag`);
      setIsAdding(false);
      setIsAddedSuccess(true);
      setTimeout(() => setIsAddedSuccess(false), 2000);
    }, 1200);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    if (inWishlist(product.id)) {
      addToast(`${product.name} removed from wishlist`);
    } else {
      addToast(`${product.name} added to wishlist`);
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;

    const newReview = {
      name: newReviewName.trim(),
      rating: newReviewRating,
      text: newReviewText.trim(),
      date: new Date().toISOString().split('T')[0]
    };

    const updatedReviews = [newReview, ...reviewsList];
    saveReviews(updatedReviews);

    // Clear form
    setNewReviewName('');
    setNewReviewRating(5);
    setNewReviewText('');
    addToast('Review submitted successfully');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('Product URL copied to clipboard');
  };

  // Calculate dynamic rating averages
  const totalReviewsCount = reviewsList.length;
  const ratingAverage = totalReviewsCount > 0
    ? (reviewsList.reduce((sum, rev) => sum + rev.rating, 0) / totalReviewsCount).toFixed(1)
    : product.rating;

  return (
    <div className="product-page page-container animate-fade-in">
      <div className="container product-grid">
        
        {/* Left 55% Panel - Gallery */}
        <div className="gallery-section">
            
           {/* Desktop Thumbnail Strip */}
           <div className="thumbnail-strip desktop-only">
             {images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`thumbnail-btn ${idx === mainImageIdx ? 'active' : ''}`}
                  onClick={() => setMainImageIdx(idx)}
                >
                  <img src={img} alt={`${product.name} angle ${idx}`} />
                </button>
             ))}
           </div>

           {/* Main Image Viewport */}
           <div className="main-image-viewport">
              {product.badges && product.badges.map((b,i) => (
                 <span key={i} className={`badge badge-${b.toLowerCase()} absolute z-10 top-4 left-4`}>{b}</span>
              ))}
              <img 
                src={images[mainImageIdx]} 
                alt={product.name} 
                className="main-detail-image" 
              />
           </div>

           {/* Mobile Thumbnail Strip */}
           <div className="thumbnail-strip md-hidden mt-4 scroll-x">
             {images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`thumbnail-btn ${idx === mainImageIdx ? 'active' : ''}`}
                  onClick={() => setMainImageIdx(idx)}
                >
                  <img src={img} alt="Thumb" loading="lazy" />
                </button>
             ))}
           </div>
        </div>

        {/* Right 45% Sticky Panel - Details */}
        <div className="details-section">
          <div className="details-sticky-wrap">
            
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
              <span className="text-secondary uppercase text-xs font-semibold tracking-wide">{product.category}</span>
              <button className="icon-action text-secondary" title="Share" onClick={handleShare}><Share size={18}/></button>
            </div>

            <h1 className="product-heading">{product.name}</h1>
            
            <div className="review-summary mt-2 mb-6">
               <div className="flex items-center text-warning">
                 {[1,2,3,4,5].map(star => (
                   <Star 
                     key={star} 
                     size={16} 
                     fill={star <= Math.floor(ratingAverage) ? "currentColor" : "none"} 
                     color={star <= Math.floor(ratingAverage) ? "#ffc107" : "currentColor"}
                   />
                 ))}
               </div>
               <span className="mono font-bold ml-2">{ratingAverage}</span>
               <a href="#reviews" className="text-secondary text-sm ml-2 underline-hover">({totalReviewsCount} reviews)</a>
            </div>

            <p className="product-price-large mono mb-6">{formatPrice(product.price)}</p>
            <p className="product-description text-secondary mb-8">{product.description}</p>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="selector-group mb-6">
                 <div className="flex justify-between items-end mb-3">
                   <h4 className="text-sm font-semibold uppercase tracking-wide">Size</h4>
                   <button className="text-xs text-secondary underline-hover">Size Guide</button>
                 </div>
                 <div className="size-pills">
                    {product.sizes.map(size => (
                      <button 
                         key={size}
                         className={`btn-pill ${selectedSize === size ? 'active' : ''}`}
                         onClick={() => setSelectedSize(size)}
                      >
                         {size}
                      </button>
                    ))}
                 </div>
              </div>
            )}

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="selector-group mb-8">
                 <h4 className="text-sm font-semibold uppercase tracking-wide mb-3">Color</h4>
                 <div className="color-circles">
                    {product.colors.map(color => (
                       <button
                         key={color}
                         className={`swatch-large ${selectedColor === color ? 'active' : ''}`}
                         style={{ backgroundColor: color }}
                         onClick={() => setSelectedColor(color)}
                         title={color}
                       />
                    ))}
                 </div>
              </div>
            )}

            {/* Purchasing */}
            <div className="purchase-controls">
               <div className="quantity-stepper">
                  <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => setQuantity(q => Math.max(1, q-1))}> <Minus size={14}/> </button>
                  <span className="mono font-semibold w-8 text-center">{quantity}</span>
                  <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => setQuantity(q => q+1)}> <Plus size={14}/> </button>
               </div>

               <Button 
                 variant="primary" 
                 className="flex-1 purchase-btn h-12" 
                 icon={ShoppingBag}
                 onClick={handleAddToCart}
                 isLoading={isAdding}
                 isSuccess={isAddedSuccess}
                 disabled={!product.inStock}
               >
                 {product.inStock ? 'Add to Bag' : 'Out of Stock'}
               </Button>
               
               <Button 
                 variant="secondary" 
                 className="btn-icon-only flex-none h-12 w-12 border-subtle"
                 onClick={handleToggleWishlist}
                 style={{ color: inWishlist(product.id) ? 'var(--primary)' : 'inherit' }}
               >
                 <Heart size={20} fill={inWishlist(product.id) ? "currentColor" : "none"} />
               </Button>
            </div>

            {/* Features list */}
            <div className="product-features mt-10 border-t border-subtle pt-6">
               <div className="feature-row text-sm mb-3 text-secondary">
                  <Truck size={18} /> <span>Free standard shipping globally</span>
               </div>
               <div className="feature-row text-sm mb-3 text-secondary">
                  <RefreshCw size={18} /> <span>30-day hassle-free returns</span>
               </div>
               <div className="feature-row text-sm text-secondary">
                  <Check size={18} className="text-success" /> <span>Authenticity Guaranteed</span>
               </div>
            </div>

          </div>
        </div>

        {/* Dynamic Reviews Section */}
        <div id="reviews" className="reviews-section">
          <h2 className="section-title mb-8" style={{ fontSize: '1.75rem' }}>Client Feedback</h2>
          
          <div className="reviews-layout">
            {/* Summary & Form Column */}
            <div>
              <div className="rating-summary-box mb-6">
                <span className="rating-summary-value">{ratingAverage}</span>
                <div className="flex items-center text-warning mt-2 mb-2">
                  {[1,2,3,4,5].map(star => (
                    <Star 
                      key={star} 
                      size={18} 
                      fill={star <= Math.floor(ratingAverage) ? "currentColor" : "none"} 
                      color={star <= Math.floor(ratingAverage) ? "#ffc107" : "currentColor"}
                    />
                  ))}
                </div>
                <p className="text-secondary mono text-xs uppercase tracking-widest mt-1">Based on {totalReviewsCount} reviews</p>
              </div>

              {/* Write Review Form */}
              <form onSubmit={handleReviewSubmit} className="write-review-form">
                <h4>Share Your Critique</h4>
                
                <div className="form-group-review">
                  <label>Reviewer Name</label>
                  <input 
                    type="text" 
                    className="review-input-name"
                    placeholder="Enter your name"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-review">
                  <label>Rating</label>
                  <div className="rating-select-buttons">
                    {[1,2,3,4,5].map(star => (
                      <button
                        key={star}
                        type="button"
                        className={`star-btn-select ${star <= newReviewRating ? 'active' : ''}`}
                        onClick={() => setNewReviewRating(star)}
                      >
                        <Star size={20} fill={star <= newReviewRating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group-review">
                  <label>Comments</label>
                  <textarea 
                    className="review-textarea"
                    placeholder="Describe the silhouette, materials, and fit..."
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" variant="primary" style={{ width: '100%' }}>
                  Submit Review
                </Button>
              </form>
            </div>

            {/* Reviews List Column */}
            <div className="reviews-list-container">
              {reviewsList.length > 0 ? (
                reviewsList.map((review, idx) => (
                  <div key={idx} className="review-item-card animate-fade-up">
                    <div className="review-item-header">
                      <span className="reviewer-name">{review.name}</span>
                      <span className="review-date mono">{review.date}</span>
                    </div>
                    <div className="flex items-center text-warning mb-3">
                      {[1,2,3,4,5].map(star => (
                        <Star 
                          key={star} 
                          size={12} 
                          fill={star <= review.rating ? "currentColor" : "none"} 
                          color={star <= review.rating ? "#ffc107" : "currentColor"}
                        />
                      ))}
                    </div>
                    <p className="review-text">{review.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-secondary mono text-center" style={{ marginTop: 'var(--spacing-10)' }}>
                  This product has not received any critique yet.
                </p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
