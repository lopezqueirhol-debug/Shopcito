import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import QuantitySelector from '../components/QuantitySelector';
import RelatedProducts from '../components/RelatedProducts';
import { PRODUCT_CATEGORIES } from '../config/productCategories';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import { getProductById } from '../services/productService';
import { formatPrice } from '../utils/formatPrice';

const ProductDetail = () => {
  const { id } = useParams();

  // Guarda el id de la ultima respuesta para derivar el estado de carga
  const [result, setResult] = useState({ id: null, product: null, error: '' });
  const isLoading = result.id !== id;

  useEffect(() => {
    // Evita aplicar respuestas viejas si el id cambia o el componente se desmonta
    let ignore = false;

    getProductById(id)
      .then((product) => {
        if (!ignore) setResult({ id, product, error: '' });
      })
      .catch((err) => {
        if (!ignore) setResult({ id, product: null, error: err.message });
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const renderContent = () => {
    if (isLoading) return <p className="product-detail__message">Cargando producto...</p>;
    if (result.error) {
      return (
        <p className="product-detail__message product-detail__message--error">{result.error}</p>
      );
    }
    return <ProductInfo key={result.product.id} product={result.product} />;
  };

  return (
    <main className="product-detail">
      <Link to="/" className="product-detail__back">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Volver al catalogo
      </Link>
      {renderContent()}
    </main>
  );
};

// Separado para reiniciar la cantidad al cambiar de producto
const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [addedQuantity, setAddedQuantity] = useState(0);
  const { addItem, items } = useCart();
  const { isAdmin } = useAuth();
  // Lo que ya esta en el carrito cuenta contra el stock disponible
  const inCart = items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const available = Math.max(product.stock - inCart, 0);
  const isOutOfStock = product.stock === 0;
  // Si la categoria no esta en la lista se muestra el valor tal cual
  const categoryLabel =
    PRODUCT_CATEGORIES.find((category) => category.value === product.category)?.label ??
    product.category;

  const handleAddToCart = () => {
    const amount = Math.min(quantity, available);
    addItem(product, amount);
    setAddedQuantity(amount);
    setQuantity(1);
  };

  return (
    <>
      <div className="product-detail__content">
        <div className="product-detail__media">
          <img className="product-detail__image" src={product.imageUrl} alt={product.name} />
        </div>
        <div className="product-detail__info">
          <span className="product-detail__category">{categoryLabel}</span>
          <h1 className="product-detail__name">{product.name}</h1>
          <span className="product-detail__price">{formatPrice(product.price)}</span>
          <p className="product-detail__description">{product.description}</p>
          <span className="product-detail__stock">
            {isOutOfStock ? 'Sin existencias' : `Disponible · ${product.stock} en existencia`}
          </span>
          {available > 0 && (
            <QuantitySelector
              value={Math.min(quantity, available)}
              max={available}
              onChange={setQuantity}
            />
          )}
          <div className="product-detail__actions">
            <button
              type="button"
              className="product-detail__button"
              disabled={isOutOfStock || isAdmin || available === 0}
              onClick={handleAddToCart}
            >
              {isOutOfStock ? 'Agotado' : 'Agregar al carrito'}
            </button>
            <Link to="/cart" className="product-detail__link">
              Ir al carrito
            </Link>
          </div>
          {addedQuantity > 0 && (
            <p className="product-detail__notice" role="status">
              {addedQuantity === 1
                ? 'Se agrego 1 unidad al carrito'
                : `Se agregaron ${addedQuantity} unidades al carrito`}
            </p>
          )}
          {!isOutOfStock && available === 0 && (
            <p className="product-detail__notice">Ya tienes todo el stock en tu carrito</p>
          )}
        </div>
      </div>
      <RelatedProducts productId={product.id} category={product.category} />
    </>
  );
};

export default ProductDetail;
