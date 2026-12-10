const orderService = require('../services/orderService');
const { formatOrder, formatOrders } = require('../views/orderView');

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

const getMyOrders = async (req, res) => {
  const orders = await orderService.listUserOrders(req.user.id);
  res.json({ orders: formatOrders(orders) });
};

const getAllOrders = async (req, res) => {
  const orders = await orderService.listAllOrders();
  res.json({ orders: formatOrders(orders) });
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateStatus: notImplemented,
};
