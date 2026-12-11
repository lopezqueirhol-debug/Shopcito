const ORDER_STATUS_META = {
  pendiente: {
    label: 'Pendiente',
    modifier: 'pending',
  },
  enviado: {
    label: 'Enviado',
    modifier: 'shipped',
  },
  entregado: {
    label: 'Entregado',
    modifier: 'delivered',
  },
  cancelado: {
    label: 'Cancelado',
    modifier: 'cancelled',
  },
};

export const getOrderStatusMeta = (status) => {
  if (typeof status === 'string' && ORDER_STATUS_META[status]) {
    return ORDER_STATUS_META[status];
  }
  return {
    label: typeof status === 'string' && status.trim() ? status : 'Desconocido',
    modifier: 'default',
  };
};
