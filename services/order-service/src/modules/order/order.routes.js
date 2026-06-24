const express = require('express');
const orderController = require('./order.controller');
const validate = require('../../middleware/request-validator.middleware');
const { createOrderSchema, updateOrderStatusSchema } = require('./order.validation');

const router = express.Router();

/**
 * @route   POST /api/v1/orders
 * @desc    Create a new order
 * @access  Authenticated
 */
router.post('/', validate(createOrderSchema), orderController.create);

/**
 * @route   GET /api/v1/orders
 * @desc    Get all orders (admin)
 * @access  Admin
 */
router.get('/', orderController.getAll);

/**
 * @route   GET /api/v1/orders/user/:userId
 * @desc    Get all orders for a specific user
 * @access  Authenticated (Self or Admin)
 */
router.get('/user/:userId', orderController.getByUser);

/**
 * @route   GET /api/v1/orders/:orderId
 * @desc    Get order details
 * @access  Authenticated
 */
router.get('/:orderId', orderController.getById);

/**
 * @route   PATCH /api/v1/orders/:orderId/status
 * @desc    Update order status
 * @access  Admin or System
 */
router.patch('/:orderId/status', validate(updateOrderStatusSchema), orderController.updateStatus);

/**
 * @route   POST /api/v1/orders/:orderId/cancel
 * @desc    Cancel an order
 * @access  Authenticated (Self)
 */
router.post('/:orderId/cancel', orderController.cancelOrder);

module.exports = router;
