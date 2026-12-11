import { api } from './api';

const requestOrdersApi = async (route, options) => {
  try {
    return await api(route, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('No se pudo conectar con el servidor', { cause: error });
    }
    throw error;
  }
};

export const createOrder = (items) =>
  requestOrdersApi('/pedidos', {
    method: 'POST',
    body: JSON.stringify({
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
    }),
  });

export const getMyOrders = () => requestOrdersApi('/pedidos/mis-pedidos');

export const isSessionError = (error) => {
  const message = typeof error === 'string' ? error : error?.message || '';
  return /^Token\b/i.test(message.trim());
};
