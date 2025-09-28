import React, { createContext, useContext, useReducer } from 'react';
import { dashboardReducer } from '../reducers/dashboardReducer';
import { initialData } from '../../data/initialData';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialData);

  const value = {
    state,
    dispatch
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboardContext must be used within a DashboardProvider');
  }
  return context;
};