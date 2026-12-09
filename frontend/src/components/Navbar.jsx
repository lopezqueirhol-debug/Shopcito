import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Catalogo</Link>
      <Link to="/cart">Carrito</Link>
      <Link to="/my-orders">Mis pedidos</Link>
      <Link to="/login">Iniciar sesion</Link>
      <Link to="/admin">Administracion</Link>
    </nav>
  );
};

export default Navbar;
