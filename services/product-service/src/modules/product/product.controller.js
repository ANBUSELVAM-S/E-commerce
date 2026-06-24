const productService = require('./product.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

/**
 * Product Controller — handles HTTP request/response for product endpoints.
 */
class ProductController {
  async create(req, res, next) {
    try {
      const product = await productService.createProduct(req.body);
      return new CreatedResponse('Product created successfully', product).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.productId);
      return new SuccessResponse('Product retrieved successfully', product).send(res);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const product = await productService.updateProduct(req.params.productId, req.body);
      return new SuccessResponse('Product updated successfully', product).send(res);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await productService.deleteProduct(req.params.productId);
      return new SuccessResponse('Product deleted successfully', null).send(res);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const { page, limit, categoryId, brandId, status, minPrice, maxPrice, sortBy } = req.query;
      const result = await productService.listProducts(
        { categoryId, brandId, status, minPrice, maxPrice, sortBy },
        { page, limit }
      );
      return new SuccessResponse('Products fetched successfully', result.items, 200, {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      }).send(res);
    } catch (error) {
      next(error);
    }
  }

  async search(req, res, next) {
    try {
      const { q, page, limit } = req.query;
      const result = await productService.searchProducts(q, { page, limit });
      return new SuccessResponse('Search results', result.items, 200, {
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

module.exports = new ProductController();
