import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './authContext';
import { SESSION_EXPIRED_EVENT } from '../services/api';
import { loginUser, registerUser } from '../services/authService';

// Mismas claves que ya leen el carrito, los pedidos y el panel admin
const TOKEN_KEY = 'token';
const USER_KEY = 'user';

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    const user = raw ? JSON.parse(raw) : null;
    // Sin token el usuario guardado no sirve para nada
    return user && localStorage.getItem(TOKEN_KEY) ? user : null;
  } catch {
    return null;
  }
};

const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);

  const saveSession = ({ token, user: sessionUser }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);
    return sessionUser;
  };

  const login = async (credentials) => saveSession(await loginUser(credentials));

  const register = async (data) => saveSession(await registerUser(data));

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  useEffect(() => {
    // api.js avisa cuando el backend rechaza el token
    window.addEventListener(SESSION_EXPIRED_EVENT, logout);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, logout);
  }, [logout]);

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), isAdmin, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
