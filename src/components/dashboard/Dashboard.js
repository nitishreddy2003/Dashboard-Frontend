import React, { useState } from 'react';
import DashboardHeader from './DashboardHeader';
import Category from './Category';
import ManageWidgetsModal from '../widgets/ManageWidgetsModal';
import { useDashboard } from '../../hooks/useDashboard';

const Dashboard = () => {
  const { state } = useDashboard();
  const [showManageModal, setShowManageModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <DashboardHeader onManageWidgets={() => setShowManageModal(true)} />
        
        <div className="space-y-8">
          {Object.values(state.categories).map(category => (
            <Category key={category.id} category={category} />
          ))}
        </div>

        {showManageModal && (
          <ManageWidgetsModal onClose={() => setShowManageModal(false)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;