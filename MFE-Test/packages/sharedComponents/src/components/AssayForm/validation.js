export const validateAssayForm = (formData) => {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!formData.description.trim()) {
    errors.description = 'Description is required';
  }

  if (!formData.target.trim()) {
    errors.target = 'Target is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};

export const getFormOptions = () => ({
  detectionTechniques: [
    { value: '', label: 'Select detection technique' },
    { value: 'fluorescence', label: 'Fluorescence' },
    { value: 'absorbance', label: 'Absorbance' },
    { value: 'luminescence', label: 'Luminescence' },
    { value: 'electrochemical', label: 'Electrochemical' },
    { value: 'colorimetric', label: 'Colorimetric' }
  ],
  responseModes: [
    { value: '', label: 'Select response mode' },
    { value: 'endpoint', label: 'Endpoint' },
    { value: 'kinetic', label: 'Kinetic' },
    { value: 'real_time', label: 'Real-time' },
    { value: 'continuous', label: 'Continuous' }
  ],
  pharmacologicalActions: [
    { value: '', label: 'Select pharmacological action' },
    { value: 'agonist', label: 'Agonist' },
    { value: 'antagonist', label: 'Antagonist' },
    { value: 'inhibitor', label: 'Inhibitor' },
    { value: 'activator', label: 'Activator' },
    { value: 'modulator', label: 'Modulator' }
  ],
  dilutionModes: [
    { value: '', label: 'Select dilution mode' },
    { value: 'serial', label: 'Serial Dilution' },
    { value: 'fixed', label: 'Fixed Dilution' },
    { value: 'none', label: 'No Dilution' },
    { value: 'variable', label: 'Variable Dilution' }
  ]
});