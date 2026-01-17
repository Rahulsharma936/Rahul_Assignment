
import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    // Initial empty state
    const [leads, setLeads] = useState([]);
    const [callLogs, setCallLogs] = useState([]);

    const addLead = (lead) => {
        setLeads((prev) => [...prev, { ...lead, id: `l${Date.now()}` }]);
    };

    const addCallLog = (log) => {
        setCallLogs((prev) => [...prev, { ...log, id: `c${Date.now()}` }]);
    };

    return (
        <DataContext.Provider value={{ leads, callLogs, addLead, addCallLog }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
