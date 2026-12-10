const express = require('express');
const { getAdminSummary } = require('../controllers/adminController');
const { requireAdmin } = require('../middlewares/adminMiddleware');

const router = express.Router();

router.get('/resumen', requireAdmin, getAdminSummary);

module.exports = router;
