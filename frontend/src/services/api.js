// Se puede cambiar con VITE_API_URL en frontend/.env sin tocar el codigo
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Evento que escucha AuthProvider para cerrar la sesion cuando el token deja de servir
export const SESSION_EXPIRED_EVENT = 'shopcito:session-expired';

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
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // Una respuesta que no es JSON se trata como error generico
  }

  if (!response.ok) {
    // Solo un 401 con token enviado significa que la sesion vencio
    if (response.status === 401 && token) {
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
    throw new Error(data?.message || 'Error en la peticion');
  }

  return data;
};
