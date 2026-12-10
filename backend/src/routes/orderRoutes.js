const express = require('express');
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateStatus,
} = require('../controllers/orderController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');

const router = express.Router();

router.post('/', auth, requireRole('cliente'), createOrder);
router.get('/mis-pedidos', auth, requireRole('cliente'), getMyOrders);
router.get('/', auth, requireRole('admin'), getAllOrders);
router.put('/:id/estado', auth, requireRole('admin'), updateStatus);

module.exports = router;
