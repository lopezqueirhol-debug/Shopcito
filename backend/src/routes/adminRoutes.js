const express = require('express');
const {
  getAdminSummary,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/adminController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');

const router = express.Router();

router.get('/resumen', auth, requireRole('admin'), getAdminSummary);
router.get('/pedidos', auth, requireRole('admin'), getAllOrders);
router.put('/pedidos/:id/estado', auth, requireRole('admin'), updateOrderStatus);

module.exports = router;
