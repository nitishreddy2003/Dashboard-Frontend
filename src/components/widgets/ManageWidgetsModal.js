import React from 'react';
import { X } from 'lucide-react';
import Modal from '../common/Modal';
import SearchInput from '../common/SearchInput';
import { useDashboard } from '../../hooks/useDashboard';
import { useSearch } from '../../hooks/useSearch';

const ManageWidgetsModal = ({ onClose }) => {
  const { state, handleToggleWidget } = useDashboard();
  const { searchTerm, setSearchTerm, filteredItems } = useSearch(
    Object.values(state.allWidgets),
    ['name', 'text']
  );

  const isWidgetInCategory = (widgetId, categoryId) => {
    return state.categories[categoryId].widgets.hasOwnProperty(widgetId);
  };

  return (
    <Modal onClose={onClose}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Manage Widgets</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>
      </div>

      <div className="mb-6">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search widgets..."
        />
      </div>

      <div className="space-y-6">
        {Object.values(state.categories).map(category => (
          <div key={category.id} className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-4">{category.name}</h3>
            <div className="space-y-2">
              {filteredItems.map(widget => (
                <label key={widget.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                  <input
                    type="checkbox"
                    checked={isWidgetInCategory(widget.id, category.id)}
                    onChange={(e) => handleToggleWidget(category.id, widget.id, e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-sm">{widget.name}</div>
                    <div className="text-xs text-gray-500">{widget.text}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default ManageWidgetsModal;