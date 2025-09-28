import React, { useState } from 'react';
import { useDashboard } from '../../hooks/useDashboard';
import Button from '../common/Button';
import Input from '../common/Input';

const AddWidgetForm = ({ categoryId, onCancel }) => {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const { handleAddWidget } = useDashboard();

  const handleSubmit = () => {
    if (name.trim() && text.trim()) {
      handleAddWidget(categoryId, name.trim(), text.trim());
      setName('');
      setText('');
      onCancel();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSubmit();
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="space-y-4">
        <Input
          label="Widget Name"
          value={name}
          onChange={setName}
          onKeyPress={handleKeyPress}
          placeholder="Enter widget name"
        />
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Widget Text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter widget text"
            rows={3}
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={handleSubmit}
            disabled={!name.trim() || !text.trim()}
            variant="primary"
          >
            Add Widget
          </Button>
          <Button onClick={onCancel} variant="secondary">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetForm;