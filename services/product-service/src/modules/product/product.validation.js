const Joi = require('joi');

// ─── Sub-schema validations ────────────────────────────────────────────────

const imageSchema = Joi.object({
  url: Joi.string().uri().required(),
  altText: Joi.string().allow('').optional(),
  isPrimary: Joi.boolean().optional(),
  sortOrder: Joi.number().integer().min(0).optional(),
});

const attributeSchema = Joi.object({
  key: Joi.string().required(),
  value: Joi.string().required(),
});

const variantSchema = Joi.object({
  sku: Joi.string().required(),
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  salePrice: Joi.number().positive().optional(),
  stock: Joi.number().integer().min(0).required(),
  attributes: Joi.array().items(attributeSchema).optional(),
  images: Joi.array().items(imageSchema).optional(),
});

// ─── Create Product Schema ─────────────────────────────────────────────────

const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(300).required(),
  sku: Joi.string().required(),
  description: Joi.string().max(5000).optional(),
  categoryId: Joi.string().required(),
  brandId: Joi.string().required(),
  price: Joi.number().positive().required(),
  salePrice: Joi.number().positive().less(Joi.ref('price')).optional(),
  stock: Joi.number().integer().min(0).required(),
  images: Joi.array().items(imageSchema).optional(),
  attributes: Joi.array().items(attributeSchema).optional(),
  variants: Joi.array().items(variantSchema).optional(),
  status: Joi.string().valid('DRAFT', 'ACTIVE', 'INACTIVE', 'OUT_OF_STOCK').optional(),
});

// ─── Update Product Schema ─────────────────────────────────────────────────

const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(300).optional(),
  sku: Joi.string().optional(),
  description: Joi.string().max(5000).optional().allow(''),
  categoryId: Joi.string().optional(),
  brandId: Joi.string().optional(),
  price: Joi.number().positive().optional(),
  salePrice: Joi.number().positive().optional().allow(null),
  stock: Joi.number().integer().min(0).optional(),
  images: Joi.array().items(imageSchema).optional(),
  attributes: Joi.array().items(attributeSchema).optional(),
  variants: Joi.array().items(variantSchema).optional(),
  status: Joi.string().valid('DRAFT', 'ACTIVE', 'INACTIVE', 'OUT_OF_STOCK').optional(),
}).min(1); // At least one field required for update

// ─── Query Params Schema ────────────────────────────────────────────────────

const listProductsQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  categoryId: Joi.string().optional(),
  brandId: Joi.string().optional(),
  status: Joi.string().valid('DRAFT', 'ACTIVE', 'INACTIVE', 'OUT_OF_STOCK').optional(),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  sortBy: Joi.string().valid(
    'price:asc', 'price:desc',
    'createdAt:asc', 'createdAt:desc',
    'name:asc', 'name:desc',
    'averageRating:desc'
  ).optional(),
});

const searchQuerySchema = Joi.object({
  q: Joi.string().min(1).required(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  listProductsQuerySchema,
  searchQuerySchema,
};
