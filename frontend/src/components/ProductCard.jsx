import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { PRODUCT_CATEGORIES } from '../config/productCategories';

// Desde este stock se avisa cuantas unidades quedan
const LOW_STOCK_LIMIT = 10;

const getStockLabel = (stock) => {
  if (stock === 0) return 'Sin existencias';
  if (stock <= LOW_STOCK_LIMIT) return `Quedan ${stock}`;
  return 'Disponible';
};

const ProductCard = ({ product, onAddToCart }) => {
  const isOutOfStock = product.stock === 0;
  // Si la categoria no esta en la lista se muestra el valor tal cual
  const categoryLabel =
    PRODUCT_CATEGORIES.find((category) => category.value === product.category)?.label ??
    product.category;
  const detailPath = `/products/${product.id}`;

  return (
    <article className="product-card">
      {/* El enlace del nombre ya lleva al detalle, este solo es visual */}
      <Link to={detailPath} className="product-card__media" aria-hidden="true" tabIndex={-1}>
        <img
          className="product-card__image"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
        />
      </Link>
      <div className="product-card__body">
        <span className="product-card__category">{categoryLabel}</span>
        <Link to={detailPath} className="product-card__name">
          {product.name}
        </Link>
        <span className={`product-card__stock${isOutOfStock ? ' product-card__stock--out' : ''}`}>
          {getStockLabel(product.stock)}
        </span>
        <div className="product-card__footer">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {/* Queirhol conecta addToCart desde CartContext y lo pasa como onAddToCart */}
          <button
            type="button"
            className="product-card__button"
            disabled={isOutOfStock || !onAddToCart}
            onClick={() => onAddToCart(product)}
          >
            {isOutOfStock ? 'Agotado' : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
