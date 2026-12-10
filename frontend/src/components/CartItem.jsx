import { formatPrice } from '../utils/formatPrice';

const CartItem = ({ item }) => {
  return (
    <article className="cart-item">
      <div className="cart-item__media">
        {item.imageUrl ? (
          <img className="cart-item__image" src={item.imageUrl} alt={item.name} loading="lazy" />
        ) : (
          <div className="cart-item__placeholder" aria-hidden="true">
            {item.name.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>
      <div className="cart-item__info">
        <h2 className="cart-item__name">{item.name}</h2>
        <p className="cart-item__unit-price">{formatPrice(item.price)} c/u</p>
        <p className="cart-item__stock">Stock disponible: {item.stock}</p>
      </div>
    </article>
  );
};

export default CartItem;
