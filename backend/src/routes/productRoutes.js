const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} =require('../controllers/productController');
const { upload } = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

// Rutas de administracion, se protegen cuando llegue el middleware de auth
router.post('/', upload.single('image'), createProduct);
// router.post('/', protect, isAdmin, upload.single('image'), createProduct);
router.put('/:id', upload.single('image'), updateProduct);
// router.put('/:id', protect, isAdmin, upload.single('image'), updateProduct);
router.delete('/:id', deleteProduct);
// router.delete('/:id', protect, isAdmin, deleteProduct);

module.exports = router;
