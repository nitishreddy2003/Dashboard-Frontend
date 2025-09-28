export const generateUniqueId = (prefix = 'widget') => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const formatWidgetData = (widget) => {
  return {
    ...widget,
    name: widget.name.trim(),
    text: widget.text.trim(),
    createdAt: new Date().toISOString()
  };
};