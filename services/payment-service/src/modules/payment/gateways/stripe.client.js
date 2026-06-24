class StripeClient {
  async createPaymentIntent({ amount, currency, orderId }) {
    // Mocking Stripe integration
    return {
      id: `pi_${Math.random().toString(36).substring(2, 15)}`,
      client_secret: `seti_${Math.random().toString(36).substring(2, 15)}_secret`,
      amount,
      currency,
      metadata: { orderId },
    };
  }

  async refundPayment(transactionId, amount) {
    // Mocking Stripe refund
    return {
      id: `re_${Math.random().toString(36).substring(2, 15)}`,
      status: 'succeeded',
      amount,
    };
  }
}

module.exports = new StripeClient();
