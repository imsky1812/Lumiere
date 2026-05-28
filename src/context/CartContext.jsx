import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [cart, setCart] = useState([]);

  // Load cart when user changes
  useEffect(() => {
    const storageKey = currentUser 
      ? `lumiere_cart_${currentUser.id}` 
      : 'lumiere_cart_guest';
    
    const savedCart = localStorage.getItem(storageKey);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
        setCart([]);
      }
    } else {
      setCart([]);
    }
  }, [currentUser]);

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    const storageKey = currentUser 
      ? `lumiere_cart_${currentUser.id}` 
      : 'lumiere_cart_guest';
    
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, currentUser]);

  const addToCart = (product, size, color, qty = 1) => {
    setCart(prev => {
      // Check if item already exists with same size/color
      const existingItemIdx = prev.findIndex(item => 
        item.id === product.id && item.size === size && item.color === color
      );

      if (existingItemIdx > -1) {
        const newCart = [...prev];
        newCart[existingItemIdx].qty += qty;
        return newCart;
      }

      return [...prev, { ...product, size, color, qty, cartId: Date.now() }];
    });
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQty = (cartId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
