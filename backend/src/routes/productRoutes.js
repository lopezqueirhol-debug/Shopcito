const express = require('express');
const { getProducts, getProductById } = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

// POST, PUT y DELETE llegan en feat/products-admin-backend

module.exports = router;
