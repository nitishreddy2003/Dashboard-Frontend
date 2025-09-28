import React from 'react';
import Dashboard from './components/dashboard/Dashboard';
import { DashboardProvider } from './store/context/DashboardContext';
import './App.css';

function App() {
  return (
    <DashboardProvider>
      <div className="App">
        <Dashboard />
      </div>
    </DashboardProvider>
  );
}

export default App;