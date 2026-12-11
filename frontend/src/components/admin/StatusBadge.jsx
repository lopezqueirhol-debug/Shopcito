import { getOrderStatusMeta } from '../../utils/orderStatus';

const StatusBadge = ({ status }) => {
  const { label, modifier } = getOrderStatusMeta(status);
  return <span className={`admin-badge admin-badge--${modifier}`}>{label}</span>;
};

export default StatusBadge;
