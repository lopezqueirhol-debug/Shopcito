const express = require('express');
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');

const router = express.Router();

router.post('/', auth, requireRole('cliente'), createOrder);
router.get('/mis-pedidos', auth, requireRole('cliente'), getMyOrders);

module.exports = router;
