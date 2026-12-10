const dateFormatter = new Intl.DateTimeFormat('es-DO', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export const formatOrderDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }
  return dateFormatter.format(date);
};

export const formatOrderCode = (orderId) => {
  if (typeof orderId !== 'string' || !orderId.trim()) {
    return '#------';
  }
  return `#${orderId.trim().slice(-6).toUpperCase()}`;
};
