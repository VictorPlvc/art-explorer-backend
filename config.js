require('dotenv').config();

const {
  NODE_ENV,
  PORT = 3000,
  MONGODB_URI,
  JWT_SECRET,
  FRONTEND_ORIGINS,
} = process.env;

const isProduction = NODE_ENV === 'production';

if (isProduction && (!JWT_SECRET || JWT_SECRET.length < 32)) {
  throw new Error('En producción define JWT_SECRET con al menos 32 caracteres en .env');
}

module.exports = {
  isProduction,
  port: Number(PORT),
  // En producción la dirección de MongoDB llega desde .env
  mongoUri: isProduction && MONGODB_URI ? MONGODB_URI : 'mongodb://127.0.0.1:27017/artexplorerdb',
  // Clave solo para desarrollo; en producción se usa JWT_SECRET de .env
  jwtSecret: isProduction ? JWT_SECRET : 'art-explorer-dev-secret-not-for-production',
  allowedOrigins: (FRONTEND_ORIGINS || 'http://localhost:3001,http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim()),
};
