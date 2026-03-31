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
              <div key={item.cartId} className="cart-item-row">
                 
                 <div className="cart-product-info">
                   <img src={item.image} alt={item.name} className="cart-item-img" />
                   <div className="cart-item-details">
                     <h3>{item.name}</h3>
                     <p>{item.color} / {item.size}</p>
                     <p style={{ marginTop: 'var(--spacing-2)', color: 'var(--primary)' }}>{formatPrice(item.price)}</p>
                   </div>
                 </div>

                 <div className="cart-product-qty">
                   <div className="quantity-stepper">
                      <button className="btn-stepper" onClick={() => updateQty(item.cartId, -1)}><Minus size={14}/></button>
                      <span className="font-label" style={{ width: '24px', textAlign: 'center' }}>{item.qty}</span>
                      <button className="btn-stepper" onClick={() => updateQty(item.cartId, 1)}><Plus size={14}/></button>
                   </div>
                   <button 
                     className="text-secondary" 
                     style={{ borderBottom: '1px solid currentColor', fontSize: '0.75rem', marginLeft: 'var(--spacing-4)' }}
                     onClick={() => removeFromCart(item.cartId)}
                   >
                     REMOVE
                   </button>
                 </div>

                 <div className="cart-product-total">
                   <span>{formatPrice(item.price * item.qty)}</span>
                 </div>
                 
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
