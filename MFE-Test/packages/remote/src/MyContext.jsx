import { createContext, useContext, useState } from 'react';

const AssayRegistrationContext = createContext(undefined);

export const AssayRegistrationProvider = ({ children }) => {
    const [assays, setAssays] = useState([]);
    const [currentAssay, setCurrentAssay] = useState(null);

    const registerAssay = (assayData) => {
        const newAssay = {
            ...assayData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
        };
        setAssays(prev => [...prev, newAssay]);
        setCurrentAssay(newAssay);
        return newAssay;
    };

    const updateAssay = (id, updates) => {
        setAssays(prev => prev.map(assay => 
            assay.id === id ? { ...assay, ...updates } : assay
        ));
        if (currentAssay?.id === id) {
            setCurrentAssay(prev => ({ ...prev, ...updates }));
        }
    };

    const deleteAssay = (id) => {
        setAssays(prev => prev.filter(assay => assay.id !== id));
        if (currentAssay?.id === id) {
            setCurrentAssay(null);
        }
    };

    return (
        <AssayRegistrationContext.Provider value={{ 
            assays, 
            currentAssay, 
            registerAssay, 
            updateAssay, 
            deleteAssay,
            setCurrentAssay
        }}>
            {children}
        </AssayRegistrationContext.Provider>
    );
};

export const useAssayRegistration = () => {
    const context = useContext(AssayRegistrationContext);
    if (!context) throw new Error('useAssayRegistration must be used within an AssayRegistrationProvider');
    return context;
};