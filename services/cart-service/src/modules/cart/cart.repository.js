const Cart = require('./cart.model');

class CartRepository {
  async create(data) {
    return await Cart.create(data);
  }

  async findByCartId(cartId) {
    return await Cart.findOne({ cartId });
  }

  async findByUserId(userId) {
    return await Cart.findOne({ userId });
  }

  async update(cartId, updateData) {
    return await Cart.findOneAndUpdate(
      { cartId },
      { $set: updateData },
      { new: true, runValidators: true }
    );
  }

  async delete(cartId) {
    return await Cart.findOneAndDelete({ cartId });
  }
}

module.exports = new CartRepository();
