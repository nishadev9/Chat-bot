import React from 'react';

const Select = ({ 
  label, 
  name, 
  value, 
  onChange, 
  options, 
  error, 
  required = false,
  ...props 
}) => {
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
      <div style={{ position: 'relative' }}>
        <select
          name={name}
          value={value}
          onChange={onChange}
          style={{
            width: '100%',
            padding: '12px 40px 12px 16px',
            fontSize: '14px',
            border: error ? '1px solid #dc3545' : '1px solid #ddd',
            borderRadius: '8px',
            backgroundColor: 'white',
            outline: 'none',
            appearance: 'none',
            boxSizing: 'border-box',
            color: value ? '#333' : '#999'
          }}
          {...props}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div style={{
          position: 'absolute',
          right: '16px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '12px',
          height: '12px',
          backgroundColor: '#ff7979',
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          pointerEvents: 'none'
        }}></div>
      </div>
      {error && (
        <p style={{ 
          color: '#dc3545', 
          fontSize: '12px', 
          marginTop: '4px'
        }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;