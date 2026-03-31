import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useToast } from '../context/ToastContext';
import './Account.css';

export const Account = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
      addToast('Welcome back to the Atelier');
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    addToast('Logged out successfully');
  };

  if (isLoggedIn) {
     return (
       <div className="account-page page-container animate-fade-in">
         <div className="container" style={{ maxWidth: '800px' }}>
           <div className="profile-header mb-12">
              <h1 className="text-h1">MY ACCOUNT</h1>
              <p className="text-secondary mono uppercase text-xs tracking-widest mt-2">Member since MAR 2026</p>
           </div>

           <div className="profile-grid">
              <div className="profile-sidebar">
                 <div className="profile-nav">
                    <button className="profile-nav-link active"><User size={18}/> PROFILE</button>
                    <button className="profile-nav-link"><Package size={18}/> ORDERS</button>
                    <button className="profile-nav-link"><Settings size={18}/> SETTINGS</button>
                    <button className="profile-nav-link text-red-400" onClick={handleLogout}><LogOut size={18}/> LOGOUT</button>
                 </div>
              </div>

              <div className="profile-main">
                 <div className="profile-section mb-10">
                    <h3 className="font-label text-primary uppercase mb-6">Personal Silhouette</h3>
                    <div className="profile-info-row">
                       <span>Full Name</span>
                       <span className="font-medium">SARVESH ATELIER</span>
                    </div>
                    <div className="profile-info-row">
                       <span>Email</span>
                       <span className="font-medium">contact@lumiere.vision</span>
                    </div>
                 </div>

                 <div className="profile-section">
                    <h3 className="font-label text-primary uppercase mb-6">Recent Activity</h3>
                    <div className="order-mini-card">
                       <div className="flex justify-between">
                          <span className="mono text-xs">ORDER #LMR928374</span>
                          <span className="text-xs text-primary">TRANSIT</span>
                       </div>
                       <Button variant="secondary" style={{ marginTop: 'var(--spacing-4)', fontSize: '0.75rem' }}>
                          TRACK SILHOUETTE <ChevronRight size={14}/>
                       </Button>
                    </div>
                 </div>
              </div>
           </div>
         </div>
       </div>
     );
  }

  return (
    <div className="account-page flex items-center justify-center animate-fade-in w-full min-h-screen pt-20 pb-20">
      <div className="auth-card">
         
         {/* Custom Tabs */}
         <div className="auth-tabs">
            <button 
               className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
               onClick={() => setActiveTab('login')}
            >
              Sign In
            </button>
            <button 
               className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
               onClick={() => setActiveTab('register')}
            >
              Create Account
            </button>
         </div>

         {/* Form Content */}
         <div className="auth-content">
            {activeTab === 'login' ? (
              <form onSubmit={handleSubmit} className="auth-form animate-fade-in">
                 <div className="flex flex-col gap-4">
                   <Input id="login-email" type="email" label="Email Address" required />
                   <Input id="login-password" type="password" label="Password" required />
                 </div>
                 
                 <div className="text-right mt-2 mb-6">
                    <a href="#" className="text-accent-secondary text-sm hover-underline font-label uppercase text-xs">Forgot Password?</a>
                 </div>

                 <Button type="submit" variant="primary" className="w-full h-12" isLoading={isLoading}>
                   Sign In
                 </Button>

                 <div className="auth-divider my-6">
                    <span className="bg-surface px-4 text-xs uppercase text-secondary tracking-widest relative z-10">Or</span>
                 </div>

                 <Button type="button" variant="social" className="w-full">
                   Continue with Vision ID
                 </Button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="auth-form animate-fade-in">
                 <div className="flex flex-col gap-4 mb-6">
                   <Input id="reg-name" type="text" label="Full Name" required />
                   <Input id="reg-email" type="email" label="Email Address" required />
                   <Input id="reg-password" type="password" label="Password" required />
                 </div>

                 <Button type="submit" variant="primary" className="w-full h-12" isLoading={isLoading}>
                   Create Account
                 </Button>

                 <p className="text-xs text-secondary text-center mt-6 leading-relaxed font-label">
                   By creating an account, you agree to our <a href="#" className="underline hover:text-primary">Terms of Service</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
                 </p>
              </form>
            )}
         </div>

      </div>
    </div>
  );
};
