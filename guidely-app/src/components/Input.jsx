import React, { useState } from 'react';
import './Input.css';

const Input = ({ 
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon = null,
  error = '',
  disabled = false,
  label = '',
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <div className={`input-container ${isFocused ? 'input-focused' : ''} ${error ? 'input-error' : ''} ${disabled ? 'input-disabled' : ''}`}>
        {Icon && <span className="input-icon"><Icon size={20} /></span>}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          className="input-field"
          {...props}
        />
      </div>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};

export default Input;
