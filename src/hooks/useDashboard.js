import { useDashboardContext } from '../store/context/DashboardContext';
import { addWidget, removeWidget, toggleWidgetInCategory } from '../store/actions/dashboardActions';

export const useDashboard = () => {
  const { state, dispatch } = useDashboardContext();

  const handleAddWidget = (categoryId, name, text) => {
    dispatch(addWidget(categoryId, name, text));
  };

  const handleRemoveWidget = (categoryId, widgetId) => {
    dispatch(removeWidget(categoryId, widgetId));
  };

  const handleToggleWidget = (categoryId, widgetId, checked) => {
    dispatch(toggleWidgetInCategory(categoryId, widgetId, checked));
  };

  return {
    state,
    handleAddWidget,
    handleRemoveWidget,
    handleToggleWidget
  };
};