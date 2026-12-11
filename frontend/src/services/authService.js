import { api } from './api';

const requestAuthApi = async (route, body) => {
  try {
    return await api(route, { method: 'POST', body: JSON.stringify(body) });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('No se pudo conectar con el servidor', { cause: error });
    }
    throw error;
  }
};

// Ambas rutas responden con { token, user }
export const loginUser = ({ email, password }) =>
  requestAuthApi('/auth/login', { email, password });

export const registerUser = ({ name, email, password }) =>
  requestAuthApi('/auth/registro', { name, email, password });
