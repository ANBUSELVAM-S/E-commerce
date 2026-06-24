const cartRepository = require('./cart.repository');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../../common/errors');

/**
 * Cart Service — business logic for cart and cart item management.
 */
class CartService {
  /**
   * Get or create a cart for the given userId.
   */
  async getOrCreateCart(userId) {
    let cart = await cartRepository.findByUserId(userId);
    if (!cart) {
      cart = await cartRepository.create({
        cartId: uuidv4(),
        userId,
        items: [],
        totalAmount: 0,
      });
    }
    return cart;
  }

  /**
   * Get cart by cartId.
   */
  async getCartById(cartId) {
    const cart = await cartRepository.findByCartId(cartId);
    if (!cart) {
      throw new NotFoundError('Cart not found');
    }
    return cart;
  }

  /**
   * Recalculate all item subtotals and the cart's totalAmount.
   */
  recalculateCart(cart) {
    let totalAmount = 0;
    cart.items.forEach((item) => {
      item.subtotal = Math.round(item.price * item.quantity * 100) / 100;
      totalAmount += item.subtotal;
    });
    cart.totalAmount = Math.round(totalAmount * 100) / 100;
    return cart;
  }

  /**
   * Add an item to the cart. If the same product+variant already exists,
   * increment its quantity instead of duplicating.
   */
  async addItemToCart(cartId, itemData) {
    const cart = await this.getCartById(cartId);

    const existingItem = cart.items.find(
      (item) =>
        item.productId === itemData.productId &&
        (item.variantId || null) === (itemData.variantId || null)
    );

    if (existingItem) {
      existingItem.quantity += itemData.quantity;
    } else {
      cart.items.push({
        itemId: uuidv4(),
        productId: itemData.productId,
        variantId: itemData.variantId || null,
        productName: itemData.productName,
        quantity: itemData.quantity,
        price: itemData.price,
        subtotal: Math.round(itemData.price * itemData.quantity * 100) / 100,
      });
    }

    const updatedCart = this.recalculateCart(cart);
    return await cartRepository.update(cartId, {
      items: updatedCart.items,
      totalAmount: updatedCart.totalAmount,
    });
  }

  /**
   * Update quantity of an existing cart item.
   */
  async updateCartItem(cartId, itemId, quantity) {
    const cart = await this.getCartById(cartId);

    const item = cart.items.find((i) => i.itemId === itemId);
    if (!item) {
      throw new NotFoundError('Cart item not found');
    }

    item.quantity = quantity;
    const updatedCart = this.recalculateCart(cart);

    return await cartRepository.update(cartId, {
      items: updatedCart.items,
      totalAmount: updatedCart.totalAmount,
    });
  }

  /**
   * Remove a specific item from the cart.
   */
  async removeItemFromCart(cartId, itemId) {
    const cart = await this.getCartById(cartId);

    const itemExists = cart.items.some((i) => i.itemId === itemId);
    if (!itemExists) {
      throw new NotFoundError('Cart item not found');
    }

    cart.items = cart.items.filter((i) => i.itemId !== itemId);
    const updatedCart = this.recalculateCart(cart);

    return await cartRepository.update(cartId, {
      items: updatedCart.items,
      totalAmount: updatedCart.totalAmount,
    });
  }

  /**
   * Clear all items from the cart (empties the cart but keeps the record).
   */
  async clearCart(cartId) {
    await this.getCartById(cartId);
    return await cartRepository.update(cartId, {
      items: [],
      totalAmount: 0,
    });
  }

  /**
   * Delete the cart entirely.
   */
  async deleteCart(cartId) {
    await this.getCartById(cartId);
    return await cartRepository.delete(cartId);
  }
}

module.exports = new CartService();
