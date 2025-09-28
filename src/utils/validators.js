import { WIDGET_CONSTRAINTS } from './constants';

export const validateWidget = (name, text) => {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Widget name is required';
  } else if (name.trim().length < WIDGET_CONSTRAINTS.MIN_NAME_LENGTH) {
    errors.name = `Widget name must be at least ${WIDGET_CONSTRAINTS.MIN_NAME_LENGTH} characters`;
  } else if (name.length > WIDGET_CONSTRAINTS.MAX_NAME_LENGTH) {
    errors.name = `Widget name cannot exceed ${WIDGET_CONSTRAINTS.MAX_NAME_LENGTH} characters`;
  }

  if (!text.trim()) {
    errors.text = 'Widget text is required';
  } else if (text.length > WIDGET_CONSTRAINTS.MAX_TEXT_LENGTH) {
    errors.text = `Widget text cannot exceed ${WIDGET_CONSTRAINTS.MAX_TEXT_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};