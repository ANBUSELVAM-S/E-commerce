require('dotenv').config();

module.exports = {
  port: parseInt(process.env.PORT, 10) || 8004,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_payments',
  orderServiceUrl: process.env.ORDER_SERVICE_URL || 'http://localhost:8003',
};
