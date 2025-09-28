import { DASHBOARD_ACTIONS } from '../actions/types';

export const dashboardReducer = (state, action) => {
  switch (action.type) {
    case DASHBOARD_ACTIONS.ADD_WIDGET:
      const newWidget = {
        id: `widget-${Date.now()}`,
        name: action.payload.name,
        text: action.payload.text
      };
      return {
        ...state,
        categories: {
          ...state.categories,
          [action.payload.categoryId]: {
            ...state.categories[action.payload.categoryId],
            widgets: {
              ...state.categories[action.payload.categoryId].widgets,
              [newWidget.id]: newWidget
            }
          }
        },
        allWidgets: {
          ...state.allWidgets,
          [newWidget.id]: newWidget
        }
      };
    
    case DASHBOARD_ACTIONS.REMOVE_WIDGET:
      const { categoryId, widgetId } = action.payload;
      const updatedWidgets = { ...state.categories[categoryId].widgets };
      delete updatedWidgets[widgetId];
      
      return {
        ...state,
        categories: {
          ...state.categories,
          [categoryId]: {
            ...state.categories[categoryId],
            widgets: updatedWidgets
          }
        }
      };
    
    case DASHBOARD_ACTIONS.TOGGLE_WIDGET_IN_CATEGORY:
      const { categoryId: catId, widgetId: wId, checked } = action.payload;
      if (checked) {
        return {
          ...state,
          categories: {
            ...state.categories,
            [catId]: {
              ...state.categories[catId],
              widgets: {
                ...state.categories[catId].widgets,
                [wId]: state.allWidgets[wId]
              }
            }
          }
        };
      } else {
        const updatedCategoryWidgets = { ...state.categories[catId].widgets };
        delete updatedCategoryWidgets[wId];
        return {
          ...state,
          categories: {
            ...state.categories,
            [catId]: {
              ...state.categories[catId],
              widgets: updatedCategoryWidgets
            }
          }
        };
      }
    
    default:
      return state;
  }
};