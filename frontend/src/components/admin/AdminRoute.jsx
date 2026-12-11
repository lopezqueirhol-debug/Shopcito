import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const AdminRoute = ({ children }) => {
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();

  // Guarda la ruta para volver al panel despues de iniciar sesion
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
