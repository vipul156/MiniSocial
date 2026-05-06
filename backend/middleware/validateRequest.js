const AppError = require('../utils/AppError');

const validateRequest = (schema) => (req, res, next) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    const message = error.errors.map(err => `${err.path.join('.')}: ${err.message}`).join(', ');
    return next(new AppError(message, 400));
  }
};

module.exports = validateRequest;
