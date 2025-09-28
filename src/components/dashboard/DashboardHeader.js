import React from 'react';
import { Settings } from 'lucide-react';
import Button from '../common/Button';

const DashboardHeader = ({ onManageWidgets }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <Button
        onClick={onManageWidgets}
        variant="primary"
        icon={<Settings size={20} />}
      >
        Manage Widgets
      </Button>
    </div>
  );
};

export default DashboardHeader;