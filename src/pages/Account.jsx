import React, { useState } from 'react';
import { User, Package, Settings, LogOut, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../data';
import './Account.css';

export const Account = () => {
  const { addToast } = useToast();
  const { currentUser, login, register, logout, updateProfile, isLoading } = useAuth();
  
  // Auth view state
  const [authTab, setAuthTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Dashboard state
  const [dashboardTab, setDashboardTab] = useState('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [expandedOrders, setExpandedOrders] = useState([]);
  
  // Profile edit fields
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profileAddress, setProfileAddress] = useState('');
  const [profileCity, setProfileCity] = useState('');
  const [profileCountry, setProfileCountry] = useState('United States');
  const [profileZip, setProfileZip] = useState('');

  // Settings fields
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Initialize edit fields
  const handleStartEdit = () => {
    if (currentUser) {
      setProfileName(currentUser.name || '');
      setProfileEmail(currentUser.email || '');
      setProfileAddress(currentUser.address || '');
      setProfileCity(currentUser.city || '');
      setProfileCountry(currentUser.country || 'United States');
      setProfileZip(currentUser.zip || '');
      setIsEditingProfile(true);
    }
  };

  const handleProfileUpdateSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: profileName,
      email: profileEmail,
      address: profileAddress,
      city: profileCity,
      country: profileCountry,
      zip: profileZip
    });
    setIsEditingProfile(false);
    addToast('Profile updated successfully');
  };

  const handlePasswordChangeSubmit = (e) => {
    e.preventDefault();
    if (newPassword.trim().length < 6) {
      addToast('Password must be at least 6 characters');
      return;
    }
    updateProfile({ password: newPassword });
    setNewPassword('');
    addToast('Password updated successfully');
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to purge your order history?')) {
      updateProfile({ orders: [] });
      addToast('Order history cleared');
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(loginEmail, loginPassword);
      addToast('Welcome back to the Atelier');
      setLoginEmail('');
      setLoginPassword('');
    } catch (err) {
      addToast(err.message || 'Login failed');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(regName, regEmail, regPassword);
      addToast('Welcome to the Atelier');
      setRegName('');
      setRegEmail('');
      setRegPassword('');
    } catch (err) {
      addToast(err.message || 'Registration failed');
    }
  };

  const handleLogoutClick = () => {
    logout();
    addToast('Logged out successfully');
  };

  const toggleOrderExpand = (orderId) => {
    setExpandedOrders(prev => 
      prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]
    );
  };

  if (currentUser) {
    return (
      <div className="account-page page-container animate-fade-in">
        <div className="container" style={{ maxWidth: '900px' }}>
          
          <div className="profile-header mb-12" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--spacing-4)' }}>
            <div>
              <h1 className="text-h1">MY ACCOUNT</h1>
              <p className="text-secondary mono uppercase text-xs tracking-widest mt-2">Member Session Active</p>
            </div>
            <Button variant="secondary" onClick={handleLogoutClick} icon={LogOut} style={{ fontSize: '0.75rem' }}>
              LOGOUT
            </Button>
          </div>

          <div className="profile-grid">
            {/* Sidebar nav */}
            <div className="profile-sidebar">
              <div className="profile-nav">
                <button 
                  className={`profile-nav-link ${dashboardTab === 'profile' ? 'active' : ''}`}
                  onClick={() => { setDashboardTab('profile'); setIsEditingProfile(false); }}
                >
                  <User size={18}/> PROFILE
                </button>
                <button 
                  className={`profile-nav-link ${dashboardTab === 'orders' ? 'active' : ''}`}
                  onClick={() => setDashboardTab('orders')}
                >
                  <Package size={18}/> ORDERS ({currentUser.orders ? currentUser.orders.length : 0})
                </button>
                <button 
                  className={`profile-nav-link ${dashboardTab === 'settings' ? 'active' : ''}`}
                  onClick={() => setDashboardTab('settings')}
                >
                  <Settings size={18}/> SETTINGS
                </button>
              </div>
            </div>

            {/* Main content pane */}
            <div className="profile-main" style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--outline-variant)' }}>
              
              {/* PROFILE TAB */}
              {dashboardTab === 'profile' && (
                <div className="animate-fade-in">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
                    <h3 className="font-label text-primary uppercase" style={{ margin: 0 }}>Client Silhouette</h3>
                    {!isEditingProfile && (
                      <Button variant="secondary" onClick={handleStartEdit} style={{ fontSize: '0.75rem', padding: '6px 12px' }}>
                        Edit Profile
                      </Button>
                    )}
                  </div>

                  {!isEditingProfile ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
                      <div className="profile-info-row">
                        <span>Full Name</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.name}</span>
                      </div>
                      <div className="profile-info-row">
                        <span>Email Address</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.email}</span>
                      </div>
                      <div className="profile-info-row">
                        <span>Delivery Address</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.address || 'Not Provided'}</span>
                      </div>
                      <div className="profile-info-row">
                        <span>City</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.city || 'Not Provided'}</span>
                      </div>
                      <div className="profile-info-row">
                        <span>ZIP Code</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.zip || 'Not Provided'}</span>
                      </div>
                      <div className="profile-info-row">
                        <span>Country</span>
                        <span className="font-medium" style={{ color: 'var(--on-background)' }}>{currentUser.country}</span>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleProfileUpdateSubmit} className="animate-fade-in">
                      <div className="account-form-grid">
                        <div className="form-group full-width">
                          <label>Full Name</label>
                          <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
                        </div>
                        <div className="form-group full-width">
                          <label>Email Address</label>
                          <input type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} required />
                        </div>
                        <div className="form-group full-width">
                          <label>Address</label>
                          <input type="text" value={profileAddress} onChange={(e) => setProfileAddress(e.target.value)} placeholder="Street Address" />
                        </div>
                        <div className="form-group">
                          <label>City</label>
                          <input type="text" value={profileCity} onChange={(e) => setProfileCity(e.target.value)} placeholder="City" />
                        </div>
                        <div className="form-group">
                          <label>ZIP / Postal Code</label>
                          <input type="text" value={profileZip} onChange={(e) => setProfileZip(e.target.value)} placeholder="10001" />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginTop: 'var(--spacing-6)' }}>
                        <Button variant="primary" type="submit" style={{ fontSize: '0.75rem' }}>
                          Save Changes
                        </Button>
                        <Button variant="secondary" type="button" onClick={() => setIsEditingProfile(false)} style={{ fontSize: '0.75rem' }}>
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* ORDERS TAB */}
              {dashboardTab === 'orders' && (
                <div className="animate-fade-in">
                  <h3 className="font-label text-primary uppercase mb-6">Order History</h3>
                  
                  {!currentUser.orders || currentUser.orders.length === 0 ? (
                    <p className="text-secondary mono text-center py-8">You have not placed any orders yet.</p>
                  ) : (
                    <div className="orders-list">
                      {currentUser.orders.map((order) => {
                        const isExpanded = expandedOrders.includes(order.orderId);
                        return (
                          <div key={order.orderId} className="order-history-card">
                            <div className="order-history-header" onClick={() => toggleOrderExpand(order.orderId)}>
                              <div className="order-header-main">
                                <span className="mono text-xs font-bold" style={{ color: 'var(--on-background)' }}>ORDER #{order.orderId}</span>
                                <span className="text-xs text-secondary mono">{order.date}</span>
                              </div>
                              <div className="order-header-side">
                                <span className="mono text-sm font-bold mr-2" style={{ color: 'var(--primary)' }}>{formatPrice(order.total)}</span>
                                <span className={`order-status-badge ${order.status.toLowerCase()}`}>
                                  {order.status}
                                </span>
                                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </div>
                            </div>

                            {isExpanded && (
                              <div className="order-history-details animate-fade-in">
                                <div className="order-details-items">
                                  {order.items.map((item, index) => (
                                    <div key={index} className="order-details-item-row">
                                      <img src={item.image} alt={item.name} className="order-details-item-img" />
                                      <div style={{ flexGrow: 1 }}>
                                        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', margin: 0, fontWeight: 'bold' }}>{item.name}</h4>
                                        <span style={{ fontSize: '10px', color: 'var(--on-surface-variant)' }}>Size: {item.size} / Qty: {item.qty}</span>
                                      </div>
                                      <span className="mono" style={{ fontSize: '0.8125rem' }}>{formatPrice(item.price * item.qty)}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="order-details-meta">
                                  <div className="order-details-col">
                                    <h5>Delivery Destination</h5>
                                    <p style={{ fontWeight: 'bold', color: 'var(--on-background)' }}>{order.shippingDetails.firstName} {order.shippingDetails.lastName}</p>
                                    <p>{order.shippingDetails.address}</p>
                                    <p>{order.shippingDetails.city}, {order.shippingDetails.zip}</p>
                                    <p>{order.shippingDetails.country}</p>
                                  </div>
                                  <div className="order-details-col">
                                    <h5>Financial Details</h5>
                                    <div className="financial-row">
                                      <span>Subtotal</span>
                                      <span>{formatPrice(order.subtotal)}</span>
                                    </div>
                                    {order.discount > 0 && (
                                      <div className="financial-row" style={{ color: 'var(--primary)' }}>
                                        <span>Discount</span>
                                        <span>-{formatPrice(order.discount)}</span>
                                      </div>
                                    )}
                                    <div className="financial-row">
                                      <span>Shipping</span>
                                      <span>{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
                                    </div>
                                    <div className="financial-row">
                                      <span>Tax (8%)</span>
                                      <span>{formatPrice(order.tax)}</span>
                                    </div>
                                    <div className="financial-row total">
                                      <span>Total Paid</span>
                                      <span>{formatPrice(order.total)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* SETTINGS TAB */}
              {dashboardTab === 'settings' && (
                <div className="animate-fade-in">
                  <h3 className="font-label text-primary uppercase mb-6">Security & Preferences</h3>
                  
                  <form onSubmit={handlePasswordChangeSubmit} className="mb-10" style={{ maxWidth: '400px' }}>
                    <h4 className="font-headline mb-4" style={{ fontSize: '0.875rem' }}>Update Password</h4>
                    <div className="form-group" style={{ marginBottom: 'var(--spacing-4)', position: 'relative' }}>
                      <label>New Password</label>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <input 
                          type={showPassword ? "text" : "password"} 
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Min. 6 characters"
                          required
                          style={{ flexGrow: 1 }}
                        />
                        <button 
                          type="button" 
                          onClick={() => setShowPassword(!showPassword)}
                          style={{ position: 'absolute', right: '12px', top: '32px', color: 'var(--on-surface-variant)' }}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <Button type="submit" variant="primary" style={{ fontSize: '0.75rem' }}>
                      Update Password
                    </Button>
                  </form>

                  <div style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: 'var(--spacing-6)' }}>
                    <h4 className="font-headline" style={{ fontSize: '0.875rem', color: '#ff5252', marginBottom: 'var(--spacing-2)' }}>Danger Zone</h4>
                    <p className="text-secondary mono text-xs mb-4">Resetting history will wipe out all order records on this account.</p>
                    <Button type="button" variant="secondary" onClick={handleClearHistory} style={{ borderColor: '#ff5252', color: '#ff5252', fontSize: '0.75rem' }}>
                      Purge History
                    </Button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="account-page flex items-center justify-center animate-fade-in w-full min-h-screen pt-20 pb-20">
      <div className="auth-card" style={{ borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}>
         
         {/* Custom Tabs */}
         <div className="auth-tabs">
            <button 
               className={`auth-tab ${authTab === 'login' ? 'active' : ''}`}
               onClick={() => setAuthTab('login')}
            >
              Sign In
            </button>
            <button 
               className={`auth-tab ${authTab === 'register' ? 'active' : ''}`}
               onClick={() => setAuthTab('register')}
            >
              Create Account
            </button>
         </div>

         {/* Form Content */}
         <div className="auth-content">
            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="auth-form animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                 <div className="flex flex-col gap-4">
                   <Input 
                     id="login-email" 
                     type="email" 
                     label="Email Address" 
                     value={loginEmail}
                     onChange={(e) => setLoginEmail(e.target.value)}
                     required 
                   />
                   <Input 
                     id="login-password" 
                     type="password" 
                     label="Password" 
                     value={loginPassword}
                     onChange={(e) => setLoginPassword(e.target.value)}
                     required 
                   />
                 </div>
                 
                 <div className="text-right mt-2" style={{ marginBottom: 'var(--spacing-2)' }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); addToast('Password reset is simulated. Try password: password'); }} className="text-secondary hover-underline font-label uppercase text-xs" style={{ fontSize: '10px' }}>Forgot Password?</a>
                 </div>

                 <Button type="submit" variant="primary" className="w-full h-12" isLoading={isLoading}>
                   Sign In
                 </Button>

                 <div className="auth-divider" style={{ margin: 'var(--spacing-4) 0' }}>
                    <span className="bg-surface px-4 text-xs uppercase text-secondary tracking-widest relative z-10" style={{ background: 'var(--bg-container)' }}>Or</span>
                 </div>

                 <Button type="button" variant="social" className="w-full" onClick={() => { addToast('Autofilled SARVESH login credentials.'); setLoginEmail('contact@lumiere.vision'); setLoginPassword('password'); }}>
                   Autofill Sarvesh Details
                 </Button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="auth-form animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                 <div className="flex flex-col gap-4">
                   <Input 
                     id="reg-name" 
                     type="text" 
                     label="Full Name" 
                     value={regName}
                     onChange={(e) => setRegName(e.target.value)}
                     required 
                   />
                   <Input 
                     id="reg-email" 
                     type="email" 
                     label="Email Address" 
                     value={regEmail}
                     onChange={(e) => setRegEmail(e.target.value)}
                     required 
                   />
                   <Input 
                     id="reg-password" 
                     type="password" 
                     label="Password" 
                     value={regPassword}
                     onChange={(e) => setRegPassword(e.target.value)}
                     required 
                   />
                 </div>

                 <Button type="submit" variant="primary" className="w-full h-12" isLoading={isLoading} style={{ marginTop: 'var(--spacing-4)' }}>
                   Create Account
                 </Button>

                 <p className="text-xs text-secondary text-center mt-6 leading-relaxed font-label" style={{ fontSize: '10px', marginTop: 'var(--spacing-4)' }}>
                   By creating an account, you agree to our <a href="#" onClick={(e) => e.preventDefault()} className="underline text-primary">Terms of Service</a> and <a href="#" onClick={(e) => e.preventDefault()} className="underline text-primary">Privacy Policy</a>.
                 </p>
              </form>
            )}
         </div>

      </div>
    </div>
  );
};
