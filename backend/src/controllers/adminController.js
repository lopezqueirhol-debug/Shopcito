const Product = require('../models/Product');
const { formatAdminSummary } = require('../views/adminView');

const getAdminSummary = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    res.json(
      formatAdminSummary({
        totalProducts,
        totalOrders: 0,
        pendingOrders: 0,
      })
    );
  } catch (error) {
    next(error);
  }
};

module.exports = { getAdminSummary };
