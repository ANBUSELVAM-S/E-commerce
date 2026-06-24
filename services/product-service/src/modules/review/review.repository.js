const Review = require('./review.model');

class ReviewRepository {
  async create(data) {
    return await Review.create(data);
  }

  async findByProductId(productId, { limit = 10, skip = 0, sort = { createdAt: -1 } }) {
    return await Review.find({ productId }).sort(sort).skip(skip).limit(limit).lean();
  }

  async countByProductId(productId) {
    return await Review.countDocuments({ productId });
  }

  async getAverageRating(productId) {
    const result = await Review.aggregate([
      { $match: { productId } },
      {
        $group: {
          _id: '$productId',
          averageRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    if (result.length === 0) {
      return { averageRating: 0, totalReviews: 0 };
    }

    return {
      averageRating: Math.round(result[0].averageRating * 10) / 10,
      totalReviews: result[0].totalReviews,
    };
  }

  async findByUserAndProduct(userId, productId) {
    return await Review.findOne({ userId, productId });
  }
}

module.exports = new ReviewRepository();
