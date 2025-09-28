import { DASHBOARD_ACTIONS } from './types';

export const addWidget = (categoryId, name, text) => ({
  type: DASHBOARD_ACTIONS.ADD_WIDGET,
  payload: { categoryId, name, text }
});

export const removeWidget = (categoryId, widgetId) => ({
  type: DASHBOARD_ACTIONS.REMOVE_WIDGET,
  payload: { categoryId, widgetId }
});

export const toggleWidgetInCategory = (categoryId, widgetId, checked) => ({
  type: DASHBOARD_ACTIONS.TOGGLE_WIDGET_IN_CATEGORY,
  payload: { categoryId, widgetId, checked }
});

export const updateWidget = (widgetId, updates) => ({
  type: DASHBOARD_ACTIONS.UPDATE_WIDGET,
  payload: { widgetId, updates }
});