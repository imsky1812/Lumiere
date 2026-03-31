import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';

export const OrderConfirmation = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  
  // In a real app we would clear the cart here, but for demo we can just show the success
  // We'll clear it after showing it? Or just mock it.
  
  const orderNumber = "LMR" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="confirmation-page page-container animate-fade-in" style={{ paddingTop: 'var(--spacing-24)', paddingBottom: 'var(--spacing-20)' }}>
      <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        
        <div className="success-icon" style={{ color: 'var(--secondary)', marginBottom: 'var(--spacing-6)' }}>
           <CheckCircle size={80} strokeWidth={1} />
        </div>

        <h1 className="hero-headline" style={{ fontSize: 'var(--text-h1)', marginBottom: 'var(--spacing-4)' }}>THANK YOU FOR YOUR VISION.</h1>
        
        <p className="footer-tagline" style={{ margin: '0 auto var(--spacing-8)', color: 'var(--on-background)' }}>
           Your order <span className="font-label" style={{ color: 'var(--primary)' }}>#{orderNumber}</span> has been accepted into our atelier.
           We'll notify you when the silhouette is ready to depart.
        </p>

        <div className="order-details-card" style={{ background: 'var(--bg-container)', padding: 'var(--spacing-8)', marginBottom: 'var(--spacing-10)', textAlign: 'left' }}>
           <h3 className="footer-heading" style={{ color: 'var(--on-background)', marginBottom: 'var(--spacing-6)' }}>Shipment Details</h3>
           <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', color: 'var(--on-surface-variant)', fontSize: '0.875rem' }}>
              <Package size={20} />
              <span>Standard Editorial Shipping (3-5 Business Days)</span>
           </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
           <Button variant="primary" onClick={() => navigate('/shop')} style={{ width: '100%' }}>
              CONTINUE EXPLORING <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }}/>
           </Button>
           
           <NavLink to="/" className="footer-link" style={{ fontSize: '0.75rem', marginTop: 'var(--spacing-4)' }}>
              BACK TO HOME
           </NavLink>
        </div>

      </div>
    </div>
  );
};
