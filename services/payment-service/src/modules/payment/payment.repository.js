const Payment = require('./payment.model');

class PaymentRepository {
  async create(data) {
    return await Payment.create(data);
  }

  async findByPaymentId(paymentId) {
    return await Payment.findOne({ paymentId });
  }

  async findByTransactionId(transactionId) {
    return await Payment.findOne({ transactionId });
  }

  async update(paymentId, updateData) {
    return await Payment.findOneAndUpdate(
      { paymentId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }
}

module.exports = new PaymentRepository();
