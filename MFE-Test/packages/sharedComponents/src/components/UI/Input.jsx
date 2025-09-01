import React from 'react';

const Input = ({ 
  label, 
  name, 
  value, 
  onChange, 
  error, 
  maxLength, 
  placeholder, 
  required = false,
  ...props 
}) => {
  const getCharCount = (text, max) => (
    <span style={{ 
      fontSize: '12px', 
      color: '#999', 
      float: 'right',
      marginTop: '4px'
    }}>
      {text.length}/{max}
    </span>
  );

  return (
    <div style={{ marginBottom: '24px' }}>
      <label style={{
        display: 'block',
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
        marginBottom: '8px'
      }}>
        {label} {!required && <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontSize: '14px',
          border: error ? '1px solid #dc3545' : '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: 'white',
          outline: 'none',
          boxSizing: 'border-box'
        }}
        placeholder={placeholder}
        {...props}
      />
      {maxLength && getCharCount(value, maxLength)}
      {error && (
        <p style={{ 
          color: '#dc3545', 
          fontSize: '12px', 
          marginTop: '4px',
          clear: 'both'
        }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;