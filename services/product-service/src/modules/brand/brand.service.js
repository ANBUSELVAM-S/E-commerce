const brandRepository = require('./brand.repository');
const { v4: uuidv4 } = require('uuid');
const slugify = require('slugify');
const { NotFoundError } = require('../../common/errors');

class BrandService {
  async createBrand(data) {
    const brandId = uuidv4();
    let slug = slugify(data.name, { lower: true, strict: true });

    const existingSlug = await brandRepository.findBySlug(slug);
    if (existingSlug) {
      slug = `${slug}-${uuidv4().substring(0, 6)}`;
    }

    return await brandRepository.create({ ...data, brandId, slug });
  }

  async getBrandById(brandId) {
    const brand = await brandRepository.findById(brandId);
    if (!brand) {
      throw new NotFoundError(`Brand with ID "${brandId}" not found`);
    }
    return brand;
  }

  async listBrands(pagination = {}) {
    const limit = Number(pagination.limit) || 50;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      brandRepository.findAll({ limit, skip }),
      brandRepository.count(),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async updateBrand(brandId, updateData) {
    await this.getBrandById(brandId);

    if (updateData.name) {
      let slug = slugify(updateData.name, { lower: true, strict: true });
      const existingSlug = await brandRepository.findBySlug(slug);
      if (existingSlug && existingSlug.brandId !== brandId) {
        slug = `${slug}-${uuidv4().substring(0, 6)}`;
      }
      updateData.slug = slug;
    }

    return await brandRepository.update(brandId, updateData);
  }

  async deleteBrand(brandId) {
    await this.getBrandById(brandId);
    return await brandRepository.delete(brandId);
  }
}

module.exports = new BrandService();
