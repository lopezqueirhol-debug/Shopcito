const express = require('express');
const { createOrder } = require('../controllers/orderController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');

const router = express.Router();

router.post('/', auth, requireRole('cliente'), createOrder);

module.exports = router;
