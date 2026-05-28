import React from 'react';
import { ShoppingBag, X, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../data';
import './Wishlist.css';

export const Wishlist = () => {
    const navigate = useNavigate();
    const { wishlistItems, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const handleAddToBag = (product) => {
        // Use first size and first color as defaults
        const defaultSize = product.sizes ? product.sizes[0] : 'One Size';
        const defaultColor = product.colors ? product.colors[0] : '';
        
        addToCart(product, defaultSize, defaultColor, 1);
        addToast(`${product.name} added to bag`);
    };

    const handleRemove = (productId, name) => {
        toggleWishlist(productId);
        addToast(`${name} removed from wishlist`);
    };

    return (
        <div className="wishlist-page page-container animate-fade-in">
            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-10)' }}>
                   <Heart size={32} style={{ color: 'var(--primary)' }} fill="var(--primary)" />
                   <h1 className="text-h1">WISHLIST</h1>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="empty-wishlist text-center" style={{ paddingTop: 'var(--spacing-20)' }}>
                        <p className="text-body mb-8">Your wishlist is currently void. Find silhouettes that resonate with your vision.</p>
                        <Button variant="primary" onClick={() => navigate('/shop')}>Browse Collection</Button>
                    </div>
                ) : (
                    <div className="wishlist-grid">
                        {wishlistItems.map(item => (
                            <div key={item.id} className="wishlist-card">
                                <div className="wishlist-img-wrap">
                                    <button 
                                        className="wishlist-remove-btn" 
                                        onClick={() => handleRemove(item.id, item.name)}
                                        title="Remove from Wishlist"
                                    >
                                        <X size={16} />
                                    </button>
                                    <img 
                                        src={item.image} 
                                        alt={item.name} 
                                        className="wishlist-img" 
                                        onClick={() => navigate(`/product/${item.id}`)}
                                        style={{ cursor: 'pointer' }}
                                    />
                                </div>
                                <div className="wishlist-details">
                                    <h3 onClick={() => navigate(`/product/${item.id}`)} style={{ cursor: 'pointer' }}>{item.name}</h3>
                                    <div className="wishlist-meta">
                                        <span className="wishlist-price">{formatPrice(item.price)}</span>
                                        <span className="wishlist-category">{item.category}</span>
                                    </div>
                                    <div className="wishlist-actions">
                                        <Button 
                                            variant="primary" 
                                            icon={ShoppingBag} 
                                            onClick={() => handleAddToBag(item)}
                                            disabled={!item.inStock}
                                        >
                                            {item.inStock ? 'Add to Bag' : 'Out of Stock'}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
export default Wishlist;
