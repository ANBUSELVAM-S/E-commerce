const express = require('express');
const brandController = require('./brand.controller');
const validate = require('../../middleware/request-validator.middleware');
const { createBrandSchema, updateBrandSchema } = require('./brand.validation');

const router = express.Router();

router.post('/', validate(createBrandSchema), brandController.create);
router.get('/', brandController.getAll);
router.put('/:brandId', validate(updateBrandSchema), brandController.update);
router.delete('/:brandId', brandController.delete);

module.exports = router;
