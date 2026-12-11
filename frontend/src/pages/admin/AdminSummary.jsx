import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../../components/admin/StatusBadge';
import { getAdminOrders } from '../../services/adminService';
import { getProducts } from '../../services/productService';
import { formatOrderCode, formatOrderDate } from '../../utils/formatOrder';
import { formatPrice } from '../../utils/formatPrice';

const RECENT_ORDERS_LIMIT = 4;
// Mismo limite que usa la tarjeta del catalogo para avisar que quedan pocas unidades
const LOW_STOCK_LIMIT = 10;

const shortDateFormatter = new Intl.DateTimeFormat('es-DO', { day: '2-digit', month: 'short' });

// Arma 05 nov como en el mockup sin el guion ni el punto que agrega Intl
const formatShortDate = (date) => {
  const parts = shortDateFormatter.formatToParts(new Date(date));
  const day = parts.find((part) => part.type === 'day')?.value;
  const month = parts.find((part) => part.type === 'month')?.value.replace('.', '');
  return `${day} ${month}`;
};

const buildSummary = (products, orders) => {
  // Los pedidos llegan del mas nuevo al mas viejo
  const oldestOrder = orders[orders.length - 1];
  return {
    totalProducts: products.length,
    outOfStock: products.filter((product) => product.stock === 0).length,
    totalOrders: orders.length,
    firstOrderDate: oldestOrder ? formatShortDate(oldestOrder.date) : '',
    pendingOrders: orders.filter((order) => order.status === 'pendiente').length,
    deliveredOrders: orders.filter((order) => order.status === 'entregado').length,
    recentOrders: orders.slice(0, RECENT_ORDERS_LIMIT),
    lowStock: products
      .filter((product) => product.stock <= LOW_STOCK_LIMIT)
      .sort((a, b) => a.stock - b.stock),
  };
};

const AdminSummary = () => {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    Promise.all([getProducts(), getAdminOrders()])
      .then(([products, ordersData]) => {
        if (cancelled) return;
        const orders = Array.isArray(ordersData?.orders) ? ordersData.orders : [];
        setSummary(buildSummary(Array.isArray(products) ? products : [], orders));
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'No se pudo cargar el resumen');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const loading = summary === null && !error;

  return (
    <>
      <header className="admin-header">
        <div className="admin-header__titles">
          <h1 className="admin-header__title">Resumen</h1>
          <p className="admin-header__subtitle">Estado general de la tienda.</p>
        </div>
      </header>

      {loading && <p className="admin-status-text">Cargando resumen...</p>}

      {!loading && error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="admin-kpi-grid">
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Productos</span>
              <span className="admin-kpi-card__value">{summary.totalProducts}</span>
              <span className="admin-kpi-card__note">{summary.outOfStock} sin existencias</span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Pedidos</span>
              <span className="admin-kpi-card__value">{summary.totalOrders}</span>
              <span className="admin-kpi-card__note">
                {summary.firstOrderDate ? `Desde el ${summary.firstOrderDate}` : 'Sin pedidos aun'}
              </span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Pendientes</span>
              <span className="admin-kpi-card__value">{summary.pendingOrders}</span>
              <span className="admin-kpi-card__note">Por enviar</span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Entregados</span>
              <span className="admin-kpi-card__value">{summary.deliveredOrders}</span>
              <span className="admin-kpi-card__note">Completados</span>
            </article>
          </div>

          <div className="admin-summary-grid">
            <section className="admin-card">
              <div className="admin-card__header">
                <h2 className="admin-section-title">Pedidos recientes</h2>
                <Link to="/admin/pedidos" className="admin-card__link">
                  Ver todos
                </Link>
              </div>
              {summary.recentOrders.length === 0 ? (
                <p className="admin-muted">Todavia no hay pedidos.</p>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Pedido</th>
                        <th>Cliente</th>
                        <th>Fecha</th>
                        <th className="admin-table__numeric">Total</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summary.recentOrders.map((order) => (
                        <tr key={order.id}>
                          <td>
                            <strong>{formatOrderCode(order.id)}</strong>
                          </td>
                          <td>{order.user?.name || 'Cliente'}</td>
                          <td>{formatOrderDate(order.date)}</td>
                          <td className="admin-table__numeric">{formatPrice(order.total)}</td>
                          <td>
                            <StatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="admin-card">
              <div className="admin-card__header">
                <h2 className="admin-section-title">Poco stock</h2>
              </div>
              {summary.lowStock.length === 0 ? (
                <p className="admin-muted">Todos los productos tienen stock suficiente.</p>
              ) : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th className="admin-table__numeric">Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.lowStock.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <Link
                            to={`/admin/productos/${product.id}/editar`}
                            className="admin-card__link"
                          >
                            {product.name}
                          </Link>
                        </td>
                        <td className="admin-table__numeric">
                          {product.stock === 0 ? (
                            <span className="admin-stock-out">0 · Agotado</span>
                          ) : (
                            product.stock
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </div>
        </>
      )}
    </>
  );
};

export default AdminSummary;
