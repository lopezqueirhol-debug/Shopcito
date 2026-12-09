import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <article>
      <img src={product.image} alt={product.name} width="200" />
      <h2>{product.name}</h2>
      <p>${product.price}</p>
      <Link to={`/productos/${product._id}`}>Ver detalle</Link>
    </article>
  );
};

export default ProductCard;
