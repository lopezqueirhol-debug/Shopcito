import { formatPrice } from '../utils/formatPrice';

const CartItem = ({ item, onUpdateQuantity, onRemove, disabled = false }) => {
  const canDecrease = !disabled && item.quantity > 1;
  const canIncrease = !disabled && item.quantity < item.stock;
  const subtotal = (Math.round(item.price * 100) * item.quantity) / 100;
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
      <div className="cart-item__controls">
        <div className="cart-item__stepper" role="group" aria-label={`Cantidad de ${item.name}`}>
          <button
            type="button"
            className="cart-item__step-btn"
            onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
            disabled={!canDecrease}
            aria-label={`Disminuir cantidad de ${item.name}`}
          >
            -
          </button>
          <span className="cart-item__qty" aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            className="cart-item__step-btn"
            onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
            disabled={!canIncrease}
            aria-label={`Aumentar cantidad de ${item.name}`}
          >
            +
          </button>
        </div>
      </div>
      <div className="cart-item__summary">
        <p className="cart-item__subtotal">{formatPrice(subtotal)}</p>
        <button
          type="button"
          className="cart-item__remove"
          onClick={() => onRemove(item.productId)}
          disabled={disabled}
          aria-label={`Quitar ${item.name} del carrito`}
        >
          Quitar
        </button>
      </div>
    </article>
  );
};

export default CartItem;
