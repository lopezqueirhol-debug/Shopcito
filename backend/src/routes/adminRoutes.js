const express = require('express');
const { getAdminSummary } = require('../controllers/adminController');
const { requireAdmin } = require('../middlewares/adminMiddleware');
const { verifyToken } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/resumen', verifyToken, requireAdmin, getAdminSummary);

module.exports = router;
