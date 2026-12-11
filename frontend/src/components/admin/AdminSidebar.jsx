import { Link, NavLink, useNavigate } from 'react-router-dom';

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const getNavLinkClass = ({ isActive }) =>
  `admin-sidebar__link${isActive ? ' admin-sidebar__link--active' : ''}`;

const AdminSidebar = () => {
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <Link to="/admin" className="admin-sidebar__logo">
          <span className="admin-sidebar__logo-mark" aria-hidden="true">
            S
          </span>
          <span className="admin-sidebar__logo-text">Shopcito</span>
        </Link>
        <span className="admin-sidebar__subtitle">Administracion</span>
      </div>

      <nav className="admin-sidebar__nav" aria-label="Administracion">
        <NavLink to="/admin" end className={getNavLinkClass}>
          Resumen
        </NavLink>
        <NavLink to="/admin/productos" className={getNavLinkClass}>
          Productos
        </NavLink>
        <NavLink to="/admin/pedidos" className={getNavLinkClass}>
          Pedidos
        </NavLink>
      </nav>

      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__user">
          <span className="admin-sidebar__user-name">{user?.name || 'Administrador'}</span>
          <span className="admin-sidebar__user-email">{user?.email || 'admin@shopcito.com'}</span>
        </div>
        <Link to="/" className="admin-sidebar__link">
          Ver tienda
        </Link>
        <button type="button" className="admin-sidebar__link" onClick={handleLogout}>
          Salir
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
