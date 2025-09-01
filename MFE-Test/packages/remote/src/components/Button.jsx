import { useState } from 'react';
import { useAssayRegistration } from '../MyContext';

export default function Button() {
  const { registerAssay } = useAssayRegistration();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    target: '',
    detectionTechnique: '',
    responseMode: '',
    pharmacologicalAction: '',
    dilutionMode: ''
  });

  const [errors, setErrors] = useState({});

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

  const detectionTechniques = [
    { value: '', label: 'Select detection technique' },
    { value: 'fluorescence', label: 'Fluorescence' },
    { value: 'absorbance', label: 'Absorbance' },
    { value: 'luminescence', label: 'Luminescence' },
    { value: 'electrochemical', label: 'Electrochemical' },
    { value: 'colorimetric', label: 'Colorimetric' }
  ];

  const responseModes = [
    { value: '', label: 'Select response mode' },
    { value: 'endpoint', label: 'Endpoint' },
    { value: 'kinetic', label: 'Kinetic' },
    { value: 'real_time', label: 'Real-time' },
    { value: 'continuous', label: 'Continuous' }
  ];

  const pharmacologicalActions = [
    { value: '', label: 'Select pharmacological action' },
    { value: 'agonist', label: 'Agonist' },
    { value: 'antagonist', label: 'Antagonist' },
    { value: 'inhibitor', label: 'Inhibitor' },
    { value: 'activator', label: 'Activator' },
    { value: 'modulator', label: 'Modulator' }
  ];

  const dilutionModes = [
    { value: '', label: 'Select dilution mode' },
    { value: 'serial', label: 'Serial Dilution' },
    { value: 'fixed', label: 'Fixed Dilution' },
    { value: 'none', label: 'No Dilution' },
    { value: 'variable', label: 'Variable Dilution' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.target.trim()) {
      newErrors.target = 'Target is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const registeredAssay = registerAssay(formData);
      console.log('Assay Data:', registeredAssay);
      alert('Assay registered successfully!');
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        target: '',
        detectionTechnique: '',
        responseMode: '',
        pharmacologicalAction: '',
        dilutionMode: ''
      });
      setErrors({});
    }
  };

  return (
    <div style={{ 
      padding: '20px',
      backgroundColor: '#f8f9fa',
      minHeight: '100%'
    }}>
      <h2 style={{
        fontSize: '24px',
        fontWeight: '400',
        color: '#333',
        marginBottom: '30px',
        marginTop: '0'
      }}>
        Assay
      </h2>

      <div style={{ maxWidth: '600px' }}>
        
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Assay Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            maxLength={63}
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '14px',
              border: errors.name ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: 'white',
              outline: 'none',
              boxSizing: 'border-box'
            }}
            placeholder="Enter your additional assay name element"
          />
          {getCharCount(formData.name, 63)}
          {errors.name && (
            <p style={{ 
              color: '#dc3545', 
              fontSize: '12px', 
              marginTop: '4px',
              clear: 'both'
            }}>
              {errors.name}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Target
          </label>
          <input
            type="text"
            name="target"
            value={formData.target}
            onChange={handleInputChange}
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '14px',
              border: errors.target ? '1px solid #dc3545' : '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: 'white',
              outline: 'none',
              boxSizing: 'border-box'
            }}
            placeholder="Enter target analyte"
          />
          {errors.target && (
            <p style={{ 
              color: '#dc3545', 
              fontSize: '12px', 
              marginTop: '4px'
            }}>
              {errors.target}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Detection Technique <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>
          </label>
          <div style={{ position: 'relative' }}>
            <select
              name="detectionTechnique"
              value={formData.detectionTechnique}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 40px 12px 16px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: 'white',
                outline: 'none',
                appearance: 'none',
                boxSizing: 'border-box',
                color: formData.detectionTechnique ? '#333' : '#999'
              }}
            >
              {detectionTechniques.map(technique => (
                <option key={technique.value} value={technique.value}>{technique.label}</option>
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
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Response Mode <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>
          </label>
          <div style={{ position: 'relative' }}>
            <select
              name="responseMode"
              value={formData.responseMode}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 40px 12px 16px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: 'white',
                outline: 'none',
                appearance: 'none',
                boxSizing: 'border-box',
                color: formData.responseMode ? '#333' : '#999'
              }}
            >
              {responseModes.map(mode => (
                <option key={mode.value} value={mode.value}>{mode.label}</option>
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
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Pharmacological Action <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>
          </label>
          <div style={{ position: 'relative' }}>
            <select
              name="pharmacologicalAction"
              value={formData.pharmacologicalAction}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 40px 12px 16px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: 'white',
                outline: 'none',
                appearance: 'none',
                boxSizing: 'border-box',
                color: formData.pharmacologicalAction ? '#333' : '#999'
              }}
            >
              {pharmacologicalActions.map(action => (
                <option key={action.value} value={action.value}>{action.label}</option>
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
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Dilution Mode <span style={{ color: '#999', fontWeight: '400' }}>(Optional)</span>
          </label>
          <div style={{ position: 'relative' }}>
            <select
              name="dilutionMode"
              value={formData.dilutionMode}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '12px 40px 12px 16px',
                fontSize: '14px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: 'white',
                outline: 'none',
                appearance: 'none',
                boxSizing: 'border-box',
                color: formData.dilutionMode ? '#333' : '#999'
              }}
            >
              {dilutionModes.map(mode => (
                <option key={mode.value} value={mode.value}>{mode.label}</option>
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
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333',
            marginBottom: '8px'
          }}>
            Description
          </label>
          <div style={{ position: 'relative' }}>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              maxLength={500}
              rows={4}
              style={{
                width: '100%',
                padding: '12px 16px',
                fontSize: '14px',
                border: errors.description ? '2px solid #007bff' : '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: 'white',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
              placeholder="Enter your description"
            />
            {getCharCount(formData.description, 500)}
          </div>
          {errors.description && (
            <p style={{ 
              color: '#dc3545', 
              fontSize: '12px', 
              marginTop: '4px',
              clear: 'both'
            }}>
              {errors.description}
            </p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '12px 24px',
            fontSize: '14px',
            fontWeight: '500',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Register Assay
        </button>
      </div>
    </div>
  );
}
