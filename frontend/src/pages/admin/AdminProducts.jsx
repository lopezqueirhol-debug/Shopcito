import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminProducts, isAuthError } from '../../services/adminService';
import { formatPrice } from '../../utils/formatPrice';

const AdminProducts = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    getAdminProducts()
      .then((data) => {
        if (!cancelled) {
          setProducts(Array.isArray(data) ? data : []);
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
        setError(err.message || 'No se pudieron cargar los productos');
      });

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const loading = products === null && !error;

  return (
    <>
      <header className="admin-header">
        <div className="admin-header__titles">
          <h1 className="admin-header__title">Productos</h1>
          <p className="admin-header__subtitle">Listado general del catalogo de la tienda.</p>
        </div>
      </header>

      {loading && <p className="admin-status-text">Cargando productos...</p>}

      {!loading && error && (
        <div className="admin-alert" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="admin-empty">No hay productos registrados todavia.</div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoria</th>
                <th>Precio</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-cell">
                      {product.imageUrl ? (
                        <img
                          className="admin-product-thumb"
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="admin-product-thumb admin-product-thumb--placeholder"
                          aria-hidden="true"
                        >
                          {product.name.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="admin-product-name">{product.name}</p>
                        <p className="admin-product-desc">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>
                    <strong>{formatPrice(product.price)}</strong>
                  </td>
                  <td>{product.stock} uds.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AdminProducts;
