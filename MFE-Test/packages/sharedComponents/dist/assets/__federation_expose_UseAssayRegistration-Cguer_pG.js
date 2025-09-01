import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { AssayRegistrationContext } from './__federation_expose_AssayRegistrationProvider-DH2B3FqI.js';

const {useContext} = await importShared('react');

const useAssayRegistration = () => {
  const context = useContext(AssayRegistrationContext);
  if (!context) {
    throw new Error('useAssayRegistration must be used within AssayRegistrationProvider');
  }
  return context;
};

export { useAssayRegistration as default, useAssayRegistration };
