import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, ChevronLeft } from 'lucide-react';
import { formatPrice } from '../data';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './Checkout.css';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();
  const { currentUser, addOrder } = useAuth();
  const { addToast } = useToast();

  const [step, setStep] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState({ code: '', rate: 0 });
  const [promoStatus, setPromoStatus] = useState({ text: '', isError: false });

  // Prefill profile details if user is logged in
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: 'United States',
    zip: '',
    cardNum: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    if (currentUser) {
      // Split full name if possible
      const nameParts = currentUser.name ? currentUser.name.split(' ') : ['', ''];
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      setFormData(prev => ({
        ...prev,
        email: currentUser.email || '',
        firstName: firstName,
        lastName: lastName,
        address: currentUser.address || '',
        city: currentUser.city || '',
        country: currentUser.country || 'United States',
        zip: currentUser.zip || ''
      }));
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const applyPromoCode = () => {
    const code = promoCode.toUpperCase().trim();
    if (code === 'LUMIERE10') {
      setAppliedDiscount({ code, rate: 0.10 });
      setPromoStatus({ text: '10% DISCOUNT APPLIED', isError: false });
      addToast('Promo code LUMIERE10 applied');
    } else if (code === 'VISION20') {
      setAppliedDiscount({ code, rate: 0.20 });
      setPromoStatus({ text: '20% DISCOUNT APPLIED', isError: false });
      addToast('Promo code VISION20 applied');
    } else {
      setAppliedDiscount({ code: '', rate: 0 });
      setPromoStatus({ text: 'INVALID PROMO CODE', isError: true });
    }
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Step 2 complete: Construct Order
      const isFreeShipping = subtotal >= 1000;
      const shipping = isFreeShipping ? 0 : 50;
      const discountVal = subtotal * appliedDiscount.rate;
      const taxableAmount = subtotal - discountVal;
      const tax = taxableAmount * 0.08;
      const grandTotal = taxableAmount + shipping + tax;

      const newOrder = {
        orderId: `LMR${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toISOString().split('T')[0],
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
          size: item.size,
          color: item.color,
          image: item.image
        })),
        subtotal: subtotal,
        shipping: shipping,
        discount: discountVal,
        tax: tax,
        total: grandTotal,
        status: 'Transit',
        shippingDetails: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          country: formData.country,
          zip: formData.zip
        }
      };

      // Save order to AuthContext (updates user details in localStorage)
      if (currentUser) {
        addOrder(newOrder);
      }

      // Save order to temporary storage for confirmation screen
      localStorage.setItem('lumiere_latest_order', JSON.stringify(newOrder));

      // Clear Cart
      clearCart();
      
      addToast('Purchase completed. Thank you!');
      navigate('/confirmation');
    }
  };

  const isFreeShipping = subtotal >= 1000;
  const shipping = isFreeShipping ? 0 : 50;
  const discountAmount = subtotal * appliedDiscount.rate;
  const taxAmount = (subtotal - discountAmount) * 0.08;
  const total = subtotal - discountAmount + shipping + taxAmount;

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="checkout-page page-container animate-fade-in">
      <div className="container">
        
        <div className="checkout-layout">
          
          {/* Left Panel - Forms */}
          <div className="checkout-main">
            <button className="back-btn" onClick={() => step === 1 ? navigate('/cart') : setStep(1)}>
               <ChevronLeft size={16} /> {step === 1 ? 'Back to Bag' : 'Back to Shipping'}
            </button>

            <div className="checkout-steps">
               <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>Shipping</div>
               <div className="step-line"></div>
               <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>Payment</div>
            </div>

            <form onSubmit={handleNextStep}>
              {step === 1 ? (
                /* STEP 1: SHIPPING */
                <div className="form-section animate-fade-in">
                  <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-6)' }}>Shipping Details</h2>
                  <div className="form-grid">
                    <div className="form-group full">
                       <label htmlFor="email">Email Address</label>
                       <input type="email" id="email" required value={formData.email} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="firstName">First Name</label>
                       <input type="text" id="firstName" required value={formData.firstName} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="lastName">Last Name</label>
                       <input type="text" id="lastName" required value={formData.lastName} onChange={handleInputChange} />
                    </div>
                    <div className="form-group full">
                       <label htmlFor="address">Address</label>
                       <input type="text" id="address" required value={formData.address} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="city">City</label>
                       <input type="text" id="city" required value={formData.city} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="zip">ZIP / Postal Code</label>
                       <input type="text" id="zip" required value={formData.zip} onChange={handleInputChange} />
                    </div>
                  </div>
                  <Button variant="primary" type="submit" style={{ marginTop: 'var(--spacing-10)', width: '100%' }}>
                    Continue to Payment <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }}/>
                  </Button>
                </div>
              ) : (
                /* STEP 2: PAYMENT */
                <div className="form-section animate-fade-in">
                  <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-6)' }}>Payment Method</h2>
                  <div className="form-grid">
                    <div className="form-group full">
                       <label htmlFor="cardNum">Card Number</label>
                       <input type="text" id="cardNum" placeholder="0000 0000 0000 0000" required value={formData.cardNum} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="expiry">Expiry Date</label>
                       <input type="text" id="expiry" placeholder="MM/YY" required value={formData.expiry} onChange={handleInputChange} />
                    </div>
                    <div className="form-group">
                       <label htmlFor="cvv">CVV</label>
                       <input type="text" id="cvv" placeholder="000" required value={formData.cvv} onChange={handleInputChange} />
                    </div>
                  </div>
                  <Button variant="primary" type="submit" style={{ marginTop: 'var(--spacing-10)', width: '100%' }} icon={Lock}>
                    Complete Purchase {formatPrice(total)}
                  </Button>
                </div>
              )}
            </form>
          </div>

          {/* Right Panel - Mini Summary */}
          <div className="checkout-summary">
            <div className="summary-card">
               <h2 className="footer-heading" style={{ color: 'var(--on-background)', marginBottom: 'var(--spacing-6)' }}>Order Summary</h2>
               
               <div className="cart-mini-list">
                 {cart.map(item => (
                    <div key={item.cartId} className="mini-item">
                       <div className="mini-img-wrap">
                          <img src={item.image} alt={item.name} />
                          <span className="mini-qty">{item.qty}</span>
                       </div>
                       <div className="mini-details">
                          <h3>{item.name}</h3>
                          <p>{item.size} / <span style={{ textTransform: 'uppercase' }}>{item.color}</span></p>
                       </div>
                       <span className="mini-price">{formatPrice(item.price * item.qty)}</span>
                    </div>
                 ))}
               </div>

               {/* Promo Code Input Box */}
               <div className="promo-code-box">
                 <label className="mono text-xs uppercase text-secondary">Promo Code</label>
                 <div className="promo-input-group">
                   <input 
                     type="text" 
                     placeholder="ENTER CODE" 
                     value={promoCode}
                     onChange={(e) => setPromoCode(e.target.value)}
                   />
                   <button type="button" className="promo-btn" onClick={applyPromoCode}>
                     Apply
                   </button>
                 </div>
                 {promoStatus.text && (
                   <span className={`promo-status ${promoStatus.isError ? 'promo-error' : 'promo-success'}`}>
                     {promoStatus.text}
                   </span>
                 )}
               </div>

               <div className="summary-row">
                 <span>Subtotal</span>
                 <span>{formatPrice(subtotal)}</span>
               </div>
               
               {appliedDiscount.rate > 0 && (
                 <div className="summary-row" style={{ color: 'var(--primary)' }}>
                   <span>Discount ({appliedDiscount.code})</span>
                   <span>-{formatPrice(discountAmount)}</span>
                 </div>
               )}

               <div className="summary-row">
                 <span>Shipping</span>
                 <span>{isFreeShipping ? 'FREE' : formatPrice(shipping)}</span>
               </div>

               <div className="summary-row">
                 <span>Tax (8%)</span>
                 <span>{formatPrice(taxAmount)}</span>
               </div>

               <div className="summary-row total" style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: 'var(--spacing-4)', marginTop: 'var(--spacing-4)' }}>
                 <span>Total</span>
                 <span style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{formatPrice(total)}</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
