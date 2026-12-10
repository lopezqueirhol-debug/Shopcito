const formatAdminSummary = (summary) => ({
  totalProducts: summary.totalProducts || 0,
  totalOrders: summary.totalOrders || 0,
  pendingOrders: summary.pendingOrders || 0,
});

const formatAdminOrder = (order) => ({
  id: order._id,
  user: order.user,
  items: order.items,
  total: order.total,
  status: order.status,
  createdAt: order.createdAt,
});

const formatAdminOrders = (orders) => orders.map(formatAdminOrder);

module.exports = {
  formatAdminSummary,
  formatAdminOrder,
  formatAdminOrders,
};
