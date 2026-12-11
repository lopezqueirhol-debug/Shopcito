import { api } from './api';

const requestProductsApi = async (route, options) => {
  try {
    return await api(route, options);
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

// Las rutas de escritura piden token de admin y van como multipart por la foto
export const createProduct = (formData) =>
  requestProductsApi('/productos', { method: 'POST', body: formData });

export const updateProduct = (id, formData) =>
  requestProductsApi(`/productos/${id}`, { method: 'PUT', body: formData });

export const deleteProduct = (id) => requestProductsApi(`/productos/${id}`, { method: 'DELETE' });
