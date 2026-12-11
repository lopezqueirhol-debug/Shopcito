import { api } from './api';

const requestProductsApi = async (route) => {
  try {
    return await api(route);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('No se pudo conectar con el servidor', { cause: error });
    }
    throw error;
  }
};

export const getProducts = ({ search, category } = {}) => {
  // Solo se envian los filtros con valor para no mandar parametros vacios
  const params = new URLSearchParams();
  if (search) params.set('buscar', search);
  if (category) params.set('categoria', category);

  const query = params.toString();
  return requestProductsApi(`/productos${query ? `?${query}` : ''}`);
};

export const getProductById = (id) => requestProductsApi(`/productos/${id}`);
