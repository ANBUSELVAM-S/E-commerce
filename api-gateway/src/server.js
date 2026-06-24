const app = require('./app');
const config = require('./config');
const { logger } = require('./middleware/logging.middleware');

const PORT = config.port;

app.listen(PORT, () => {
  logger.info(`🚀 API Gateway running on port ${PORT} in ${config.nodeEnv} mode`);
  logger.info('Service routes configured:');
  logger.info(`  /api/products/*   → ${config.services.product}`);
  logger.info(`  /api/categories/* → ${config.services.product}`);
  logger.info(`  /api/brands/*     → ${config.services.product}`);
  logger.info(`  /api/carts/*      → ${config.services.cart}`);
  logger.info(`  /api/orders/*     → ${config.services.order}`);
  logger.info(`  /api/payments/*   → ${config.services.payment}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', { promise, reason: reason?.message || reason });
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', { message: error.message, stack: error.stack });
  process.exit(1);
});
