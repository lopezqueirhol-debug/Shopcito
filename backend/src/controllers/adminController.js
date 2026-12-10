const Product = require('../models/Product');
const { formatAdminSummary } = require('../views/adminView');

const getAdminSummary = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    res.json(
      formatAdminSummary({
        totalProducts,
      })
    );
  } catch (error) {
    next(error);
  }
};

module.exports = { getAdminSummary };
