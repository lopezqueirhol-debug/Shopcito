import { formatOrderCode, formatOrderDate } from '../utils/formatOrder';
import { formatPrice } from '../utils/formatPrice';
import { getOrderStatusMeta } from '../utils/orderStatus';

const OrderCard = ({ order }) => {
  const code = formatOrderCode(order.id);
  const dateLabel = formatOrderDate(order.date);
  const statusMeta = getOrderStatusMeta(order.status);

  return (
    <article className="order-card">
      <header className="order-card__header">
        <div className="order-card__meta">
          <h2 className="order-card__code">Pedido {code}</h2>
          <time className="order-card__date" dateTime={order.date}>
            {dateLabel}
          </time>
        </div>
        <span className={`order-card__status order-card__status--${statusMeta.modifier}`}>
          {statusMeta.label}
        </span>
      </header>

      <ul className="order-card__items">
        {order.items.map((item) => {
          const subtotal = (Math.round(item.price * 100) * item.quantity) / 100;
          return (
            <li key={item.productId || item.name} className="order-card__item">
              <span className="order-card__item-name">
                {item.name} x{item.quantity}
              </span>
              <span className="order-card__item-price">{formatPrice(subtotal)}</span>
            </li>
          );
        })}
      </ul>

      <footer className="order-card__footer">
        <span className="order-card__total-label">Total</span>
        <strong className="order-card__total">{formatPrice(order.total)}</strong>
      </footer>
    </article>
  );
};

export default OrderCard;
