import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import './Account.css';

export const Account = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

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
                    <a href="#" className="text-accent-secondary text-sm hover-underline">Forgot Password?</a>
                 </div>

                 <Button type="submit" variant="primary" className="w-full h-12" isLoading={isLoading}>
                   Sign In
                 </Button>

                 <div className="auth-divider my-6">
                   <span className="bg-surface px-4 text-xs uppercase text-secondary tracking-widest relative z-10">Or</span>
                 </div>

                 <Button type="button" variant="social" className="w-full">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 inline-block">
                     <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                     <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                     <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                     <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                   </svg>
                   Continue with Google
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

                 <p className="text-xs text-secondary text-center mt-6 leading-relaxed">
                   By creating an account, you agree to our <a href="#" className="underline hover:text-primary">Terms of Service</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
                 </p>
              </form>
            )}
         </div>

      </div>
    </div>
  );
};
