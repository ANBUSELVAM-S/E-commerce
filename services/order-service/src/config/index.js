require('dotenv').config();

module.exports = {
  port: parseInt(process.env.PORT, 10) || 8003,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_orders',
};
