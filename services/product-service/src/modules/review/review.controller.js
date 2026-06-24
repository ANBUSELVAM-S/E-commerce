const reviewService = require('./review.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

class ReviewController {
  async create(req, res, next) {
    try {
      const userId = req.headers['x-user-id'];
      const review = await reviewService.createReview(req.params.productId, userId, req.body);
      return new CreatedResponse('Review submitted successfully', review).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getByProduct(req, res, next) {
    try {
      const result = await reviewService.getReviewsByProduct(req.params.productId, req.query);
      return new SuccessResponse('Reviews fetched successfully', result.items, 200, {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      }).send(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ReviewController();
