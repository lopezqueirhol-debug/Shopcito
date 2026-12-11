const formatOrder = (order) => {
  const formatted = {
    id: order._id.toString(),
    items: order.items.map((item) => ({
      productId: item.product.toString(),
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total: order.total,
    status: order.status,
    date: order.date,
  };

  if (order.user && typeof order.user === 'object' && order.user.name) {
    formatted.user = {
      id: order.user._id.toString(),
      name: order.user.name,
      email: order.user.email,
    };
  }

  return formatted;
};

const formatOrders = (orders) => orders.map(formatOrder);

module.exports = { formatOrder, formatOrders };
