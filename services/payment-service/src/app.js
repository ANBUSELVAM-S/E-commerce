const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const paymentRoutes = require('./modules/payment/payment.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

app.use(helmet());
app.use(cors());

// Webhooks often need raw bodies for signature verification (e.g. Stripe)
// We handle this inside specific route mappings, so standard JSON parser comes after
app.use((req, res, next) => {
  if (req.originalUrl === '/api/v1/payments/webhooks/stripe') {
    next();
  } else {
    express.json({ limit: '5mb' })(req, res, next);
  }
});
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: { service: 'payment-service', status: 'UP', timestamp: new Date().toISOString() },
  });
});

app.use('/api/v1/payments', paymentRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: `Route ${req.method} ${req.originalUrl} not found` },
  });
});

app.use(errorMiddleware);

module.exports = app;
