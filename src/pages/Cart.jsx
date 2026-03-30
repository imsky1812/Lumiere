import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, Lock, ArrowRight } from 'lucide-react';
import { products, formatPrice } from '../data';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import './Cart.css';

export const Cart = () => {
  const navigate = useNavigate();

  // Mock initial cart items based on data
  const [cartItems, setCartItems] = useState([
    { ...products[0], cartId: 'c1', selectedSize: 'M', selectedColor: products[0].colors[0], qty: 1 },
    { ...products[4], cartId: 'c2', selectedSize: 'One Size', selectedColor: products[4].colors[0], qty: 2 }
  ]);

  const [coupon, setCoupon] = useState('');
  
  const handleRemove = (cartId) => {
    setCartItems(items => items.filter(item => item.cartId !== cartId));
  };

  const handleUpdateQty = (cartId, delta) => {
    setCartItems(items => items.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const isFreeShipping = subtotal >= 5000;
  const shipping = isFreeShipping ? 0 : 500;
  const tax = subtotal * 0.18; // 18% GST mock
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-container animate-fade-in">
        <div className="container cart-empty-state">
           <h1 className="text-h1 mb-4">Your Bag is Empty</h1>
           <p className="text-secondary mb-8">Discover our latest arrivals and redefine your style.</p>
           <Button variant="primary" onClick={() => navigate('/shop')}>Start Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-container animate-fade-in">
      <div className="container">
        
        <h1 className="text-h1 mb-8">Your Bag ({cartItems.length})</h1>

        <div className="cart-layout">
          
          {/* Left Panel - 65% Items List */}
          <div className="cart-items-list">
            <div className="cart-header text-sm text-secondary uppercase font-semibold mb-4 hidden-mobile">
               <span className="col-product">Product</span>
               <span className="col-qty">Quantity</span>
               <span className="col-total">Total</span>
            </div>

            {cartItems.map((item) => (
              <div key={item.cartId} className="cart-item-row">
                 
                 <div className="cart-product-info">
                   <img src={item.image} alt={item.name} className="cart-item-img" />
                   <div>
                     <h3 className="text-body font-medium">{item.name}</h3>
                     <p className="text-secondary text-sm mt-1">{item.selectedColor} / {item.selectedSize}</p>
                     <p className="mono text-secondary text-sm hidden-desktop mt-2">{formatPrice(item.price)}</p>
                     
                     <div className="hidden-desktop mt-3">
                       <div className="flex items-center gap-3">
                         <div className="quantity-stepper scale-90">
                            <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => handleUpdateQty(item.cartId, -1)}><Minus size={14}/></button>
                            <span className="mono font-semibold w-6 text-center">{item.qty}</span>
                            <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => handleUpdateQty(item.cartId, 1)}><Plus size={14}/></button>
                         </div>
                         <button className="text-secondary hover-danger p-2" onClick={() => handleRemove(item.cartId)}><X size={18}/></button>
                       </div>
                     </div>
                   </div>
                 </div>

                 <div className="cart-product-qty hidden-mobile">
                   <div className="quantity-stepper">
                      <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => handleUpdateQty(item.cartId, -1)}><Minus size={14}/></button>
                      <span className="mono font-semibold w-6 text-center">{item.qty}</span>
                      <button className="btn-stepper flex items-center justify-center hover-scale" onClick={() => handleUpdateQty(item.cartId, 1)}><Plus size={14}/></button>
                   </div>
                   <button className="text-secondary hover-danger ml-4" onClick={() => handleRemove(item.cartId)}><X size={20}/></button>
                 </div>

                 <div className="cart-product-total hidden-mobile">
                   <span className="mono font-bold">{formatPrice(item.price * item.qty)}</span>
                 </div>
                 
              </div>
            ))}
          </div>

          {/* Right Panel - 35% Summary */}
          <div className="cart-summary-panel">
            <div className="summary-card">
               <h2 className="text-h3 mb-6">Order Summary</h2>
               
               <div className="summary-row text-secondary mb-3">
                 <span>Subtotal</span>
                 <span className="mono">{formatPrice(subtotal)}</span>
               </div>
               
               <div className="summary-row text-secondary mb-3">
                 <span>Shipping</span>
                 <span className="mono">{isFreeShipping ? 'Free' : formatPrice(shipping)}</span>
               </div>
               
               <div className="summary-row text-secondary mb-6 pb-6 border-b border-subtle">
                 <span>Est. Taxes (18%)</span>
                 <span className="mono">{formatPrice(tax)}</span>
               </div>

               <div className="summary-row mb-8">
                 <span className="font-bold text-lg">Total</span>
                 <span className="mono font-bold text-xl">{formatPrice(total)}</span>
               </div>

               <div className="coupon-row mb-6">
                 <Input 
                   id="coupon" 
                   label="Promo Code" 
                   value={coupon} 
                   onChange={e => setCoupon(e.target.value)}
                 />
                 <Button variant="secondary" className="px-4 shrink-0">Apply</Button>
               </div>

               <Button 
                 variant="primary" 
                 className="w-full justify-center h-14 text-lg mt-2 font-bold cta-btn" 
                 icon={Lock}
                 onClick={() => navigate('/checkout')}
               >
                 Tread to Checkout <ArrowRight size={20} className="ml-2"/>
               </Button>
               
               <div className="text-center mt-6">
                 <NavLink to="/shop" className="text-secondary text-sm underline-hover inline-flex items-center gap-2">
                   Continue Shopping
                 </NavLink>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
