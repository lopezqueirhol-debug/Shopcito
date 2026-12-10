import { formatOrderCode, formatOrderDate } from '../utils/formatOrder';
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
    </article>
  );
};

export default OrderCard;
