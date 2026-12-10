const express = require('express');
const { getAdminSummary } = require('../controllers/adminController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');

const router = express.Router();

router.get('/resumen', auth, requireRole('admin'), getAdminSummary);

module.exports = router;
