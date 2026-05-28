import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { products } from '../data';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [wishlistIds, setWishlistIds] = useState([]);

  // Load wishlist when user changes
  useEffect(() => {
    const storageKey = currentUser 
      ? `lumiere_wishlist_${currentUser.id}` 
      : 'lumiere_wishlist_guest';
    
    const savedWishlist = localStorage.getItem(storageKey);
    if (savedWishlist) {
      try {
        setWishlistIds(JSON.parse(savedWishlist));
      } catch (e) {
        console.error('Failed to parse wishlist', e);
        setWishlistIds([]);
      }
    } else {
      setWishlistIds([]);
    }
  }, [currentUser]);

  // Sync wishlist to localStorage whenever it changes
  useEffect(() => {
    const storageKey = currentUser 
      ? `lumiere_wishlist_${currentUser.id}` 
      : 'lumiere_wishlist_guest';
    
    localStorage.setItem(storageKey, JSON.stringify(wishlistIds));
  }, [wishlistIds, currentUser]);

  const toggleWishlist = (productId) => {
    setWishlistIds(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const inWishlist = (productId) => {
    return wishlistIds.includes(productId);
  };

  const clearWishlist = () => {
    setWishlistIds([]);
  };

  // Get full product objects in wishlist
  const wishlistItems = products.filter(p => wishlistIds.includes(p.id));
  const wishlistCount = wishlistIds.length;

  return (
    <WishlistContext.Provider value={{ wishlistIds, wishlistItems, wishlistCount, toggleWishlist, inWishlist, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
