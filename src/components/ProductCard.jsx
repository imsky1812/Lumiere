import React, { useState } from 'react';
import { ShoppingBag, Heart } from 'lucide-react';
import { formatPrice } from '../data';
import { Button } from './Button';
import './ProductCard.css';

export const ProductCard = ({ product }) => {
  const { name, price, image, badges, colors } = product;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        {/* Badges Overlay */}
        {badges && badges.length > 0 && (
          <div className="product-badges">
            {badges.map((badge, idx) => (
              <span key={idx} className={`badge badge-${badge.toLowerCase()}`}>
                {badge}
              </span>
            ))}
          </div>
        )}

        <img src={image} alt={name} className={`product-image ${isHovered ? 'hover' : ''}`} loading="lazy" />

        {/* Hover Actions */}
        <div className={`product-actions ${isHovered ? 'visible' : ''}`}>
          <Button variant="primary" className="action-btn-grow flex-1" icon={ShoppingBag}>
            Add to Bag
          </Button>
          <Button variant="icon" className="btn-icon-only flex-none text-red-500">
            <Heart size={20} />
          </Button>
        </div>
      </div>

      <div className="product-info">
        <div className="product-details">
          <h3 className="product-name font-medium">{product.name}</h3>
          <p className="product-price mono font-bold">{formatPrice(product.price)}</p>
        </div>
        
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
