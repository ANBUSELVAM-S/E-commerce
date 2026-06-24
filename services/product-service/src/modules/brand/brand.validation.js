const Joi = require('joi');

const createBrandSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().max(1000).optional().allow(''),
  logoUrl: Joi.string().uri().optional(),
  websiteUrl: Joi.string().uri().optional(),
  isActive: Joi.boolean().optional(),
});

const updateBrandSchema = Joi.object({
  name: Joi.string().min(1).max(100).optional(),
  description: Joi.string().max(1000).optional().allow(''),
  logoUrl: Joi.string().uri().optional().allow(null),
  websiteUrl: Joi.string().uri().optional().allow(null),
  isActive: Joi.boolean().optional(),
}).min(1);

module.exports = { createBrandSchema, updateBrandSchema };
