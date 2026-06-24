class RazorpayClient {
  async createOrder({ amount, currency, orderId }) {
    // Mocking Razorpay integration
    return {
      id: `order_${Math.random().toString(36).substring(2, 15)}`,
      amount: amount * 100, // Razorpay uses smallest currency unit
      currency,
      receipt: orderId,
    };
  }

  async refundPayment(transactionId, amount) {
    // Mocking Razorpay refund
    return {
      id: `rfnd_${Math.random().toString(36).substring(2, 15)}`,
      status: 'processed',
      amount: amount * 100,
    };
  }
}

module.exports = new RazorpayClient();
