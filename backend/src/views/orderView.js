const formatOrder = (order) => ({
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
});

const formatOrders = (orders) => orders.map(formatOrder);

module.exports = { formatOrder, formatOrders };
