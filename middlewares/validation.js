const { celebrate, Joi, Segments } = require('celebrate');
const validator = require('validator');

// validator.isURL es más estricto que Joi.uri()
const validateUrl = (value, helpers) => {
  if (validator.isURL(value, { protocols: ['http', 'https'], require_protocol: true })) {
    return value;
  }
  return helpers.error('string.uri');
};

const email = Joi.string().trim().email({ tlds: { allow: false } }).required();
const password = Joi.string().min(8).max(72).required();

module.exports.validateSignup = celebrate({
  [Segments.BODY]: Joi.object({
    email,
    password,
    name: Joi.string().trim().min(2).max(30)
      .required(),
  }),
});

module.exports.validateSignin = celebrate({
  [Segments.BODY]: Joi.object({ email, password: Joi.string().required() }),
});

module.exports.validateArtwork = celebrate({
  [Segments.BODY]: Joi.object({
    keyword: Joi.string().trim().max(100).required(),
    objectId: Joi.number().integer().positive().required(),
    title: Joi.string().trim().max(500).required(),
    artist: Joi.string().trim().max(300).required(),
    date: Joi.string().trim().max(100).allow(''),
    image: Joi.string().required().custom(validateUrl),
    link: Joi.string().required().custom(validateUrl),
  }),
});

module.exports.validateArtworkId = celebrate({
  [Segments.PARAMS]: Joi.object({
    artworkId: Joi.string().hex().length(24).required(),
  }),
});
