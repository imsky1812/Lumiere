import React, { useState } from 'react';
import { ShoppingBag, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data';
import { Button } from './Button';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import './ProductCard.css';

export const ProductCard = ({ product }) => {
  const { id, name, price, image, images, badges, colors, sizes } = product;
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();
  const { addToast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = sizes ? sizes[0] : 'One Size';
    const defaultColor = colors ? colors[0] : 'None';
    addToCart(product, defaultSize, defaultColor, 1);
    addToast(`${name} added to bag`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(id);
    if (inWishlist(id)) {
      addToast(`${name} removed from wishlist`);
    } else {
      addToast(`${name} added to wishlist`);
    }
  };
  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <Link to={`/product/${id}`} className="product-image-link">
          {/* Badges Overlay */}
          {badges && badges.length > 0 && (
            <div className="product-badges">
              {badges.map((badge, idx) => (
                <span key={idx} className={`badge badge-${badge?.toLowerCase() || 'default'}`}>
                  {badge}
                </span>
              ))}
            </div>
          )}

          <img src={image} alt={name} className="product-image product-image-primary" loading="lazy" />
          {images && images.length >= 2 && (
            <img src={images[1]} alt={`${name} Alternate view`} className="product-image product-image-hover" loading="lazy" />
          )}
        </Link>

        {/* Hover Actions */}
        <div className={`product-actions ${isHovered ? 'visible' : ''}`}>
          <Button 
            variant="primary" 
            className="action-btn-grow flex-1" 
            icon={ShoppingBag}
            onClick={handleQuickAdd}
          >
            Add to Bag
          </Button>
          <Button 
            variant="icon" 
            className="btn-icon-only flex-none text-red-500"
            onClick={handleToggleWishlist}
            style={{ color: inWishlist(id) ? 'var(--primary)' : 'inherit' }}
          >
            <Heart size={20} fill={inWishlist(id) ? "currentColor" : "none"} />
          </Button>
        </div>
      </div>

      <div className="product-info">
        <Link to={`/product/${id}`} className="product-details-link">
          <div className="product-details">
            <h3 className="product-name font-medium">{name}</h3>
            <p className="product-price mono font-bold">{formatPrice(price)}</p>
          </div>
        </Link>
        
        {/* Swatches */}
        {colors && colors.length > 0 && (
          <div className="product-swatches">
            {colors.map((color, idx) => (
              <div 
                key={idx} 
                className="swatch-circle"
                style={{ backgroundColor: color }}
                title={`Color option ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
