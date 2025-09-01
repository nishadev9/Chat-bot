import { useContext } from 'react';
import { AssayRegistrationContext } from '../context/AssayRegistrationContext';

export const useAssayRegistration = () => {
  const context = useContext(AssayRegistrationContext);
  if (!context) {
    throw new Error('useAssayRegistration must be used within AssayRegistrationProvider');
  }
  return context;
};

export default useAssayRegistration;