import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Widget from '../widgets/Widget';
import AddWidgetForm from '../widgets/AddWidgetForm';

const Category = ({ category }) => {
  const [isAddingWidget, setIsAddingWidget] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">{category.name}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.values(category.widgets).map(widget => (
          <Widget
            key={widget.id}
            widget={widget}
            categoryId={category.id}
          />
        ))}
        
        {isAddingWidget ? (
          <AddWidgetForm
            categoryId={category.id}
            onCancel={() => setIsAddingWidget(false)}
          />
        ) : (
          <button
            onClick={() => setIsAddingWidget(true)}
            className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors flex flex-col items-center justify-center min-h-[120px]"
          >
            <Plus size={24} className="mb-2" />
            Add Widget
          </button>
        )}
      </div>
    </div>
  );
};

export default Category;