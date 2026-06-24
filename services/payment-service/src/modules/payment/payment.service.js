const paymentRepository = require('./payment.repository');
const stripeClient = require('./gateways/stripe.client');
const razorpayClient = require('./gateways/razorpay.client');
const paypalClient = require('./gateways/paypal.client');
const { v4: uuidv4 } = require('uuid');
const axios = require('axios');
const config = require('../../../config');
const { NotFoundError, BadRequestError } = require('../../../common/errors');
const logger = require('../../../utils/logger');

class PaymentService {
  async initiatePayment(userId, { orderId, gateway, amount, currency }) {
    const paymentId = uuidv4();
    let gatewayResponse = {};
    let transactionId = '';

    if (gateway === 'STRIPE') {
      const intent = await stripeClient.createPaymentIntent({ amount, currency, orderId });
      transactionId = intent.id;
      gatewayResponse = intent;
    } else if (gateway === 'RAZORPAY') {
      const order = await razorpayClient.createOrder({ amount, currency, orderId });
      transactionId = order.id;
      gatewayResponse = order;
    } else if (gateway === 'PAYPAL') {
      const order = await paypalClient.createOrder({ amount, currency, orderId });
      transactionId = order.id;
      gatewayResponse = order;
    }

    return await paymentRepository.create({
      paymentId,
      orderId,
      userId,
      gateway,
      transactionId,
      amount,
      currency,
      paymentStatus: 'INITIATED',
      gatewayResponse,
    });
  }

  async verifyPayment(paymentId, { transactionId, gatewayResponse }) {
    const payment = await paymentRepository.findByPaymentId(paymentId);
    if (!payment) {
      throw new NotFoundError('Payment session not found');
    }

    // In a real app, you would verify signatures or poll gateway status here
    // For this design, we simulate a successful verification
    payment.paymentStatus = 'SUCCESS';
    payment.gatewayResponse = { ...payment.gatewayResponse, verification: gatewayResponse };
    if (transactionId) payment.transactionId = transactionId;

    const updatedPayment = await paymentRepository.update(paymentId, payment);

    // Notify Order Service to update status to PAID/CONFIRMED
    try {
      await axios.patch(
        `${config.orderServiceUrl}/api/v1/orders/${payment.orderId}/status`,
        { status: 'CONFIRMED' },
        { headers: { 'x-user-id': payment.userId, 'x-user-role': 'SYSTEM' } }
      );
    } catch (err) {
      logger.error('Failed to notify Order Service of payment success', { error: err.message });
      // In production: Queue this update for retry or use an event broker
    }

    return updatedPayment;
  }

  async getPaymentById(paymentId) {
    const payment = await paymentRepository.findByPaymentId(paymentId);
    if (!payment) {
      throw new NotFoundError('Payment not found');
    }
    return payment;
  }

  async refundPayment(paymentId, amount) {
    const payment = await paymentRepository.findByPaymentId(paymentId);
    if (!payment) {
      throw new NotFoundError('Payment not found');
    }

    if (payment.paymentStatus !== 'SUCCESS') {
      throw new BadRequestError('Cannot refund non-successful payment');
    }

    let refundRes;
    if (payment.gateway === 'STRIPE') {
      refundRes = await stripeClient.refundPayment(payment.transactionId, amount);
    } else if (payment.gateway === 'RAZORPAY') {
      refundRes = await razorpayClient.refundPayment(payment.transactionId, amount);
    } else if (payment.gateway === 'PAYPAL') {
      refundRes = await paypalClient.refundPayment(payment.transactionId, amount);
    }

    payment.paymentStatus = 'REFUNDED';
    payment.refundAmount = amount;
    payment.gatewayResponse = { ...payment.gatewayResponse, refund: refundRes };

    const updatedPayment = await paymentRepository.update(paymentId, payment);
    
    // Notify Order Service of refund
    try {
      await axios.patch(
        `${config.orderServiceUrl}/api/v1/orders/${payment.orderId}/status`,
        { status: 'REFUNDED' },
        { headers: { 'x-user-id': payment.userId, 'x-user-role': 'SYSTEM' } }
      );
    } catch (err) {
      logger.error('Failed to notify Order Service of refund', { error: err.message });
    }

    return updatedPayment;
  }

  // Webhook handlers
  async handleStripeWebhook(event) {
    // Implement Stripe webhook verification & processing
    logger.info('Stripe webhook received', { event });
    return { received: true };
  }

  async handleRazorpayWebhook(event) {
    // Implement Razorpay webhook verification & processing
    logger.info('Razorpay webhook received', { event });
    return { received: true };
  }

  async handlePaypalWebhook(event) {
    // Implement PayPal webhook verification & processing
    logger.info('PayPal webhook received', { event });
    return { received: true };
  }
}

module.exports = new PaymentService();
