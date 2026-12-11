import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import OrderCard from '../components/OrderCard';
import { useAuth } from '../context/useAuth';
import { getMyOrders, isSessionError } from '../services/orderService';
import '../styles/orderTheme.css';
import '../styles/myOrders.css';

const MISSING_SESSION_MESSAGE = 'Inicia sesion para ver tus pedidos';

const MyOrders = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState(null);
  const [requestError, setRequestError] = useState('');
  // Sin sesion no se pide nada y el aviso se deriva del contexto
  const error = isAuthenticated ? requestError : MISSING_SESSION_MESSAGE;

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let cancelled = false;

    getMyOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(Array.isArray(data.orders) ? data.orders : []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setRequestError(err.message || 'No se pudieron cargar tus pedidos');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const loading = orders === null && !error;
  const needsLogin = error === MISSING_SESSION_MESSAGE || isSessionError(error);

  return (
    <section className="my-orders-page">
      <div className="my-orders-page__container">
        <header className="my-orders-page__header">
          <h1 className="my-orders-page__title">Mis pedidos</h1>
          <p className="my-orders-page__subtitle">Historial de tus compras y su estado.</p>
        </header>

        {loading && <p className="my-orders-page__status">Cargando tus pedidos...</p>}

        {!loading && error && (
          <div className="my-orders-alert" role="alert">
            <p className="my-orders-alert__text">{error}</p>
            {needsLogin && (
              <Link to="/login" state={{ from: '/my-orders' }} className="my-orders-alert__cta">
                Iniciar sesion
              </Link>
            )}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="my-orders-empty">
            <h2 className="my-orders-empty__title">Aun no tienes pedidos</h2>
            <p className="my-orders-empty__text">
              Cuando confirmes una compra en el carrito, podras seguir su estado aqui.
            </p>
            <Link to="/" className="my-orders-empty__cta">
              Explorar catalogo
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="my-orders-list">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyOrders;
