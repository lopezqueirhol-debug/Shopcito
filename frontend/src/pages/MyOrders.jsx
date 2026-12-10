import { useEffect, useState } from 'react';
import { getMyOrders } from '../services/orderService';

const MyOrders = () => {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    getMyOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(Array.isArray(data.orders) ? data.orders : []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'No se pudieron cargar tus pedidos');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const loading = orders === null && !error;

  return (
    <section className="my-orders-page">
      <div className="my-orders-page__container">
        <header className="my-orders-page__header">
          <h1 className="my-orders-page__title">Mis pedidos</h1>
          <p className="my-orders-page__subtitle">Historial de tus compras y su estado.</p>
        </header>

        {loading && <p className="my-orders-page__status">Cargando tus pedidos...</p>}
      </div>
    </section>
  );
};

export default MyOrders;
