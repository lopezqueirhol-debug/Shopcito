const API_URL = 'http://localhost:5000';

export const api = async (route, options = {}) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_URL}${route}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Error en la peticion');
  return data;
};
