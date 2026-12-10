import { api } from './api';

export const getProducts = ({ search, category } = {}) => {
  // Solo se envian los filtros con valor para no mandar parametros vacios
  const params = new URLSearchParams();
  if (search) params.set('buscar', search);
  if (category) params.set('categoria', category);

  const query = params.toString();
  return api(`/productos${query ? `?${query}` : ''}`);
};

export const getProductById = (id) => api(`/productos/${id}`);
