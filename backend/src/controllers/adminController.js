const Product = require('../models/Product');
const Order = require('../models/Order');
const { formatAdminSummary } = require('../views/adminView');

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

module.exports = { getAdminSummary };
