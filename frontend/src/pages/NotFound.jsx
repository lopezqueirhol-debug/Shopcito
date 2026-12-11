import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="not-found">
    <span className="not-found__code">404</span>
    <h1 className="not-found__title">Esta pagina no existe</h1>
    <p className="not-found__text">
      El enlace que seguiste no lleva a ninguna parte. Vuelve al catalogo para seguir comprando.
    </p>
    <Link to="/" className="button button--primary not-found__button">
      Ir al catalogo
    </Link>
  </main>
);

export default NotFound;
