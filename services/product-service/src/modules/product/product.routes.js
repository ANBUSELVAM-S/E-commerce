const express = require('express');
const productController = require('./product.controller');
const validate = require('../../middleware/request-validator.middleware');
const {
  createProductSchema,
  updateProductSchema,
  listProductsQuerySchema,
  searchQuerySchema,
} = require('./product.validation');

const router = express.Router();

/**
 * @route   GET /api/v1/products/search
 * @desc    Full-text search across products
 * @access  Public
 */
router.get('/search', validate(searchQuerySchema, 'query'), productController.search);

/**
 * @route   POST /api/v1/products
 * @desc    Create a new product
 * @access  Admin
 */
router.post('/', validate(createProductSchema), productController.create);

/**
 * @route   GET /api/v1/products
 * @desc    List products with filtering, pagination, sorting
 * @access  Public
 */
router.get('/', validate(listProductsQuerySchema, 'query'), productController.list);

/**
 * @route   GET /api/v1/products/:productId
 * @desc    Get a single product by ID
 * @access  Public
 */
router.get('/:productId', productController.getById);

/**
 * @route   PUT /api/v1/products/:productId
 * @desc    Update a product
 * @access  Admin
 */
router.put('/:productId', validate(updateProductSchema), productController.update);

/**
 * @route   DELETE /api/v1/products/:productId
 * @desc    Delete a product
 * @access  Admin
 */
router.delete('/:productId', productController.delete);

module.exports = router;
