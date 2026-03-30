import React, { useState } from 'react';
import './Input.css';

export const Input = ({
  id,
  type = 'text',
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  error,
  className = '',
  required = false,
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);

  // Controlled vs Uncontrolled sync
  React.useEffect(() => {
    if (value !== undefined) setInternalValue(value);
  }, [value]);

  const handleChange = (e) => {
    setInternalValue(e.target.value);
    if (onChange) onChange(e);
  };

  const handleFocus = (e) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const hasValue = internalValue.toString().length > 0;
  const isFloating = isFocused || hasValue;

  return (
    <div className={`input-group ${className}`}>
      <div className={`input-wrapper ${isFocused ? 'focused' : ''} ${error ? 'error' : ''}`}>
        <label
          htmlFor={id}
          className={`floating-label ${isFloating ? 'floating' : ''}`}
        >
          {label} {required && <span className="required-asterisk">*</span>}
        </label>
        
        <input
          id={id}
          type={type}
          className="custom-input mono"
          value={internalValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </div>
      
      {error && <span className="input-error-msg animate-fade-in">{error}</span>}
    </div>
  );
};
