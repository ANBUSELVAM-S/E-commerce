const Order = require('./order.model');

class OrderRepository {
  async create(data) {
    return await Order.create(data);
  }

  async findByOrderId(orderId) {
    return await Order.findOne({ orderId });
  }

  async findByOrderNumber(orderNumber) {
    return await Order.findOne({ orderNumber });
  }

  async findByUserId(userId) {
    return await Order.find({ userId }).sort({ createdAt: -1 });
  }

  async findAll(query = {}, { limit = 10, skip = 0, sort = { createdAt: -1 } }) {
    return await Order.find(query).sort(sort).skip(skip).limit(limit).lean();
  }

  async count(query = {}) {
    return await Order.countDocuments(query);
  }

  async updateStatus(orderId, statuses) {
    return await Order.findOneAndUpdate(
      { orderId },
      { $set: statuses },
      { new: true, runValidators: true }
    );
  }
}

module.exports = new OrderRepository();
