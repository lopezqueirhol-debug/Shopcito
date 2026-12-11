import { NavLink, useNavigate } from 'react-router-dom';
import BrandLogo from '../BrandLogo';
import Icon from '../Icon';
import { useAuth } from '../../context/useAuth';

const getNavLinkClass = ({ isActive }) =>
  `admin-sidebar__link${isActive ? ' admin-sidebar__link--active' : ''}`;

const AdminSidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <BrandLogo to="/admin" variant="light" />
        <span className="admin-sidebar__subtitle">Administracion</span>
      </div>

      <nav className="admin-sidebar__nav" aria-label="Administracion">
        <NavLink to="/admin" end className={getNavLinkClass}>
          <Icon name="grid" />
          Resumen
        </NavLink>
        <NavLink to="/admin/productos" className={getNavLinkClass}>
          <Icon name="box" />
          Productos
        </NavLink>
        <NavLink to="/admin/pedidos" className={getNavLinkClass}>
          <Icon name="cart" />
          Pedidos
        </NavLink>
      </nav>

      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__user">
          <span className="admin-sidebar__user-name">{user?.name}</span>
          <span className="admin-sidebar__user-email">{user?.email}</span>
        </div>
        <NavLink to="/" className="admin-sidebar__link">
          <Icon name="store" />
          Ver tienda
        </NavLink>
        <button type="button" className="admin-sidebar__link" onClick={handleLogout}>
          <Icon name="logout" />
          Salir
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
