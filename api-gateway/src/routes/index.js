const express = require('express');
const httpProxy = require('express-http-proxy');
const config = require('../config');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');

const router = express.Router();
const authRoutes = require('./auth');

/**
 * Helper: Creates a proxy middleware for a given downstream service URL.
 * Preserves the original path relative to the mount point.
 */
const createProxy = (serviceUrl, pathPrefix) => {
  return httpProxy(serviceUrl, {
    proxyReqPathResolver: (req) => {
      const resolvedPath = `${pathPrefix}${req.url}`;
      return resolvedPath;
    },
    proxyErrorHandler: (err, res, next) => {
      next(err);
    },
    timeout: 30000,
  });
};

// ─── Auth Service Routes ────────────────────────────────────────────────────
// Local mock auth route for generating JWTs. Requires JSON body parsing.
router.use('/auth', express.json(), authRoutes);

// ─── Product Service Routes ──────────────────────────────────────────────────
// Public: GET requests for browsing products, categories, brands
// Protected: POST/PUT/DELETE for managing catalog (admin)

router.use(
  '/products',
  (req, res, next) => {
    if (req.method === 'GET') {
      return optionalAuth(req, res, next);
    }
    return authMiddleware(req, res, next);
  },
  createProxy(config.services.product, '/api/v1/products')
);

router.use(
  '/categories',
  (req, res, next) => {
    if (req.method === 'GET') {
      return optionalAuth(req, res, next);
    }
    return authMiddleware(req, res, next);
  },
  createProxy(config.services.product, '/api/v1/categories')
);

router.use(
  '/brands',
  (req, res, next) => {
    if (req.method === 'GET') {
      return optionalAuth(req, res, next);
    }
    return authMiddleware(req, res, next);
  },
  createProxy(config.services.product, '/api/v1/brands')
);

// ─── Cart Service Routes ────────────────────────────────────────────────────
// All cart operations require authentication
router.use(
  '/carts',
  authMiddleware,
  createProxy(config.services.cart, '/api/v1/carts')
);

// ─── Order Service Routes ───────────────────────────────────────────────────
// All order operations require authentication
router.use(
  '/orders',
  authMiddleware,
  createProxy(config.services.order, '/api/v1/orders')
);

// ─── Payment Service Routes ─────────────────────────────────────────────────
// Webhooks are public (called by payment gateways)
router.use(
  '/payments/webhooks',
  createProxy(config.services.payment, '/api/v1/payments/webhooks')
);

// All other payment operations require authentication
router.use(
  '/payments',
  authMiddleware,
  createProxy(config.services.payment, '/api/v1/payments')
);

module.exports = router;
