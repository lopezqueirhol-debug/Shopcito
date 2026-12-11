import { Link } from 'react-router-dom';
import { formatOrderCode } from '../utils/formatOrder';
import { formatPrice } from '../utils/formatPrice';
import '../styles/orderTheme.css';
import '../styles/orderConfirmation.css';

const OrderConfirmation = ({ order }) => {
  const code = formatOrderCode(order.id);

  return (
    <section className="order-confirmation" aria-labelledby="order-confirmation-title">
      <div className="order-confirmation__card">
        <div className="order-confirmation__badge" aria-hidden="true">
          ✓
        </div>
        <h1 id="order-confirmation-title" className="order-confirmation__title">
          Pedido realizado
        </h1>
        <p className="order-confirmation__message">
          Tu pedido <strong>{code}</strong> fue registrado y esta pendiente de envio.
        </p>

        <ul className="order-confirmation__items">
          {order.items.map((item) => {
            const subtotal = (Math.round(item.price * 100) * item.quantity) / 100;
            return (
              <li key={item.productId || item.name} className="order-confirmation__item">
                <span>
                  {item.name} x{item.quantity}
                </span>
                <span>{formatPrice(subtotal)}</span>
              </li>
            );
          })}
        </ul>

        <div className="order-confirmation__total">
          <span>Total</span>
          <strong>{formatPrice(order.total)}</strong>
        </div>

        <div className="order-confirmation__actions">
          <Link to="/my-orders" className="order-confirmation__primary">
            Ver mis pedidos
          </Link>
          <Link to="/" className="order-confirmation__secondary">
            Seguir comprando
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OrderConfirmation;
