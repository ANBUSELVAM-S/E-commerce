const express = require('express');
const categoryController = require('./category.controller');
const validate = require('../../middleware/request-validator.middleware');
const { createCategorySchema, updateCategorySchema } = require('./category.validation');

const router = express.Router();

router.post('/', validate(createCategorySchema), categoryController.create);
router.get('/', categoryController.getAll);
router.put('/:categoryId', validate(updateCategorySchema), categoryController.update);
router.delete('/:categoryId', categoryController.delete);

module.exports = router;
