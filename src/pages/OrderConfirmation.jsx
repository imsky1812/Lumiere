import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import './OrderConfirmation.css';

export const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Basic delayed confetti simulation using CSS classes
    setTimeout(() => setShowConfetti(true), 300);
  }, []);

  return (
    <div className="confirmation-page w-full min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden relative">
      
      {/* Confetti Particles (CSS Only) */}
      {showConfetti && (
         <div className="confetti-container">
           {[...Array(20)].map((_, i) => (
             <div key={i} className={`confetti-particle p-${i}`}></div>
           ))}
         </div>
      )}

      <div className="container max-w-2xl text-center relative z-10 animate-fade-in">
         
         <div className="success-icon-wrapper mx-auto mb-8">
            <svg className="checkmark-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
         </div>

         <h1 className="text-h1 mb-4 text-success glow-success">Order Confirmed!</h1>
         
         <div className="order-meta mb-10 text-secondary">
           <p>Order ID: <span className="mono text-primary font-bold">#ORD-892471-V</span></p>
           <p className="mt-1">A confirmation email has been sent to jane@example.com</p>
         </div>

         {/* Simple summary card */}
         <div className="confirmation-card bg-elevated border border-subtle rounded-lg p-6 mb-10 text-left">
            <div className="flex items-start gap-4 mb-6">
               <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-accent-secondary shrink-0">
                  <Package size={24} />
               </div>
               <div>
                 <h3 className="font-bold text-lg mb-1">Estimated Delivery</h3>
                 <p className="text-secondary">Expected between Oct 25 - Oct 28</p>
               </div>
            </div>

            <div className="border-t border-subtle pt-6">
               <h4 className="font-semibold uppercase tracking-wide text-xs text-secondary mb-4">Items</h4>
               <div className="flex justify-between items-center text-sm mb-2">
                  <span>Obsidian Tech Jacket <span className="text-secondary text-xs ml-2">x1</span></span>
                  <span className="mono font-semibold">₹12,499</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                  <span>Standard Shipping</span>
                  <span className="mono font-semibold text-secondary">Free</span>
               </div>
            </div>
         </div>

         <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="primary" onClick={() => navigate('/account')} className="flex-1 max-w-xs">
              Track Order
            </Button>
            <Button variant="secondary" onClick={() => navigate('/shop')} className="flex-1 max-w-xs" icon={ArrowLeft}>
              Continue Shopping
            </Button>
         </div>
      </div>
    </div>
  );
};
