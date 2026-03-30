import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import './NotFound.css';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page w-full min-h-screen flex items-center justify-center relative overflow-hidden animate-fade-in">
      
      {/* Animated Background Shapes */}
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>

      <div className="not-found-content text-center relative z-10 p-6">
        <h1 className="error-code clash-text">404</h1>
        <h2 className="text-h2 mt-4 mb-2">Page Not Found</h2>
        <p className="text-secondary max-w-sm mx-auto mb-8">
          The curated piece you are looking for has been moved or no longer exists in our collection.
        </p>
        
        <Button variant="primary" onClick={() => navigate('/')} icon={ArrowLeft} className="mx-auto block">
          Return to Curations
        </Button>
      </div>

    </div>
  );
};
