const { isCelebrateError } = require('celebrate');
const { MESSAGES } = require('../utils/constants');
const { writeLog } = require('./logger');

const BAD_REQUEST = 400;
const CONFLICT = 409;
const SERVER_ERROR = 500;

// Manejo centralizado: responde siempre con { message } y el código adecuado
module.exports = (err, req, res, next) => {
  let statusCode = err.statusCode || SERVER_ERROR;
  let { message } = err;

  if (isCelebrateError(err)) {
    statusCode = BAD_REQUEST;
    const [detail] = err.details.values();
    message = detail ? detail.message : MESSAGES.invalidData;
  } else if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = BAD_REQUEST;
    message = MESSAGES.invalidData;
  } else if (err.code === 11000) {
    statusCode = CONFLICT;
    message = err.keyPattern && err.keyPattern.email ? MESSAGES.emailTaken : MESSAGES.alreadySaved;
  } else if (err.type === 'entity.parse.failed') {
    statusCode = BAD_REQUEST;
    message = MESSAGES.invalidData;
  }

  writeLog('error.log', {
    method: req.method,
    path: req.originalUrl,
    status: statusCode,
    name: err.name,
    message: err.message,
  });

  res.status(statusCode).json({
    message: statusCode === SERVER_ERROR ? MESSAGES.serverError : message,
  });
};
