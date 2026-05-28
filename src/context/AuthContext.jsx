import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEFAULT_ACCOUNTS = [
  {
    id: 'usr-default',
    name: 'SARVESH ATELIER',
    email: 'contact@lumiere.vision',
    password: 'password',
    address: '123 Atelier Way',
    city: 'New York',
    country: 'United States',
    zip: '10001',
    orders: [
      {
        orderId: 'LMR928374',
        date: '2026-03-15',
        items: [
          { id: 'p2', name: 'Structural Blazer', price: 890, qty: 1, size: 'M', color: '#0e0e13', image: 'https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=800&auto=format&fit=crop' }
        ],
        subtotal: 890,
        shipping: 0,
        tax: 71.2,
        total: 961.2,
        status: 'Transit',
        shippingDetails: {
          firstName: 'Sarvesh',
          lastName: 'Atelier',
          email: 'contact@lumiere.vision',
          address: '123 Atelier Way',
          city: 'New York',
          country: 'United States',
          zip: '10001'
        }
      }
    ]
  }
];

export const AuthProvider = ({ children }) => {
  const [accounts, setAccounts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize accounts and current user session
  useEffect(() => {
    // Load accounts
    const savedAccounts = localStorage.getItem('lumiere_accounts');
    let loadedAccounts = [];
    if (savedAccounts) {
      try {
        loadedAccounts = JSON.parse(savedAccounts);
      } catch (e) {
        console.error('Failed to parse accounts', e);
      }
    }

    if (loadedAccounts.length === 0) {
      loadedAccounts = DEFAULT_ACCOUNTS;
      localStorage.setItem('lumiere_accounts', JSON.stringify(DEFAULT_ACCOUNTS));
    }
    setAccounts(loadedAccounts);

    // Load active session
    const savedSession = localStorage.getItem('lumiere_current_user');
    if (savedSession) {
      try {
        const user = JSON.parse(savedSession);
        // Sync with the latest version from loadedAccounts
        const freshUser = loadedAccounts.find(acc => acc.email.toLowerCase() === user.email.toLowerCase());
        if (freshUser) {
          setCurrentUser(freshUser);
        } else {
          setCurrentUser(user);
        }
      } catch (e) {
        console.error('Failed to parse current user session', e);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setIsLoading(true);
      setTimeout(() => {
        const found = accounts.find(
          acc => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
        );

        if (found) {
          setCurrentUser(found);
          localStorage.setItem('lumiere_current_user', JSON.stringify(found));
          setIsLoading(false);
          resolve(found);
        } else {
          setIsLoading(false);
          reject(new Error('Invalid email or password.'));
        }
      }, 800);
    });
  };

  const register = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setIsLoading(true);
      setTimeout(() => {
        const exists = accounts.some(acc => acc.email.toLowerCase() === email.toLowerCase());
        if (exists) {
          setIsLoading(false);
          reject(new Error('An account with this email already exists.'));
          return;
        }

        const newAccount = {
          id: `usr-${Date.now()}`,
          name,
          email,
          password,
          address: '',
          city: '',
          country: 'United States',
          zip: '',
          orders: []
        };

        const updatedAccounts = [...accounts, newAccount];
        setAccounts(updatedAccounts);
        localStorage.setItem('lumiere_accounts', JSON.stringify(updatedAccounts));

        setCurrentUser(newAccount);
        localStorage.setItem('lumiere_current_user', JSON.stringify(newAccount));

        setIsLoading(false);
        resolve(newAccount);
      }, 800);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('lumiere_current_user');
  };

  const updateProfile = (updatedDetails) => {
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updatedDetails };
    setCurrentUser(updatedUser);
    localStorage.setItem('lumiere_current_user', JSON.stringify(updatedUser));

    const updatedAccounts = accounts.map(acc => (acc.id === currentUser.id ? updatedUser : acc));
    setAccounts(updatedAccounts);
    localStorage.setItem('lumiere_accounts', JSON.stringify(updatedAccounts));
  };

  const addOrder = (order) => {
    if (!currentUser) return;

    const updatedOrders = [order, ...(currentUser.orders || [])];
    updateProfile({ orders: updatedOrders });
  };

  return (
    <AuthContext.Provider value={{ currentUser, accounts, isLoading, login, register, logout, updateProfile, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
