const Brand = require('./brand.model');

class BrandRepository {
  async create(data) {
    return await Brand.create(data);
  }

  async findById(brandId) {
    return await Brand.findOne({ brandId });
  }

  async findBySlug(slug) {
    return await Brand.findOne({ slug });
  }

  async findAll({ query = {}, limit = 50, skip = 0, sort = { name: 1 } }) {
    return await Brand.find(query).sort(sort).skip(skip).limit(limit).lean();
  }

  async count(query = {}) {
    return await Brand.countDocuments(query);
  }

  async update(brandId, updateData) {
    return await Brand.findOneAndUpdate(
      { brandId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(brandId) {
    return await Brand.findOneAndDelete({ brandId });
  }
}

module.exports = new BrandRepository();
