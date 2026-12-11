// Se puede cambiar con VITE_API_URL en frontend/.env sin tocar el codigo
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const api = async (route, options = {}) => {
  const token = localStorage.getItem('token');
  const isFormData = options.body instanceof FormData;
  const response = await fetch(`${API_URL}${route}`, {
    ...options,
    headers: {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || 'Error en la peticion');
  }

  return data;
};
