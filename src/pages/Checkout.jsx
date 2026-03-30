import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, Smartphone, Wallet, Building2, ChevronRight, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { formatPrice } from '../data';
import './Checkout.css';

export const Checkout = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(2); // Start on payment step per prompt
  
  // Form States
  const [shippingInfo, setShippingInfo] = useState({
    name: 'Jane Doe', email: 'jane@example.com', phone: '+91 9876543210',
    address1: '123 Tech Park', address2: 'Apt 4B', city: 'Bengaluru',
    state: 'Karnataka', pin: '560001'
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '', name: '', expiry: '', cvv: ''
  });

  const [isPaying, setIsPaying] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);

  // Mock total
  const total = 12499;

  // Formatting helpers
  const handleCardNumberChange = (e) => {
    // Basic formatting for preview
    let val = e.target.value.replace(/\D/g, '');
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardDetails({...cardDetails, number: formatted.substring(0, 19)});
  };
  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 2) val = val.substring(0,2) + '/' + val.substring(2);
    setCardDetails({...cardDetails, expiry: val.substring(0, 5)});
  };

  const handlePay = (e) => {
    e.preventDefault();
    setIsPaying(true);
    // Simulate API call
    setTimeout(() => {
      setIsPaying(false);
      setPaySuccess(true);
      // Move to confirm page
      setTimeout(() => navigate('/confirmation'), 1000);
    }, 2000);
  };

  const StepIndicator = () => (
    <div className="step-indicator mb-10">
       <div className={`step ${step >= 1 ? 'completed text-success' : ''} ${step === 1 ? 'active text-primary' : ''}`}>
          <div className="step-icon">{step > 1 ? <Check size={16}/> : '1'}</div>
          <span>Shipping</span>
       </div>
       <div className="step-line" />
       <div className={`step ${step >= 2 ? 'completed text-success' : ''} ${step === 2 ? 'active text-primary' : ''}`}>
          <div className="step-icon">{step > 2 ? <Check size={16}/> : '2'}</div>
          <span>Payment</span>
       </div>
       <div className="step-line" />
       <div className={`step ${step >= 3 ? 'completed text-success' : ''} ${step === 3 ? 'active text-primary' : ''}`}>
          <div className="step-icon">3</div>
          <span>Review</span>
       </div>
    </div>
  );

  return (
    <div className="checkout-page mt-20 mb-20 animate-fade-in">
      <div className="container max-w-4xl mx-auto">
        
        <StepIndicator />

        <div className="checkout-grid">
           
           {/* Left Form Area */}
           <div className="checkout-form-area">
             
             {step === 1 && (
               <div className="step-container animate-fade-in">
                 <h2 className="text-h2 mb-6">Shipping Address</h2>
                 
                 <div className="form-grid">
                   <Input label="Full Name" value={shippingInfo.name} onChange={e => setShippingInfo({...shippingInfo, name: e.target.value})} className="col-span-full" />
                   <Input label="Email" type="email" value={shippingInfo.email} onChange={e => setShippingInfo({...shippingInfo, email: e.target.value})} />
                   <Input label="Phone" type="tel" value={shippingInfo.phone} onChange={e => setShippingInfo({...shippingInfo, phone: e.target.value})} />
                   <Input label="Address Line 1" value={shippingInfo.address1} onChange={e => setShippingInfo({...shippingInfo, address1: e.target.value})} className="col-span-full" />
                   <Input label="Address Line 2 (Optional)" value={shippingInfo.address2} onChange={e => setShippingInfo({...shippingInfo, address2: e.target.value})} className="col-span-full" />
                   <Input label="City" value={shippingInfo.city} onChange={e => setShippingInfo({...shippingInfo, city: e.target.value})} />
                   <Input label="State" value={shippingInfo.state} onChange={e => setShippingInfo({...shippingInfo, state: e.target.value})} />
                   <Input label="PIN Code" value={shippingInfo.pin} onChange={e => setShippingInfo({...shippingInfo, pin: e.target.value})} />
                 </div>

                 <div className="mt-8 flex justify-end">
                    <Button variant="primary" onClick={() => setStep(2)}>Continue to Payment <ChevronRight size={18}/></Button>
                 </div>
               </div>
             )}

             {step === 2 && (
               <div className="step-container animate-fade-in">
                 <h2 className="text-h2 mb-6">Payment Method</h2>

                 {/* Tab Switcher */}
                 <div className="payment-tabs mb-8">
                    <button className={`pay-tab ${paymentMethod === 'card' ? 'active' : ''}`} onClick={() => setPaymentMethod('card')}>
                      <CreditCard size={18}/> Card
                    </button>
                    <button className={`pay-tab ${paymentMethod === 'upi' ? 'active' : ''}`} onClick={() => setPaymentMethod('upi')}>
                      <Smartphone size={18}/> UPI
                    </button>
                    <button className={`pay-tab ${paymentMethod === 'net' ? 'active' : ''}`} onClick={() => setPaymentMethod('net')}>
                      <Building2 size={18}/> Net Banking
                    </button>
                    <button className={`pay-tab ${paymentMethod === 'wallet' ? 'active' : ''}`} onClick={() => setPaymentMethod('wallet')}>
                      <Wallet size={18}/> Wallet
                    </button>
                 </div>

                 {/* Card Interface */}
                 {paymentMethod === 'card' && (
                   <div className="card-payment-view animate-fade-in relative perspective-1000">
                      
                      {/* Visual Card Preview */}
                      <div className="visual-card-wrapper mb-8">
                         <div className="visual-card">
                            <div className="card-chip"></div>
                            <div className="card-logo">LUMIÈRE</div>
                            <div className="card-number mono">{cardDetails.number || '•••• •••• •••• ••••'}</div>
                            <div className="card-footer">
                               <div className="card-holder uppercase text-xs">
                                 {cardDetails.name || 'CARDHOLDER NAME'}
                               </div>
                               <div className="card-expires mono uppercase text-xs">
                                 {cardDetails.expiry || 'MM/YY'}
                               </div>
                            </div>
                         </div>
                      </div>

                      <form onSubmit={handlePay} className="form-grid">
                         <Input label="Card Number" value={cardDetails.number} onChange={handleCardNumberChange} maxLength={19} className="col-span-full" required />
                         <Input label="Cardholder Name" value={cardDetails.name} onChange={e => setCardDetails({...cardDetails, name: e.target.value})} className="col-span-full" required />
                         <Input label="Expiry (MM/YY)" value={cardDetails.expiry} onChange={handleExpiryChange} maxLength={5} required />
                         <Input label="CVV" type="password" value={cardDetails.cvv} onChange={e => setCardDetails({...cardDetails, cvv: e.target.value.substring(0,4)})} maxLength={4} required />
                         
                         <div className="col-span-full mt-6">
                            <Button 
                              type="submit" 
                              variant="primary" 
                              className="w-full h-14 text-lg font-bold"
                              isLoading={isPaying}
                              isSuccess={paySuccess}
                              icon={Lock}
                            >
                              Pay {formatPrice(total)}
                            </Button>
                         </div>
                      </form>
                   </div>
                 )}

                 {paymentMethod === 'upi' && (
                   <div className="upi-payment-view animate-fade-in form-grid">
                      <Input label="UPI ID (VPA)" placeholder="username@bank" className="col-span-full" />
                      <div className="col-span-full mt-4">
                         <Button variant="primary" className="w-full h-14" onClick={handlePay} isLoading={isPaying} isSuccess={paySuccess}>Verify & Pay</Button>
                      </div>
                   </div>
                 )}

               </div>
             )}

           </div>

           {/* Right Summary Sidebar */}
           <div className="checkout-summary">
              <div className="summary-card bg-surface sticky-top">
                 <h3 className="text-h3 mb-4">Order Summary</h3>
                 
                 <div className="summary-items-mini mb-6">
                   <div className="flex justify-between items-center text-sm mb-3">
                     <span className="text-secondary">Obsidian Tech Jacket x1</span>
                     <span className="mono">{formatPrice(12499)}</span>
                   </div>
                 </div>

                 <div className="border-t border-subtle pt-4 text-sm">
                   <div className="flex justify-between mb-2">
                     <span className="text-secondary">Subtotal</span>
                     <span className="mono">{formatPrice(12499)}</span>
                   </div>
                   <div className="flex justify-between mb-2">
                     <span className="text-secondary">Shipping</span>
                     <span className="mono">Free</span>
                   </div>
                 </div>

                 <div className="border-t border-subtle mt-4 pt-4 flex justify-between items-end">
                    <span className="font-bold">Total</span>
                    <span className="text-xl mono font-bold text-primary">{formatPrice(total)}</span>
                 </div>
              </div>
           </div>

        </div>
      </div>
    </div>
  );
};
