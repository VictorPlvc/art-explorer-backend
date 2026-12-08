const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');
const UnauthorizedError = require('../errors/UnauthorizedError');
const { MESSAGES } = require('../utils/constants');

// Comprueba el JWT del encabezado Authorization y guarda su payload en req.user
module.exports = (req, res, next) => {
  const { authorization = '' } = req.headers;
  if (!authorization.startsWith('Bearer ')) {
    return next(new UnauthorizedError(MESSAGES.authRequired));
  }

  const token = authorization.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] });
  } catch (err) {
    return next(new UnauthorizedError(MESSAGES.invalidToken));
  }
  return next();
};
