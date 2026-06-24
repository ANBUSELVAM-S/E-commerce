const logger = require('../utils/logger');
const { AppError } = require('../common/errors');

// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  logger.error('Error caught by middleware:', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  if (err.name === 'ValidationError' && err.errors) {
    const details = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(422).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'Database validation failed', details },
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      error: { code: 'CONFLICT', message: `Duplicate value for field: ${field}` },
    });
  }

  if (err instanceof AppError) {
    const response = {
      success: false,
      error: { code: err.errorCode, message: err.message },
    };
    if (err.details) response.error.details = err.details;
    return res.status(err.statusCode).json(response);
  }

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message,
    },
  });
};

module.exports = errorMiddleware;
