const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAllProducts,
  getProductById,
  createProduct
} = require('../controllers/productController');

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', protect, createProduct);

module.exports = router;