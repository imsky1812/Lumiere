import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { formatPrice } from '../data';

export const OrderConfirmation = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('lumiere_latest_order');
    if (savedOrder) {
      try {
        setOrder(JSON.parse(savedOrder));
      } catch (e) {
        console.error('Failed to parse latest order', e);
      }
    }
  }, []);

  if (!order) {
    return (
      <div className="confirmation-page page-container animate-fade-in" style={{ paddingTop: 'var(--spacing-24)', paddingBottom: 'var(--spacing-20)', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <p className="text-secondary mono">No recent order found.</p>
          <Button variant="primary" onClick={() => navigate('/shop')} style={{ marginTop: 'var(--spacing-4)' }}>
            Go to Shop
          </Button>
        </div>
      </div>
    );
  }

  const { orderId, total, shippingDetails, items } = order;

  return (
    <div className="confirmation-page page-container animate-fade-in" style={{ paddingTop: 'var(--spacing-24)', paddingBottom: 'var(--spacing-20)' }}>
      <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
        
        <div className="success-icon" style={{ color: 'var(--primary)', marginBottom: 'var(--spacing-6)' }}>
           <CheckCircle size={80} strokeWidth={1} />
        </div>

        <h1 className="hero-headline" style={{ fontSize: 'var(--text-h2)', marginBottom: 'var(--spacing-4)' }}>Thank you for your order.</h1>
        
        <p className="footer-tagline" style={{ margin: '0 auto var(--spacing-8)', color: 'var(--on-background)' }}>
           Your order <span className="font-label" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>#{orderId}</span> has been accepted into our atelier.
           We'll notify you when the silhouette is ready to depart.
        </p>

        {/* Order Details Card */}
        <div className="order-details-card" style={{ background: 'var(--bg-container)', padding: 'var(--spacing-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--outline-variant)', marginBottom: 'var(--spacing-8)', textAlign: 'left' }}>
           <h3 className="font-label" style={{ color: 'var(--on-background)', fontSize: '0.875rem', marginBottom: 'var(--spacing-4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Shipment Summary</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', color: 'var(--on-surface-variant)', fontSize: '0.875rem', marginBottom: 'var(--spacing-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                <Package size={18} style={{ color: 'var(--primary)' }} />
                <span className="font-medium" style={{ color: 'var(--on-background)' }}>{shippingDetails.firstName} {shippingDetails.lastName}</span>
              </div>
              <p style={{ paddingLeft: '30px' }}>
                {shippingDetails.address}, {shippingDetails.city}, {shippingDetails.zip}, {shippingDetails.country}
              </p>
           </div>

           <h3 className="font-label" style={{ color: 'var(--on-background)', fontSize: '0.875rem', marginBottom: 'var(--spacing-4)', textTransform: 'uppercase', letterSpacing: '0.05em', borderTop: '1px solid var(--outline-variant)', paddingTop: 'var(--spacing-4)' }}>Items</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
              {items.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
                  <img src={item.image} alt={item.name} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '2px' }} />
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', margin: 0 }}>{item.name}</h4>
                    <span style={{ fontSize: '10px', color: 'var(--on-surface-variant)' }}>Size: {item.size} / Qty: {item.qty}</span>
                  </div>
                  <span className="mono" style={{ fontSize: '0.875rem' }}>{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
           </div>

           <div style={{ borderTop: '1px solid var(--outline-variant)', marginTop: 'var(--spacing-4)', paddingTop: 'var(--spacing-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <span className="mono text-xs uppercase" style={{ color: 'var(--on-surface-variant)' }}>Grand Total</span>
             <span className="mono" style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 'bold' }}>{formatPrice(total)}</span>
           </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
           <Button variant="primary" onClick={() => navigate('/shop')} style={{ width: '100%' }}>
              CONTINUE EXPLORING <ArrowRight size={18} style={{ marginLeft: 'var(--spacing-2)' }}/>
           </Button>
           
           <button onClick={() => navigate('/')} className="clear-filters-btn" style={{ fontSize: '0.75rem', textTransform: 'uppercase', textDecoration: 'underline', border: 'none', background: 'none', cursor: 'pointer', margin: '0 auto' }}>
              BACK TO HOME
           </button>
        </div>

      </div>
    </div>
  );
};
