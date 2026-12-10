import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { PRODUCT_CATEGORIES } from '../config/productCategories';

const ProductCard = ({ product }) => {
  const isOutOfStock = product.stock === 0;
  // Si la categoria no esta en la lista se muestra el valor tal cual
  const categoryLabel =
    PRODUCT_CATEGORIES.find((category) => category.value === product.category)?.label ??
    product.category;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__link">
        <img
          className="product-card__image"
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
        />
        <div className="product-card__body">
          <span className="product-card__category">{categoryLabel}</span>
          <h2 className="product-card__name">{product.name}</h2>
          <p className="product-card__price">{formatPrice(product.price)}</p>
          {isOutOfStock && <span className="product-card__badge">Agotado</span>}
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
