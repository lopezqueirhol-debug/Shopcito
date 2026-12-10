import { api } from './api';

export const createOrder = (items) =>
  api('/pedidos', {
    method: 'POST',
    body: JSON.stringify({
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
    }),
  });
