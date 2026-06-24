const Joi = require('joi');

const createCategorySchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(1000).optional().allow(''),
  parentCategoryId: Joi.string().optional().allow(null),
  imageUrl: Joi.string().uri().optional(),
  isActive: Joi.boolean().optional(),
  sortOrder: Joi.number().integer().min(0).optional(),
});

const updateCategorySchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  description: Joi.string().max(1000).optional().allow(''),
  parentCategoryId: Joi.string().optional().allow(null),
  imageUrl: Joi.string().uri().optional().allow(null),
  isActive: Joi.boolean().optional(),
  sortOrder: Joi.number().integer().min(0).optional(),
}).min(1);

module.exports = { createCategorySchema, updateCategorySchema };
