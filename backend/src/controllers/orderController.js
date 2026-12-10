const orderService = require('../services/orderService');
const { formatOrder } = require('../views/orderView');

const notImplemented = (req, res) => {
  res.status(501).json({ message: 'No implementado' });
};

const createOrder = async (req, res) => {
  const { items } = req.body || {};
  const order = await orderService.createOrder(req.user.id, items);

  res.status(201).json({
    message: 'Pedido creado correctamente',
    order: formatOrder(order),
  });
};

module.exports = {
  createOrder,
  getMyOrders: notImplemented,
  getAllOrders: notImplemented,
  updateStatus: notImplemented,
};
