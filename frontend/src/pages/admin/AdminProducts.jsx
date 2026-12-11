import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import { PRODUCT_CATEGORIES } from '../../config/productCategories';
import { deleteProduct, getProducts } from '../../services/productService';
import { formatPrice } from '../../utils/formatPrice';

const getCategoryLabel = (value) =>
  PRODUCT_CATEGORIES.find((category) => category.value === value)?.label ?? value;

const AdminProducts = () => {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [deletingId, setDeletingId] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    let cancelled = false;

    getProducts()
      .then((data) => {
        if (!cancelled) setProducts(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'No se pudieron cargar los productos');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Se filtra en el navegador para conservar el total del catalogo en el encabezado
  const filteredProducts = useMemo(() => {
    const text = search.trim().toLowerCase();
    return (products || []).filter(
      (product) =>
        (!text || product.name.toLowerCase().includes(text)) &&
        (!category || product.category === category)
    );
  }, [products, search, category]);

  const handleDelete = async (product) => {
    if (deletingId) return;
    if (!window.confirm(`¿Eliminar ${product.name}? Esta accion no se puede deshacer.`)) return;

    setActionError('');
    setDeletingId(product.id);
    try {
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
    } catch (err) {
      setActionError(err.message || 'No se pudo eliminar el producto');
    } finally {
      setDeletingId('');
    }
  };

  const loading = products === null && !error;
  const total = products?.length ?? 0;

  return (
    <>
      <header className="admin-header">
        <div className="admin-header__titles">
          <h1 className="admin-header__title">Productos</h1>
          <p className="admin-header__subtitle">
            {loading
              ? 'Cargando catalogo...'
              : `${total} ${total === 1 ? 'producto' : 'productos'} en el catalogo.`}
          </p>
        </div>
        <Link to="/admin/productos/nuevo" className="admin-btn admin-btn--primary">
          <Icon name="plus" size={18} />
          Nuevo producto
        </Link>
      </header>

      <div className="admin-toolbar">
        <div className="admin-search">
          <Icon name="search" className="admin-search__icon" />
          <input
            type="search"
            className="admin-input admin-search__input"
            aria-label="Buscar producto"
            placeholder="Buscar producto"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <select
          className="admin-input admin-toolbar__select"
          aria-label="Filtrar por categoria"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">Todas las categorias</option>
          {PRODUCT_CATEGORIES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="admin-status-text">Cargando productos...</p>}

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

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="admin-empty">
          {total === 0
            ? 'No hay productos registrados todavia.'
            : 'Ningun producto coincide con la busqueda.'}
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table admin-table--products">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoria</th>
                <th className="admin-table__numeric">Precio</th>
                <th className="admin-table__numeric">Stock</th>
                <th className="admin-table__numeric">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img
                        className="admin-product-thumb"
                        src={product.imageUrl}
                        alt=""
                        loading="lazy"
                      />
                      <span className="admin-product-name">{product.name}</span>
                    </div>
                  </td>
                  <td>{getCategoryLabel(product.category)}</td>
                  <td className="admin-table__numeric">{formatPrice(product.price)}</td>
                  <td className="admin-table__numeric">
                    {product.stock === 0 ? (
                      <span className="admin-stock-out">0 · Agotado</span>
                    ) : (
                      product.stock
                    )}
                  </td>
                  <td className="admin-table__numeric">
                    <div className="admin-row-actions">
                      <Link
                        to={`/admin/productos/${product.id}/editar`}
                        className="admin-btn admin-btn--secondary"
                      >
                        <Icon name="edit" size={16} />
                        Editar
                      </Link>
                      <button
                        type="button"
                        className="admin-icon-btn admin-icon-btn--danger"
                        aria-label={`Eliminar ${product.name}`}
                        disabled={Boolean(deletingId)}
                        onClick={() => handleDelete(product)}
                      >
                        <Icon name="trash" size={18} />
                      </button>
                    </div>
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

export default AdminProducts;
