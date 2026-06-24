const express = require('express');
const cartController = require('./cart.controller');
const validate = require('../../middleware/request-validator.middleware');
const { addItemSchema, updateItemSchema } = require('./cart.validation');

const router = express.Router();

/**
 * @route   POST /api/v1/carts
 * @desc    Create or retrieve cart for authenticated user
 * @access  Authenticated
 */
router.post('/', cartController.createCart);

/**
 * @route   GET /api/v1/carts/:cartId
 * @desc    Get cart by ID
 * @access  Authenticated
 */
router.get('/:cartId', cartController.getCart);

/**
 * @route   POST /api/v1/carts/:cartId/items
 * @desc    Add item to cart
 * @access  Authenticated
 */
router.post('/:cartId/items', validate(addItemSchema), cartController.addItem);

/**
 * @route   PUT /api/v1/carts/:cartId/items/:itemId
 * @desc    Update item quantity in cart
 * @access  Authenticated
 */
router.put('/:cartId/items/:itemId', validate(updateItemSchema), cartController.updateItem);

/**
 * @route   DELETE /api/v1/carts/:cartId/items/:itemId
 * @desc    Remove item from cart
 * @access  Authenticated
 */
router.delete('/:cartId/items/:itemId', cartController.removeItem);

/**
 * @route   DELETE /api/v1/carts/:cartId
 * @desc    Delete cart
 * @access  Authenticated
 */
router.delete('/:cartId', cartController.deleteCart);

module.exports = router;
