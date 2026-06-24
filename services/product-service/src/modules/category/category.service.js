const categoryRepository = require('./category.repository');
const { v4: uuidv4 } = require('uuid');
const slugify = require('slugify');
const { NotFoundError, ConflictError } = require('../../common/errors');

class CategoryService {
  async createCategory(data) {
    const categoryId = uuidv4();
    let slug = slugify(data.name, { lower: true, strict: true });

    const existingSlug = await categoryRepository.findBySlug(slug);
    if (existingSlug) {
      slug = `${slug}-${uuidv4().substring(0, 6)}`;
    }

    return await categoryRepository.create({
      ...data,
      categoryId,
      slug,
    });
  }

  async getCategoryById(categoryId) {
    const category = await categoryRepository.findById(categoryId);
    if (!category) {
      throw new NotFoundError(`Category with ID "${categoryId}" not found`);
    }
    return category;
  }

  async listCategories(pagination = {}) {
    const limit = Number(pagination.limit) || 50;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      categoryRepository.findAll({ limit, skip }),
      categoryRepository.count(),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async updateCategory(categoryId, updateData) {
    await this.getCategoryById(categoryId);

    if (updateData.name) {
      let slug = slugify(updateData.name, { lower: true, strict: true });
      const existingSlug = await categoryRepository.findBySlug(slug);
      if (existingSlug && existingSlug.categoryId !== categoryId) {
        slug = `${slug}-${uuidv4().substring(0, 6)}`;
      }
      updateData.slug = slug;
    }

    return await categoryRepository.update(categoryId, updateData);
  }

  async deleteCategory(categoryId) {
    await this.getCategoryById(categoryId);
    return await categoryRepository.delete(categoryId);
  }
}

module.exports = new CategoryService();
