class PaypalClient {
  async createOrder({ amount, currency, orderId }) {
    // Mocking PayPal integration
    return {
      id: `PAYID-${Math.random().toString(36).substring(2, 15)}`,
      status: 'CREATED',
      links: [
        { href: 'https://www.paypal.com/checkoutnow?token=mock_token', rel: 'approve' },
      ],
    };
  }

  async refundPayment(transactionId, amount) {
    // Mocking PayPal refund
    return {
      id: `RF-${Math.random().toString(36).substring(2, 15)}`,
      status: 'COMPLETED',
    };
  }
}

module.exports = new PaypalClient();
