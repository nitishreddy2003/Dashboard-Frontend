import React from 'react';
import { X } from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';

const Widget = ({ widget, categoryId }) => {
  const { handleRemoveWidget } = useDashboard();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 relative">
      <button
        onClick={() => handleRemoveWidget(categoryId, widget.id)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        <X size={16} />
      </button>
      <h3 className="font-medium text-gray-900 mb-2 pr-6">{widget.name}</h3>
      <p className="text-sm text-gray-600">{widget.text}</p>
    </div>
  );
};

export default Widget;