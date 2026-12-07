const notImplemented = (req, res) => {
  res.status(501).json({ message: 'No implementado' });
};

module.exports = {
  createOrder: notImplemented,
  getMyOrders: notImplemented,
  getAllOrders: notImplemented,
  updateStatus: notImplemented,
};
