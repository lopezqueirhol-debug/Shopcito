import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminOrders, getAdminSummary, isAuthError } from '../../services/adminService';

const AdminSummary = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    Promise.all([getAdminSummary(), getAdminOrders()])
      .then(([summaryData, ordersData]) => {
        if (cancelled) return;
        const orders = Array.isArray(ordersData?.orders) ? ordersData.orders : [];
        const pendingOrders = orders.filter((order) => order.status === 'pendiente').length;
        setSummary({
          totalProducts: summaryData?.totalProducts ?? 0,
          totalUsers: summaryData?.totalUsers ?? 0,
          totalOrders: orders.length,
          pendingOrders,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        if (isAuthError(err)) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login', { replace: true });
          return;
        }
        setError(err.message || 'No se pudo cargar el resumen');
      });

    return () => {
      cancelled = true;
    };
  }, [navigate]);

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
              <span className="admin-kpi-card__note">Catalogo registrado</span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Pedidos</span>
              <span className="admin-kpi-card__value">{summary.totalOrders}</span>
              <span className="admin-kpi-card__note">Historial total</span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Pendientes</span>
              <span className="admin-kpi-card__value">{summary.pendingOrders}</span>
              <span className="admin-kpi-card__note">Por despachar</span>
            </article>
            <article className="admin-kpi-card">
              <span className="admin-kpi-card__label">Usuarios</span>
              <span className="admin-kpi-card__value">{summary.totalUsers}</span>
              <span className="admin-kpi-card__note">Cuentas activas</span>
            </article>
          </div>

          <section className="admin-card">
            <h2 className="admin-section-title">Accesos rapidos</h2>
            <div className="admin-quick-links">
              <Link to="/admin/productos" className="admin-btn admin-btn--primary">
                Ver productos
              </Link>
              <Link to="/admin/pedidos" className="admin-btn admin-btn--secondary">
                Gestionar pedidos
              </Link>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default AdminSummary;
