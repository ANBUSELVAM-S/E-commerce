const orderService = require('./order.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

class OrderController {
  async create(req, res, next) {
    try {
      const userId = req.headers['x-user-id'];
      const order = await orderService.createOrder(userId, req.body);
      return new CreatedResponse('Order created successfully', order).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.orderId);
      return new SuccessResponse('Order retrieved successfully', order).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getByUser(req, res, next) {
    try {
      const userId = req.params.userId || req.headers['x-user-id'];
      const orders = await orderService.getOrdersByUser(userId);
      return new SuccessResponse('User orders retrieved', orders).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getAll(req, res, next) {
    try {
      const result = await orderService.getOrdersList(req.query);
      return new SuccessResponse('Orders retrieved', result.items, 200, {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      }).send(res);
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const order = await orderService.updateOrderStatus(req.params.orderId, req.body.status);
      return new SuccessResponse('Order status updated', order).send(res);
    } catch (error) {
      next(error);
    }
  }

  async cancelOrder(req, res, next) {
    try {
      const userId = req.headers['x-user-id'];
      const order = await orderService.cancelOrder(req.params.orderId, userId);
      return new SuccessResponse('Order cancelled successfully', order).send(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
