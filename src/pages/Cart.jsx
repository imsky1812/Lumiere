import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, Lock, ArrowRight } from 'lucide-react';
import { formatPrice } from '../data';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import './Cart.css';

export const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQty, subtotal } = useCart();
  const [coupon, setCoupon] = useState('');

  // Calculations
  const isFreeShipping = subtotal >= 1000;
  const shipping = isFreeShipping ? 0 : 50;
  const tax = subtotal * 0.08; // 8% Tax mock
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="cart-page page-container animate-fade-in">
        <div className="container" style={{ textAlign: 'center', padding: 'var(--spacing-20) 0' }}>
           <h1 className="text-h1 mb-4">Your Bag is Empty</h1>
           <p className="footer-tagline" style={{ margin: '0 auto var(--spacing-8)' }}>
             Discover our latest experimental garments and redefine your silhouette.
           </p>
           <Button variant="primary" onClick={() => navigate('/shop')}>Start Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-container animate-fade-in">
      <div className="container">
        
        <h1 className="shop-title" style={{ textAlign: 'left' }}>YOUR BAG ({cart.length})</h1>

        <div className="cart-layout">
          
          {/* Left Panel - Items List */}
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.cartId} className="cart-item-card animate-fade-up">
                 
                 {/* Product Image */}
                 <img src={item.image} alt={item.name} className="cart-item-img" />

                 {/* Product Info & Controls Grid */}
                 <div className="cart-item-content">
                   <div className="cart-item-header-row">
                     <h3>{item.name}</h3>
                     <span className="cart-item-price mono">{formatPrice(item.price)}</span>
                   </div>
                   
                   <p className="cart-item-meta">{item.color} / {item.size}</p>

                   <div className="cart-item-controls-row">
                     <div className="quantity-stepper">
                        <button className="btn-stepper flex items-center justify-center" onClick={() => updateQty(item.cartId, -1)} aria-label="Decrease quantity"><Minus size={12}/></button>
                        <span className="qty-value font-label">{item.qty}</span>
                        <button className="btn-stepper flex items-center justify-center" onClick={() => updateQty(item.cartId, 1)} aria-label="Increase quantity"><Plus size={12}/></button>
                     </div>
                     
                     <div className="cart-item-total mono">
                       <span>Total: {formatPrice(item.price * item.qty)}</span>
                     </div>
                   </div>
                 </div>

                 {/* Absolute Position Remove Button */}
                 <button 
                   className="cart-item-remove-btn flex items-center justify-center" 
                   onClick={() => removeFromCart(item.cartId)}
                   aria-label="Remove item"
                 >
                   <X size={16}/>
                 </button>
                 
              </div>
            ))}
          </div>

          {/* Right Panel - Summary */}
          <div className="cart-summary-panel">
            <div className="summary-card">
               <h2 className="footer-heading" style={{ fontSize: '1.25rem', color: 'var(--on-background)' }}>Order Summary</h2>
               
               <div className="summary-row">
                 <span>Subtotal</span>
                 <span>{formatPrice(subtotal)}</span>
               </div>
               
               <div className="summary-row">
                 <span>Shipping</span>
                 <span>{isFreeShipping ? 'FREE' : formatPrice(shipping)}</span>
               </div>
               
               <div className="summary-row">
                 <span>Tax</span>
                 <span>{formatPrice(tax)}</span>
               </div>

               <div className="summary-row total">
                 <span>Total</span>
                 <span>{formatPrice(total)}</span>
               </div>

               <div className="newsletter-input-group" style={{ margin: 'var(--spacing-6) 0' }}>
                 <input 
                   type="text" 
                   placeholder="PROMO CODE" 
                   className="newsletter-input"
                   value={coupon}
                   onChange={e => setCoupon(e.target.value)}
                 />
                 <button className="newsletter-btn">Apply</button>
               </div>

               <Button 
                 variant="primary" 
                 style={{ width: '100%', padding: 'var(--spacing-6)' }}
                 onClick={() => navigate('/checkout')}
               >
                 Tread to Checkout <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }}/>
               </Button>
               
               <div style={{ textAlign: 'center', marginTop: 'var(--spacing-6)' }}>
                 <NavLink to="/shop" className="footer-link" style={{ fontSize: '0.75rem' }}>
                   CONTINUE SHOPPING
                 </NavLink>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
