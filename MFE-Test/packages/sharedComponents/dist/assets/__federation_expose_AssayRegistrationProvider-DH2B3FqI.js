import { importShared } from './__federation_fn_import-CCHMU_16.js';
import { j as jsxRuntimeExports } from './jsx-runtime-XI9uIe3W.js';

const React = await importShared('react');
const {createContext,useContext,useState,useCallback} = React;

const AssayRegistrationContext = createContext();
const useAssayRegistration = () => {
  const context = useContext(AssayRegistrationContext);
  if (!context) {
    throw new Error("useAssayRegistration must be used within AssayRegistrationProvider");
  }
  return context;
};
const AssayRegistrationProvider = ({ children }) => {
  const [registeredAssays, setRegisteredAssays] = useState([]);
  const [currentFormData, setCurrentFormData] = useState({
    name: "",
    description: "",
    target: "",
    detectionTechnique: "",
    responseMode: "",
    pharmacologicalAction: "",
    dilutionMode: ""
  });
  const registerAssay = useCallback((assayData) => {
    const newAssay = {
      id: Date.now(),
      ...assayData,
      registeredAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    setRegisteredAssays((prev) => [...prev, newAssay]);
    return newAssay;
  }, []);
  const updateFormData = useCallback((data) => {
    setCurrentFormData((prev) => ({ ...prev, ...data }));
  }, []);
  const resetForm = useCallback(() => {
    setCurrentFormData({
      name: "",
      description: "",
      target: "",
      detectionTechnique: "",
      responseMode: "",
      pharmacologicalAction: "",
      dilutionMode: ""
    });
  }, []);
  const value = {
    registeredAssays,
    currentFormData,
    registerAssay,
    updateFormData,
    resetForm
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AssayRegistrationContext.Provider, { value, children });
};

export { AssayRegistrationContext, AssayRegistrationProvider, useAssayRegistration };
