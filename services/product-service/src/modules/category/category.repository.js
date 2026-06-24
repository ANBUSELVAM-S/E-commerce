const Category = require('./category.model');

class CategoryRepository {
  async create(data) {
    return await Category.create(data);
  }

  async findById(categoryId) {
    return await Category.findOne({ categoryId });
  }

  async findBySlug(slug) {
    return await Category.findOne({ slug });
  }

  async findAll({ query = {}, limit = 50, skip = 0, sort = { sortOrder: 1 } }) {
    return await Category.find(query).sort(sort).skip(skip).limit(limit).lean();
  }

  async count(query = {}) {
    return await Category.countDocuments(query);
  }

  async update(categoryId, updateData) {
    return await Category.findOneAndUpdate(
      { categoryId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(categoryId) {
    return await Category.findOneAndDelete({ categoryId });
  }
}

module.exports = new CategoryRepository();
