import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminOrders, isAuthError, updateAdminOrderStatus } from '../../services/adminService';
import { formatOrderCode, formatOrderDate } from '../../utils/formatOrder';
import { formatPrice } from '../../utils/formatPrice';
import { getOrderStatusMeta } from '../../utils/orderStatus';

const STATUS_FILTERS = [
  { key: 'todos', label: 'Todos' },
  { key: 'pendiente', label: 'Pendiente' },
  { key: 'enviado', label: 'Enviado' },
  { key: 'entregado', label: 'Entregado' },
  { key: 'cancelado', label: 'Cancelado' },
];

const ORDER_STATUSES = ['pendiente', 'enviado', 'entregado', 'cancelado'];

// Igual que en el backend, entregado y cancelado ya no cambian
const ALLOWED_TRANSITIONS = {
  pendiente: ['enviado', 'cancelado'],
  enviado: ['entregado', 'cancelado'],
};

const formatOrderItems = (items) =>
  items.map((item) => `${item.name} x${item.quantity}`).join(', ');

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [updatingId, setUpdatingId] = useState('');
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
      cancelado: list.filter((order) => order.status === 'cancelado').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    if (activeFilter === 'todos') return orders;
    return orders.filter((order) => order.status === activeFilter);
  }, [orders, activeFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    if (updatingId) return;
    // Cancelar devuelve el stock y no se puede deshacer
    if (
      nextStatus === 'cancelado' &&
      !window.confirm('¿Cancelar este pedido? No se puede deshacer.')
    ) {
      return;
    }
    setActionError('');
    setUpdatingId(orderId);
    try {
      const data = await updateAdminOrderStatus(orderId, nextStatus);
      if (data?.order) {
        setOrders((current) => current.map((order) => (order.id === orderId ? data.order : order)));
      }
    } catch (err) {
      if (isAuthError(err)) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login', { replace: true });
        return;
      }
      setActionError(err.message || 'No se pudo actualizar el estado del pedido');
    } finally {
      setUpdatingId('');
    }
  };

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

      {actionError && (
        <div className="admin-alert" role="alert">
          {actionError}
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
              {filteredOrders.map((order) => {
                const allowed = ALLOWED_TRANSITIONS[order.status] || [];
                const { modifier } = getOrderStatusMeta(order.status);
                return (
                  <tr key={order.id}>
                    <td>
                      <strong>{formatOrderCode(order.id)}</strong>
                    </td>
                    <td>
                      <div>{order.user?.name || 'Cliente'}</div>
                      <div className="admin-muted">{order.user?.email || ''}</div>
                    </td>
                    <td>{formatOrderDate(order.date)}</td>
                    <td className="admin-order-items">{formatOrderItems(order.items)}</td>
                    <td>
                      <strong>{formatPrice(order.total)}</strong>
                    </td>
                    <td>
                      <select
                        className={`admin-status-select admin-badge--${modifier}`}
                        aria-label={`Estado del pedido ${formatOrderCode(order.id)}`}
                        value={order.status}
                        disabled={allowed.length === 0 || Boolean(updatingId)}
                        onChange={(event) => handleStatusChange(order.id, event.target.value)}
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option
                            key={status}
                            value={status}
                            disabled={status !== order.status && !allowed.includes(status)}
                          >
                            {getOrderStatusMeta(status).label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AdminOrders;
