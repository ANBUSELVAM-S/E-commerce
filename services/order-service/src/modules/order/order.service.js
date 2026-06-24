const orderRepository = require('./order.repository');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError, BadRequestError } = require('../../common/errors');

class OrderService {
  async createOrder(userId, orderData) {
    const orderId = uuidv4();
    const orderNumber = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    let subtotal = 0;
    const items = orderData.items.map((item) => {
      const itemSubtotal = Math.round(item.price * item.quantity * 100) / 100;
      subtotal += itemSubtotal;
      return { ...item, subtotal: itemSubtotal };
    });

    subtotal = Math.round(subtotal * 100) / 100;
    const tax = Math.round(subtotal * 0.08 * 100) / 100; // Example 8% tax
    const shippingCharge = subtotal > 100 ? 0 : 15.0; // Free shipping > $100
    const totalAmount = Math.round((subtotal + tax + shippingCharge) * 100) / 100;

    return await orderRepository.create({
      orderId,
      orderNumber,
      userId,
      items,
      shippingAddress: orderData.shippingAddress,
      subtotal,
      tax,
      shippingCharge,
      totalAmount,
      paymentStatus: 'PENDING',
      orderStatus: 'PENDING',
    });
  }

  async getOrderById(orderId) {
    const order = await orderRepository.findByOrderId(orderId);
    if (!order) {
      throw new NotFoundError('Order not found');
    }
    return order;
  }

  async getOrdersByUser(userId) {
    return await orderRepository.findByUserId(userId);
  }

  async getOrdersList(filters = {}, pagination = {}) {
    const limit = Number(pagination.limit) || 10;
    const page = Number(pagination.page) || 1;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      orderRepository.findAll(filters, { limit, skip }),
      orderRepository.count(filters),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async updateOrderStatus(orderId, status) {
    const order = await this.getOrderById(orderId);

    const invalidTransitions = {
      DELIVERED: ['PENDING', 'PROCESSING', 'SHIPPED', 'CANCELLED'],
      CANCELLED: ['SHIPPED', 'DELIVERED', 'REFUNDED'],
      REFUNDED: ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
    };

    if (
      invalidTransitions[order.orderStatus] &&
      invalidTransitions[order.orderStatus].includes(status)
    ) {
      throw new BadRequestError(`Cannot transition order from ${order.orderStatus} to ${status}`);
    }

    return await orderRepository.updateStatus(orderId, { orderStatus: status });
  }

  async cancelOrder(orderId, userId) {
    const order = await this.getOrderById(orderId);

    if (order.userId !== userId) {
      throw new NotFoundError('Order not found for this user');
    }

    if (['SHIPPED', 'DELIVERED', 'CANCELLED'].includes(order.orderStatus)) {
      throw new BadRequestError(`Cannot cancel order. Current status: ${order.orderStatus}`);
    }

    const newPaymentStatus = order.paymentStatus === 'PAID' ? 'PENDING' : order.paymentStatus;
    
    return await orderRepository.updateStatus(orderId, {
      orderStatus: 'CANCELLED',
      paymentStatus: newPaymentStatus,
    });
  }
}

module.exports = new OrderService();
