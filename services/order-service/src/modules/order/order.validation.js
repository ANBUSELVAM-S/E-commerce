const Joi = require('joi');

const orderItemSchema = Joi.object({
  productId: Joi.string().required(),
  variantId: Joi.string().optional().allow(null),
  productName: Joi.string().required(),
  quantity: Joi.number().integer().min(1).required(),
  price: Joi.number().min(0).required(),
});

const shippingAddressSchema = Joi.object({
  fullName: Joi.string().required(),
  addressLine1: Joi.string().required(),
  addressLine2: Joi.string().optional().allow(''),
  city: Joi.string().required(),
  state: Joi.string().required(),
  postalCode: Joi.string().required(),
  country: Joi.string().required(),
  phone: Joi.string().required(),
});

const createOrderSchema = Joi.object({
  items: Joi.array().items(orderItemSchema).min(1).required(),
  shippingAddress: shippingAddressSchema.required(),
});

const updateOrderStatusSchema = Joi.object({
  status: Joi.string()
    .valid('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED')
    .required(),
});

module.exports = { createOrderSchema, updateOrderStatusSchema };
