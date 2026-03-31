import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, ChevronLeft } from 'lucide-react';
import { formatPrice } from '../data';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cart, subtotal } = useCart();
  const [step, setStep] = useState(1);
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

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else navigate('/confirmation');
  };

  const isFreeShipping = subtotal >= 1000;
  const shipping = isFreeShipping ? 0 : 50;
  const total = subtotal + shipping + (subtotal * 0.08);

  if (cart.length === 0) {
    navigate('/cart');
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
                <div className="form-section">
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
                  <Button variant="primary" style={{ marginTop: 'var(--spacing-10)', width: '100%' }}>
                    Continue to Payment <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }}/>
                  </Button>
                </div>
              ) : (
                /* STEP 2: PAYMENT */
                <div className="form-section">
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
                  <Button variant="primary" style={{ marginTop: 'var(--spacing-10)', width: '100%' }} icon={Lock}>
                    Complete Purchase {formatPrice(total)}
                  </Button>
                </div>
              )}
            </form>
          </div>

          {/* Right Panel - Mini Summary */}
          <div className="checkout-summary">
            <div className="summary-card">
               <h2 className="footer-heading" style={{ color: 'var(--on-background)' }}>Order Summary</h2>
               
               <div className="cart-mini-list">
                 {cart.map(item => (
                    <div key={item.cartId} className="mini-item">
                       <div className="mini-img-wrap">
                          <img src={item.image} alt={item.name} />
                          <span className="mini-qty">{item.qty}</span>
                       </div>
                       <div className="mini-details">
                          <h3>{item.name}</h3>
                          <p>{item.size}</p>
                       </div>
                       <span className="mini-price">{formatPrice(item.price * item.qty)}</span>
                    </div>
                 ))}
               </div>

               <div className="summary-row">
                 <span>Subtotal</span>
                 <span>{formatPrice(subtotal)}</span>
               </div>
               <div className="summary-row">
                 <span>Shipping</span>
                 <span>{isFreeShipping ? 'FREE' : formatPrice(shipping)}</span>
               </div>
               <div className="summary-row total">
                 <span>Total</span>
                 <span style={{ fontSize: '1.5rem' }}>{formatPrice(total)}</span>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
