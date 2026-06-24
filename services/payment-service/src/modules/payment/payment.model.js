const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema(
  {
    paymentId: { type: String, required: true, unique: true, index: true },
    orderId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    gateway: { type: String, enum: ['STRIPE', 'RAZORPAY', 'PAYPAL'], required: true },
    transactionId: { type: String, index: true },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: 'USD' },
    paymentStatus: {
      type: String,
      enum: ['INITIATED', 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED'],
      default: 'INITIATED',
      index: true,
    },
    refundAmount: { type: Number, default: 0, min: 0 },
    gatewayResponse: { type: mongoose.Schema.Types.Mixed }, // Store dynamic responses from gateways
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', PaymentSchema);
