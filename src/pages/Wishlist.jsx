import React from 'react';
import { ShoppingBag, X, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const Wishlist = () => {
    const navigate = useNavigate();
    // Assuming empty wishlist for now
    const items = [];

    return (
        <div className="wishlist-page page-container animate-fade-in">
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-10)' }}>
                   <Heart size={32} />
                   <h1 className="text-h1">WISHLIST</h1>
                </div>

                {items.length === 0 ? (
                    <div className="empty-wishlist text-center" style={{ paddingTop: 'var(--spacing-20)' }}>
                        <p className="text-body mb-8">Your wishlist is currently void. Find silhouettes that resonate with your vision.</p>
                        <Button variant="primary" onClick={() => navigate('/shop')}>Browse Collection</Button>
                    </div>
                ) : (
                    <div className="wishlist-grid">
                        {/* Placeholder for items */}
                    </div>
                )}
            </div>
        </div>
    );
};
