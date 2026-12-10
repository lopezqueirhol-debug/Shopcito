import { api } from './api';

export const createOrder = (items) =>
  api('/pedidos', {
    method: 'POST',
    body: JSON.stringify({
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
    }),
  });

export const getMyOrders = () => api('/pedidos/mis-pedidos');
