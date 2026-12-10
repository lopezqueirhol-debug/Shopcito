const Product = require('../models/Product');
const User = require('../models/User');
const { formatAdminSummary } = require('../views/adminView');

const getAdminSummary = async (req, res) => {
  const [totalProducts, totalUsers] = await Promise.all([
    Product.countDocuments(),
    User.countDocuments(),
  ]);

  res.json(
    formatAdminSummary({
      totalProducts,
      totalUsers,
    })
  );
};

module.exports = { getAdminSummary };
