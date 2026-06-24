const productRepository = require('./product.repository');
const { v4: uuidv4 } = require('uuid');
const slugify = require('slugify');
const { NotFoundError, ConflictError } = require('../../common/errors');

/**
 * Product Service — implements core business logic for catalog management.
 */
class ProductService {
  /**
   * Create a new product with auto-generated productId, slug, and variant IDs.
   */
  async createProduct(data) {
    // Check SKU uniqueness
    const existingProduct = await productRepository.findBySku(data.sku);
    if (existingProduct) {
      throw new ConflictError(`Product with SKU "${data.sku}" already exists`);
    }

    const productId = uuidv4();
    let slug = slugify(data.name, { lower: true, strict: true });

    // Handle slug collision
    const existingSlug = await productRepository.findBySlug(slug);
    if (existingSlug) {
      slug = `${slug}-${uuidv4().substring(0, 6)}`;
    }

    // Assign variantIds to each variant
    const variants = (data.variants || []).map((variant) => ({
      ...variant,
      variantId: uuidv4(),
    }));

    return await productRepository.create({
      ...data,
      productId,
      slug,
      variants,
    });
  }

  /**
   * Retrieve a single product by its productId.
   */
  async getProductById(productId) {
    const product = await productRepository.findById(productId);
    if (!product) {
      throw new NotFoundError(`Product with ID "${productId}" not found`);
    }
    return product;
  }

  /**
   * Update an existing product. Regenerates slug if name is changed.
   */
  async updateProduct(productId, updateData) {
    const product = await this.getProductById(productId);

    // Regenerate slug if name changed
    if (updateData.name && updateData.name !== product.name) {
      let newSlug = slugify(updateData.name, { lower: true, strict: true });
      const existingSlug = await productRepository.findBySlug(newSlug);
      if (existingSlug && existingSlug.productId !== productId) {
        newSlug = `${newSlug}-${uuidv4().substring(0, 6)}`;
      }
      updateData.slug = newSlug;
    }

    // Check SKU uniqueness if SKU is being updated
    if (updateData.sku && updateData.sku !== product.sku) {
      const existingSku = await productRepository.findBySku(updateData.sku);
      if (existingSku) {
        throw new ConflictError(`Product with SKU "${updateData.sku}" already exists`);
      }
    }

    // Assign variantIds to new variants
    if (updateData.variants) {
      updateData.variants = updateData.variants.map((variant) => ({
        ...variant,
        variantId: variant.variantId || uuidv4(),
      }));
    }

    return await productRepository.update(productId, updateData);
  }

  /**
   * Soft/hard delete a product by its productId.
   */
  async deleteProduct(productId) {
    await this.getProductById(productId);
    return await productRepository.delete(productId);
  }

  /**
   * List products with filtering, pagination, and sorting.
   */
  async listProducts(filters = {}, pagination = {}) {
    const query = {};

    if (filters.categoryId) query.categoryId = filters.categoryId;
    if (filters.brandId) query.brandId = filters.brandId;
    if (filters.status) query.status = filters.status;

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      query.price = {};
      if (filters.minPrice !== undefined) query.price.$gte = Number(filters.minPrice);
      if (filters.maxPrice !== undefined) query.price.$lte = Number(filters.maxPrice);
    }

    const limit = Number(pagination.limit) || 10;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    // Parse sort
    let sort = { createdAt: -1 };
    if (filters.sortBy) {
      const [field, direction] = filters.sortBy.split(':');
      sort = { [field]: direction === 'desc' ? -1 : 1 };
    }

    const [items, total] = await Promise.all([
      productRepository.findAll({ query, limit, skip, sort }),
      productRepository.count(query),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Full-text search across product name and description.
   */
  async searchProducts(searchText, pagination = {}) {
    const limit = Number(pagination.limit) || 10;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      productRepository.textSearch(searchText, { limit, skip }),
      productRepository.countTextSearch(searchText),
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

module.exports = new ProductService();
