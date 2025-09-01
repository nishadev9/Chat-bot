import React, { createContext, useContext, useState, useCallback } from 'react';

export const AssayRegistrationContext = createContext();

export const useAssayRegistration = () => {
  const context = useContext(AssayRegistrationContext);
  if (!context) {
    throw new Error('useAssayRegistration must be used within AssayRegistrationProvider');
  }
  return context;
};

export const AssayRegistrationProvider = ({ children }) => {
  const [registeredAssays, setRegisteredAssays] = useState([]);
  const [currentFormData, setCurrentFormData] = useState({
    name: '',
    description: '',
    target: '',
    detectionTechnique: '',
    responseMode: '',
    pharmacologicalAction: '',
    dilutionMode: ''
  });

  const registerAssay = useCallback((assayData) => {
    const newAssay = {
      id: Date.now(),
      ...assayData,
      registeredAt: new Date().toISOString()
    };
    setRegisteredAssays(prev => [...prev, newAssay]);
    return newAssay;
  }, []);

  const updateFormData = useCallback((data) => {
    setCurrentFormData(prev => ({ ...prev, ...data }));
  }, []);

  const resetForm = useCallback(() => {
    setCurrentFormData({
      name: '',
      description: '',
      target: '',
      detectionTechnique: '',
      responseMode: '',
      pharmacologicalAction: '',
      dilutionMode: ''
    });
  }, []);

  const value = {
    registeredAssays,
    currentFormData,
    registerAssay,
    updateFormData,
    resetForm
  };

  return (
    <AssayRegistrationContext.Provider value={value}>
      {children}
    </AssayRegistrationContext.Provider>
  );
};