import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';

const CartSummary = ({ itemCount, total, onConfirm, submitting = false }) => {
  return (
    <aside className="cart-summary" aria-label="Resumen del pedido">
      <h2 className="cart-summary__title">Resumen del pedido</h2>
      <dl className="cart-summary__rows">
        <div className="cart-summary__row">
          <dt>Articulos</dt>
          <dd>{itemCount}</dd>
        </div>
        <div className="cart-summary__row cart-summary__row--total">
          <dt>Total estimado</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <p className="cart-summary__note">
        El precio final se verifica con el servidor al confirmar.
      </p>
      <div className="cart-summary__actions">
        <button
          type="button"
          className="cart-summary__confirm"
          onClick={onConfirm}
          disabled={submitting}
        >
          {submitting ? 'Procesando pedido...' : 'Confirmar pedido'}
        </button>
        <Link to="/" className="cart-summary__continue">
          Seguir comprando
        </Link>
      </div>
    </aside>
  );
};

export default CartSummary;
