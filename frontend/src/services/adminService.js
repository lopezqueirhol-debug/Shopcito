import { api } from './api';

const requestAdminApi = async (route, options) => {
  try {
    return await api(route, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('No se pudo conectar con el servidor', { cause: error });
    }
    throw error;
  }
};

export const getAdminSummary = () => requestAdminApi('/admin/resumen');

export const getAdminOrders = () => requestAdminApi('/pedidos');

export const updateAdminOrderStatus = (orderId, status) =>
  requestAdminApi(`/pedidos/${orderId}/estado`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });

export const getAdminProducts = () => requestAdminApi('/productos');

export const isAuthError = (error) => {
  const message = typeof error === 'string' ? error : error?.message || '';
  return /^Token\b/i.test(message.trim());
};
