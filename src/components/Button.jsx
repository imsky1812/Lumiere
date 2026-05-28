import React from 'react';
import { Loader2, Check } from 'lucide-react';
import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isSuccess = false,
  disabled = false,
  className = '',
  icon: Icon,
  ...props
}) => {
  const baseClass = 'custom-btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;
  
  const stateClass = isSuccess 
    ? 'btn-success-state' 
    : isLoading 
      ? 'btn-loading-state' 
      : '';
      
  const combinedClasses = [
    baseClass, 
    variantClass, 
    sizeClass,
    stateClass, 
    className
  ].filter(Boolean).join(' ');

  const isDisabled = disabled || isLoading || isSuccess;

  return (
    <button
      className={combinedClasses}
      disabled={isDisabled}
      {...props}
    >
      {/* State Transitions */}
      <span className="btn-content-wrapper">
        {isLoading && <Loader2 className="btn-icon animate-spin" size={18} />}
        {isSuccess && <Check className="btn-icon animate-pop" size={18} />}
        
        {/* Render child or icon normally if not in loading/success override */}
        {(!isLoading && !isSuccess) && (
          <>
            {Icon && <Icon className="btn-icon" size={18} />}
            {children}
          </>
        )}
      </span>
    </button>
  );
};
