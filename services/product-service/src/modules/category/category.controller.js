const categoryService = require('./category.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

class CategoryController {
  async create(req, res, next) {
    try {
      const category = await categoryService.createCategory(req.body);
      return new CreatedResponse('Category created successfully', category).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await categoryService.listCategories(req.query);
      return new SuccessResponse('Categories fetched successfully', result.items, 200, {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      }).send(res);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const category = await categoryService.updateCategory(req.params.categoryId, req.body);
      return new SuccessResponse('Category updated successfully', category).send(res);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await categoryService.deleteCategory(req.params.categoryId);
      return new SuccessResponse('Category deleted successfully', null).send(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CategoryController();
