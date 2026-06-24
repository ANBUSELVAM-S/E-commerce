const brandService = require('./brand.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

class BrandController {
  async create(req, res, next) {
    try {
      const brand = await brandService.createBrand(req.body);
      return new CreatedResponse('Brand created successfully', brand).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await brandService.listBrands(req.query);
      return new SuccessResponse('Brands fetched successfully', result.items, 200, {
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
      const brand = await brandService.updateBrand(req.params.brandId, req.body);
      return new SuccessResponse('Brand updated successfully', brand).send(res);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await brandService.deleteBrand(req.params.brandId);
      return new SuccessResponse('Brand deleted successfully', null).send(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BrandController();
