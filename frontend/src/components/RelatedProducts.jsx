import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import { formatPrice } from '../utils/formatPrice';

// Cantidad maxima de productos relacionados que se muestran
const RELATED_LIMIT = 4;

const RelatedProducts = ({ productId, category }) => {
  // Guarda la categoria de la respuesta para no mostrar productos de otra
  const [result, setResult] = useState({ category: null, products: [] });

  useEffect(() => {
    // Evita aplicar respuestas viejas si cambia el producto
    let ignore = false;

    getProducts({ category })
      .then((products) => {
        if (!ignore) setResult({ category, products });
      })
      // Los relacionados son opcionales, si falla simplemente no se muestran
      .catch(() => {
        if (!ignore) setResult({ category, products: [] });
      });

    return () => {
      ignore = true;
    };
  }, [category]);

  const related =
    result.category === category
      ? result.products.filter((product) => product.id !== productId).slice(0, RELATED_LIMIT)
      : [];

  if (related.length === 0) return null;

  return (
    <section className="related-products">
      <h2 className="related-products__title">Tambien te puede interesar</h2>
      <div className="related-products__grid">
        {related.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`} className="related-card">
            <img
              className="related-card__image"
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
            />
            <div className="related-card__body">
              <span className="related-card__name">{product.name}</span>
              <span className="related-card__price">{formatPrice(product.price)}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
