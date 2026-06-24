const { ValidationError } = require('../common/errors');

/**
 * Request validation middleware factory.
 * Accepts a Joi schema and validates req.body against it.
 *
 * Usage: router.post('/', validate(createProductSchema), controller.create);
 *
 * @param {import('joi').ObjectSchema} schema - Joi validation schema
 * @param {string} source - Request property to validate ('body', 'query', 'params')
 * @returns {Function} Express middleware
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const details = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message.replace(/"/g, ''),
      }));

      return next(new ValidationError('Validation failed', details));
    }

    // Replace with sanitized/coerced values
    req[source] = value;
    next();
  };
};

module.exports = validate;
