const express = require('express');
const paymentController = require('./payment.controller');
const validate = require('../../../middleware/request-validator.middleware');
const { initiatePaymentSchema, verifyPaymentSchema, refundPaymentSchema } = require('./payment.validation');

const router = express.Router();

// ─── Webhooks (Public) ───────────────────────────────────────────────────────
// Webhooks are usually public and verified via signature headers
router.post('/webhooks/stripe', express.raw({ type: 'application/json' }), paymentController.stripeWebhook);
router.post('/webhooks/razorpay', paymentController.razorpayWebhook);
router.post('/webhooks/paypal', paymentController.paypalWebhook);

// ─── Protected API ───────────────────────────────────────────────────────────
/**
 * @route   POST /api/v1/payments/initiate
 * @desc    Initiate a new payment
 * @access  Authenticated
 */
router.post('/initiate', validate(initiatePaymentSchema), paymentController.initiate);

/**
 * @route   POST /api/v1/payments/verify
 * @desc    Verify payment after client-side success
 * @access  Authenticated
 */
router.post('/verify', validate(verifyPaymentSchema), paymentController.verify);

/**
 * @route   GET /api/v1/payments/:paymentId
 * @desc    Get payment status and details
 * @access  Authenticated
 */
router.get('/:paymentId', paymentController.getById);

/**
 * @route   POST /api/v1/payments/:paymentId/refund
 * @desc    Process refund for a successful payment
 * @access  Admin
 */
router.post('/:paymentId/refund', validate(refundPaymentSchema), paymentController.refund);

module.exports = router;
