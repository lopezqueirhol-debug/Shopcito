const formatAdminSummary = (summary) => ({
  totalProducts: summary.totalProducts || 0,
  totalOrders: summary.totalOrders || 0,
  pendingOrders: summary.pendingOrders || 0,
});

module.exports = { formatAdminSummary };
