const jwt = require('jsonwebtoken');
const config = require('../config');

/**
 * JWT Authentication Middleware for the API Gateway.
 * Verifies the Bearer token, decodes the payload, and injects
 * user context headers (x-user-id, x-user-role, x-user-email)
 * for downstream microservices.
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Missing or malformed Authorization header. Expected: Bearer <token>',
      },
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwtSecret);

    // Attach decoded user to the request object
    req.user = decoded;

    // Inject user context headers for downstream services
    req.headers['x-user-id'] = decoded.id;
    req.headers['x-user-role'] = decoded.role || 'USER';
    req.headers['x-user-email'] = decoded.email || '';

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: {
          code: 'TOKEN_EXPIRED',
          message: 'Access token has expired. Please refresh your token.',
        },
      });
    }

    return res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Invalid access token.',
      },
    });
  }
};

/**
 * Optional auth middleware — attaches user context if a valid token
 * is present, but does not reject the request if absent.
 */
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    req.headers['x-user-id'] = decoded.id;
    req.headers['x-user-role'] = decoded.role || 'USER';
    req.headers['x-user-email'] = decoded.email || '';
  } catch (_) {
    // Token invalid but we don't block the request
  }

  next();
};

/**
 * Role-based authorization middleware factory.
 * Usage: authorize('ADMIN', 'SUPER_ADMIN')
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to perform this action.',
        },
      });
    }
    next();
  };
};

module.exports = { authMiddleware, optionalAuth, authorize };
