const Joi = require('joi');

const addItemSchema = Joi.object({
  productId: Joi.string().required(),
  variantId: Joi.string().optional().allow(null),
  productName: Joi.string().required(),
  quantity: Joi.number().integer().min(1).max(99).required(),
  price: Joi.number().positive().required(),
});

const updateItemSchema = Joi.object({
  quantity: Joi.number().integer().min(1).max(99).required(),
});

module.exports = { addItemSchema, updateItemSchema };
