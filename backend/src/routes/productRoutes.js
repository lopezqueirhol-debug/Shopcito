const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { auth } = require('../middlewares/auth');
const { requireRole } = require('../middlewares/role');
const { upload } = require('../middlewares/uploadMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

// La auth va antes de multer para no guardar fotos de peticiones sin permiso
router.post('/', auth, requireRole('admin'), upload.single('image'), createProduct);
router.put('/:id', auth, requireRole('admin'), upload.single('image'), updateProduct);
router.delete('/:id', auth, requireRole('admin'), deleteProduct);

module.exports = router;
