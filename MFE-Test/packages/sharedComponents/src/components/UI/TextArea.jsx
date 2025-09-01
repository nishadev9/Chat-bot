import React from 'react';

const TextArea = ({ 
  label, 
  name, 
  value, 
  onChange, 
  error, 
  maxLength, 
  placeholder, 
  rows = 4,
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
    <div style={{ marginBottom: '32px' }}>
      <label style={{
        display: 'block',
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
        marginBottom: '8px'
      }}>
        {label} {!required && <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>}
      </label>
      <div style={{ position: 'relative' }}>
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          rows={rows}
          style={{
            width: '100%',
            padding: '12px 16px',
            fontSize: '14px',
            border: error ? '2px solid #007bff' : '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: 'white',
            outline: 'none',
            resize: 'vertical',
            fontFamily: 'inherit',
            boxSizing: 'border-box'
          }}
          placeholder={placeholder}
          {...props}
        />
        {maxLength && getCharCount(value, maxLength)}
      </div>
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

export default TextArea;