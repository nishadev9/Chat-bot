import React from 'react';
import { AssayRegistrationProvider } from 'sharedComponents/AssayRegistrationProvider';
import AssayForm from 'sharedComponents/AssayForm';

function App() {
  const handleAssaySubmit = (registeredAssay) => {
    console.log('Assay registered in remote app:', registeredAssay);
    // You can add additional logic here for the remote app
  };

  return (
    <AssayRegistrationProvider>
      <div style={{ padding: '20px' }}>
        <h1>Remote Application</h1>
        <AssayForm onSubmit={handleAssaySubmit} />
      </div>
    </AssayRegistrationProvider>
  );
}

export default App;