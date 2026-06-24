const { logger } = require('./logging.middleware');

/**
 * Global error handling middleware for the API Gateway.
 * Catches proxy errors, upstream timeouts, and unexpected failures.
 */
// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  logger.error('Gateway Error:', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  // Handle proxy connection errors
  if (err.code === 'ECONNREFUSED' || err.code === 'ECONNRESET') {
    return res.status(503).json({
      success: false,
      error: {
        code: 'SERVICE_UNAVAILABLE',
        message: 'The requested service is currently unavailable. Please try again later.',
      },
    });
  }

  // Handle timeout errors
  if (err.code === 'ETIMEDOUT' || err.code === 'ESOCKETTIMEDOUT') {
    return res.status(504).json({
      success: false,
      error: {
        code: 'GATEWAY_TIMEOUT',
        message: 'The upstream service did not respond in time.',
      },
    });
  }

  // Default gateway error
  const statusCode = err.statusCode || 502;
  res.status(statusCode).json({
    success: false,
    error: {
      code: 'BAD_GATEWAY',
      message: 'An error occurred while processing the request through the gateway.',
      ...(process.env.NODE_ENV === 'development' && { details: err.message }),
    },
  });
};

/**
 * 404 handler for unmatched routes.
 */
const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found.`,
    },
  });
};

module.exports = { errorMiddleware, notFoundMiddleware };
