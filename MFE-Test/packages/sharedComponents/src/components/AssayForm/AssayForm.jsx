import React, { useState } from 'react';
import { useAssayRegistration } from '../../hooks/useAssayRegistration';
import Input from '../UI/Input';
import Select from '../UI/Select';
import TextArea from '../UI/TextArea';
import Button from '../UI/Button';
import { validateAssayForm, getFormOptions } from './validation';

const AssayForm = ({ 
  onSubmit, 
  onCancel, 
  initialData = {},
  showTitle = true,
  chatMode = false 
}) => {
  const { currentFormData, updateFormData, registerAssay, resetForm } = useAssayRegistration();
  const [errors, setErrors] = useState({});
  const options = getFormOptions();

  // Initialize form data
  const formData = { ...currentFormData, ...initialData };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newData = { [name]: value };
    updateFormData(newData);
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = () => {
    const { errors: validationErrors, isValid } = validateAssayForm(formData);
    
    if (isValid) {
      const registeredAssay = registerAssay(formData);
      
      if (onSubmit) {
        onSubmit(registeredAssay);
      } else {
        alert('Assay registered successfully!');
      }
      
      resetForm();
      setErrors({});
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div style={{ 
      padding: chatMode ? '16px' : '20px',
      backgroundColor: '#f8f9fa',
      minHeight: chatMode ? 'auto' : '100%'
    }}>
      {showTitle && (
        <h2 style={{
          fontSize: '24px',
          fontWeight: '400',
          color: '#333',
          marginBottom: '30px',
          marginTop: '0'
        }}>
          Assay Registration
        </h2>
      )}

      <div style={{ maxWidth: '600px' }}>
        <Input
          label="Assay Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          error={errors.name}
          maxLength={63}
          placeholder="Enter your additional assay name element"
          required
        />

        <Input
          label="Target"
          name="target"
          value={formData.target}
          onChange={handleInputChange}
          error={errors.target}
          placeholder="Enter target analyte"
          required
        />

        <Select
          label="Detection Technique"
          name="detectionTechnique"
          value={formData.detectionTechnique}
          onChange={handleInputChange}
          options={options.detectionTechniques}
          error={errors.detectionTechnique}
        />

        <Select
          label="Response Mode"
          name="responseMode"
          value={formData.responseMode}
          onChange={handleInputChange}
          options={options.responseModes}
          error={errors.responseMode}
        />

        <Select
          label="Pharmacological Action"
          name="pharmacologicalAction"
          value={formData.pharmacologicalAction}
          onChange={handleInputChange}
          options={options.pharmacologicalActions}
          error={errors.pharmacologicalAction}
        />

        <Select
          label="Dilution Mode"
          name="dilutionMode"
          value={formData.dilutionMode}
          onChange={handleInputChange}
          options={options.dilutionModes}
          error={errors.dilutionMode}
        />

        <TextArea
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          error={errors.description}
          maxLength={500}
          placeholder="Enter your description"
          required
        />

        <div style={{ display: 'flex', gap: '12px' }}>
          <Button onClick={handleSubmit}>
            Register Assay
          </Button>
          {onCancel && (
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssayForm;