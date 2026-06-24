const cartService = require('./cart.service');
const { SuccessResponse, CreatedResponse } = require('../../common/response');

class CartController {
  /**
   * POST /api/v1/carts — Get or create cart for the authenticated user.
   */
  async createCart(req, res, next) {
    try {
      const userId = req.headers['x-user-id'];
      const cart = await cartService.getOrCreateCart(userId);
      return new CreatedResponse('Cart created/retrieved successfully', cart).send(res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/carts/:cartId — Get cart by ID.
   */
  async getCart(req, res, next) {
    try {
      const cart = await cartService.getCartById(req.params.cartId);
      return new SuccessResponse('Cart retrieved successfully', cart).send(res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/carts/:cartId/items — Add item to cart.
   */
  async addItem(req, res, next) {
    try {
      const cart = await cartService.addItemToCart(req.params.cartId, req.body);
      return new SuccessResponse('Item added to cart', cart).send(res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/carts/:cartId/items/:itemId — Update item quantity.
   */
  async updateItem(req, res, next) {
    try {
      const cart = await cartService.updateCartItem(
        req.params.cartId,
        req.params.itemId,
        req.body.quantity
      );
      return new SuccessResponse('Cart item updated', cart).send(res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/carts/:cartId/items/:itemId — Remove item from cart.
   */
  async removeItem(req, res, next) {
    try {
      const cart = await cartService.removeItemFromCart(req.params.cartId, req.params.itemId);
      return new SuccessResponse('Item removed from cart', cart).send(res);
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/carts/:cartId — Delete/clear the cart.
   */
  async deleteCart(req, res, next) {
    try {
      await cartService.deleteCart(req.params.cartId);
      return new SuccessResponse('Cart deleted successfully', null).send(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CartController();
