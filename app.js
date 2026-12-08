const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const {
  port, mongoUri, allowedOrigins,
} = require('./config');
const routes = require('./routes');
const rateLimiter = require('./middlewares/rateLimiter');
const errorHandler = require('./middlewares/errorHandler');
const { requestLogger } = require('./middlewares/logger');

const app = express();

app.set('trust proxy', 1);
// El registro va primero para incluir también las solicitudes con JSON mal formado
app.use(requestLogger);
app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(rateLimiter);

app.use(routes);

app.use(errorHandler);

mongoose.connect(mongoUri)
  .then(() => {
    app.listen(port, () => console.log(`API escuchando en el puerto ${port}`));
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
