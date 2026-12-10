const Product = require('../models/Product');
const Order = require('../models/Order');
const { ORDER_STATUSES } = require('../config/orderStatuses');
const {
  formatAdminSummary,
  formatAdminOrder,
  formatAdminOrders,
} = require('../views/adminView');

const getAdminSummary = async (req, res, next) => {
  try {
    const [totalProducts, totalOrders, pendingOrders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: 'pendiente' }),
    ]);
    res.json(
      formatAdminSummary({
        totalProducts,
        totalOrders,
        pendingOrders,
      })
    );
  } catch (error) {
    next(error);
  }
};

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(formatAdminOrders(orders));
  } catch (error) {
    next(error);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!ORDER_STATUSES.includes(status)) {
      return res.status(400).json({
        message: 'Estado de pedido invalido',
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({
        message: 'Pedido no encontrado',
      });
    }

    res.json(formatAdminOrder(order));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminSummary,
  getAllOrders,
  updateOrderStatus,
};
