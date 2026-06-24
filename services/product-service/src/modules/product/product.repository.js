const Product = require('./product.model');

/**
 * Product Repository — encapsulates all direct Mongoose interactions.
 */
class ProductRepository {
  async create(data) {
    return await Product.create(data);
  }

  async findById(productId) {
    return await Product.findOne({ productId });
  }

  async findBySku(sku) {
    return await Product.findOne({ sku });
  }

  async findBySlug(slug) {
    return await Product.findOne({ slug });
  }

  async update(productId, updateData) {
    return await Product.findOneAndUpdate(
      { productId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(productId) {
    return await Product.findOneAndDelete({ productId });
  }

  async findAll({ query = {}, limit = 10, skip = 0, sort = { createdAt: -1 } }) {
    return await Product.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async count(query = {}) {
    return await Product.countDocuments(query);
  }

  async updateAverageRating(productId, averageRating, totalReviews) {
    return await Product.findOneAndUpdate(
      { productId },
      { $set: { averageRating, totalReviews } },
      { new: true }
    );
  }

  async textSearch(searchText, { limit = 10, skip = 0 }) {
    return await Product.find(
      { $text: { $search: searchText } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async countTextSearch(searchText) {
    return await Product.countDocuments({ $text: { $search: searchText } });
  }
}

module.exports = new ProductRepository();
