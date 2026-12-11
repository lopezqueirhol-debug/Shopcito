import { NavLink, useNavigate } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import Icon from './Icon';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';

const getLinkClass = ({ isActive }) =>
  `site-header__link${isActive ? ' site-header__link--active' : ''}`;

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <BrandLogo />
        <nav className="site-header__nav" aria-label="Principal">
          <NavLink to="/" end className={getLinkClass}>
            Catalogo
          </NavLink>
          {/* El admin no compra, por eso no ve sus pedidos */}
          {!isAdmin && (
            <NavLink to="/my-orders" className={getLinkClass}>
              Mis pedidos
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={getLinkClass}>
              Administracion
            </NavLink>
          )}
        </nav>
        <div className="site-header__actions">
          {!isAdmin && (
            <NavLink
              to="/cart"
              className={(state) => `${getLinkClass(state)} site-header__link--strong`}
            >
              <Icon name="cart" />
              Carrito
              {itemCount > 0 && <span className="site-header__badge">{itemCount}</span>}
            </NavLink>
          )}
          {isAuthenticated ? (
            <>
              <span className="site-header__user">
                <Icon name="user" size={18} />
                {user.name}
              </span>
              <button
                type="button"
                className="site-header__link site-header__link--outlined"
                onClick={handleLogout}
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getLinkClass}>
                Iniciar sesion
              </NavLink>
              <NavLink
                to="/register"
                className={(state) => `${getLinkClass(state)} site-header__link--outlined`}
              >
                Crear cuenta
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
