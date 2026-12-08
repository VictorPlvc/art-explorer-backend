const { rateLimit } = require('express-rate-limit');
const { RATE_LIMIT_WINDOW_MS, RATE_LIMIT_MAX_REQUESTS, MESSAGES } = require('../utils/constants');

// Limita cuántas solicitudes puede hacer una misma IP en una ventana de tiempo
module.exports = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  limit: RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: MESSAGES.tooManyRequests },
});
