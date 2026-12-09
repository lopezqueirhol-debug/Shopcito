const express = require('express');
const { getProducts, getProductById, createProduct } = require('../controllers/productController');
const { upload } = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

// Rutas de administracion, se protegen cuando llegue el middleware de auth
router.post('/', upload.single('image'), createProduct);
// router.post('/', protect, isAdmin, upload.single('image'), createProduct);

module.exports = router;
