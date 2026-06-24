const paymentService = require('./payment.service');
const { SuccessResponse, CreatedResponse } = require('../../../common/response');

class PaymentController {
  async initiate(req, res, next) {
    try {
      const userId = req.headers['x-user-id'];
      const payment = await paymentService.initiatePayment(userId, req.body);
      return new CreatedResponse('Payment initiated', payment).send(res);
    } catch (error) {
      next(error);
    }
  }

  async verify(req, res, next) {
    try {
      const payment = await paymentService.verifyPayment(req.body.paymentId, req.body);
      return new SuccessResponse('Payment verified', payment).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const payment = await paymentService.getPaymentById(req.params.paymentId);
      return new SuccessResponse('Payment retrieved', payment).send(res);
    } catch (error) {
      next(error);
    }
  }

  async refund(req, res, next) {
    try {
      const payment = await paymentService.refundPayment(req.params.paymentId, req.body.amount);
      return new SuccessResponse('Payment refunded', payment).send(res);
    } catch (error) {
      next(error);
    }
  }

  async stripeWebhook(req, res, next) {
    try {
      const result = await paymentService.handleStripeWebhook(req.body);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async razorpayWebhook(req, res, next) {
    try {
      const result = await paymentService.handleRazorpayWebhook(req.body);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async paypalWebhook(req, res, next) {
    try {
      const result = await paymentService.handlePaypalWebhook(req.body);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PaymentController();
