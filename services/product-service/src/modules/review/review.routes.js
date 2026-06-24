const express = require('express');
const reviewController = require('./review.controller');
const validate = require('../../middleware/request-validator.middleware');
const { createReviewSchema, listReviewsQuerySchema } = require('./review.validation');

const router = express.Router({ mergeParams: true });

/**
 * @route   POST /api/v1/products/:productId/reviews
 * @desc    Submit a review for a product
 * @access  Authenticated users
 */
router.post('/', validate(createReviewSchema), reviewController.create);

/**
 * @route   GET /api/v1/products/:productId/reviews
 * @desc    Get all reviews for a product
 * @access  Public
 */
router.get('/', validate(listReviewsQuerySchema, 'query'), reviewController.getByProduct);

module.exports = router;
