const express = require('express');
const {
  getAdminSummary,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/adminController');
const { requireAdmin } = require('../middlewares/adminMiddleware');
const { verifyToken } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/resumen', verifyToken, requireAdmin, getAdminSummary);
router.get('/pedidos', verifyToken, requireAdmin, getAllOrders);
router.put('/pedidos/:id/estado', verifyToken, requireAdmin, updateOrderStatus);

module.exports = router;
