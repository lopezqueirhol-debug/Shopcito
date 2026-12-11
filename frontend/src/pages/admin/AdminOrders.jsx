import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '../../components/admin/StatusBadge';
import { getAdminOrders, isAuthError } from '../../services/adminService';
import { formatOrderCode, formatOrderDate } from '../../utils/formatOrder';
import { formatPrice } from '../../utils/formatPrice';

const STATUS_FILTERS = [
  { key: 'todos', label: 'Todos' },
  { key: 'pendiente', label: 'Pendiente' },
  { key: 'enviado', label: 'Enviado' },
  { key: 'entregado', label: 'Entregado' },
];

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('todos');

  useEffect(() => {
    let cancelled = false;

    getAdminOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(Array.isArray(data?.orders) ? data.orders : []);
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (isAuthError(err)) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login', { replace: true });
          return;
        }
        setError(err.message || 'No se pudieron cargar los pedidos');
      });

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const counts = useMemo(() => {
    const list = orders || [];
    return {
      todos: list.length,
      pendiente: list.filter((order) => order.status === 'pendiente').length,
      enviado: list.filter((order) => order.status === 'enviado').length,
      entregado: list.filter((order) => order.status === 'entregado').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    if (activeFilter === 'todos') return orders;
    return orders.filter((order) => order.status === activeFilter);
  }, [orders, activeFilter]);

  const loading = orders === null && !error;

  return (
    <>
      <header className="admin-header">
        <div className="admin-header__titles">
          <h1 className="admin-header__title">Pedidos</h1>
          <p className="admin-header__subtitle">Revisa los pedidos y cambia su estado.</p>
        </div>
      </header>

      <div className="admin-pills" role="group" aria-label="Filtrar pedidos por estado">
        {STATUS_FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={`admin-pill${activeFilter === filter.key ? ' admin-pill--active' : ''}`}
            onClick={() => setActiveFilter(filter.key)}
          >
            {filter.label} {counts[filter.key]}
          </button>
        ))}
      </div>

      {loading && <p className="admin-status-text">Cargando pedidos...</p>}

      {!loading && error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && filteredOrders.length === 0 && (
        <div className="admin-empty">No hay pedidos para mostrar en esta vista.</div>
      )}

      {!loading && !error && filteredOrders.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                <th>Fecha</th>
                <th>Productos</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>{formatOrderCode(order.id)}</strong>
                  </td>
                  <td>
                    <div>{order.user?.name || 'Cliente'}</div>
                    <div className="admin-muted">{order.user?.email || ''}</div>
                  </td>
                  <td>{formatOrderDate(order.date)}</td>
                  <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)} uds.</td>
                  <td>
                    <strong>{formatPrice(order.total)}</strong>
                  </td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AdminOrders;
