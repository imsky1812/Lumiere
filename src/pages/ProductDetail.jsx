import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Share, Star, ShoppingBag, Heart, Check, Plus, Minus, Truck, RefreshCw } from 'lucide-react';
import { products, formatPrice } from '../data';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import './ProductDetail.css';

export const ProductDetail = () => {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  // In a real app we'd fetch via id, mocking randomly here
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const navigate = useNavigate();

  const [mainImageIdx, setMainImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  // Mocking 4 images
  const images = [
    product.image,
    `https://picsum.photos/seed/${product.id}b/600/800`,
    `https://picsum.photos/seed/${product.id}c/600/800`,
    `https://picsum.photos/seed/${product.id}d/600/800`
  ];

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
              <button className="icon-action text-secondary" title="Share"><Share size={18}/></button>
            </div>

            <h1 className="product-heading">{product.name}</h1>
            
            <div className="review-summary mt-2 mb-6">
               <div className="flex items-center text-warning">
                 {[1,2,3,4,5].map(star => <Star key={star} size={16} fill={star <= Math.floor(product.rating) ? "currentColor" : "none"} />)}
               </div>
               <span className="mono font-bold ml-2">{product.rating}</span>
               <a href="#reviews" className="text-secondary text-sm ml-2 underline-hover">({product.reviews} reviews)</a>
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
               
               <Button variant="secondary" className="btn-icon-only flex-none h-12 w-12 border-subtle">
                 <Heart size={20} />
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

      </div>
    </div>
  );
};
