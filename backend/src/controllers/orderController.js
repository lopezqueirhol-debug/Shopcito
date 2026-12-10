const orderService = require('../services/orderService');
const { formatOrder, formatOrders } = require('../views/orderView');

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

const updateStatus = async (req, res) => {
  const { status } = req.body || {};
  const order = await orderService.updateOrderStatus(req.params.id, status);

  res.json({
    message: 'Estado del pedido actualizado',
    order: formatOrder(order),
  });
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateStatus,
};
