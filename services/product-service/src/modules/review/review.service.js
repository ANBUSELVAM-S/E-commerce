const reviewRepository = require('./review.repository');
const productRepository = require('../product/product.repository');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError, ConflictError } = require('../../common/errors');

class ReviewService {
  async createReview(productId, userId, data) {
    // Verify product exists
    const product = await productRepository.findById(productId);
    if (!product) {
      throw new NotFoundError(`Product with ID "${productId}" not found`);
    }

    // Check if user already reviewed this product
    const existingReview = await reviewRepository.findByUserAndProduct(userId, productId);
    if (existingReview) {
      throw new ConflictError('You have already reviewed this product');
    }

    const review = await reviewRepository.create({
      reviewId: uuidv4(),
      productId,
      userId,
      userName: data.userName,
      rating: data.rating,
      title: data.title,
      comment: data.comment,
    });

    // Recalculate and update product's average rating
    const { averageRating, totalReviews } = await reviewRepository.getAverageRating(productId);
    await productRepository.updateAverageRating(productId, averageRating, totalReviews);

    return review;
  }

  async getReviewsByProduct(productId, pagination = {}) {
    const product = await productRepository.findById(productId);
    if (!product) {
      throw new NotFoundError(`Product with ID "${productId}" not found`);
    }

    const limit = Number(pagination.limit) || 10;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      reviewRepository.findByProductId(productId, { limit, skip }),
      reviewRepository.countByProductId(productId),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

module.exports = new ReviewService();
