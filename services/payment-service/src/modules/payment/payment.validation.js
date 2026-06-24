const Joi = require('joi');

const initiatePaymentSchema = Joi.object({
  orderId: Joi.string().required(),
  gateway: Joi.string().valid('STRIPE', 'RAZORPAY', 'PAYPAL').required(),
  amount: Joi.number().positive().required(),
  currency: Joi.string().length(3).default('USD'),
});

const verifyPaymentSchema = Joi.object({
  transactionId: Joi.string().optional(),
  gatewayResponse: Joi.object().optional(),
});

const refundPaymentSchema = Joi.object({
  amount: Joi.number().positive().required(),
});

module.exports = { initiatePaymentSchema, verifyPaymentSchema, refundPaymentSchema };
