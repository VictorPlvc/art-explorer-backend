const fs = require('node:fs');
const path = require('node:path');

const logDir = path.resolve(__dirname, '..');

// Agrega una línea JSON al archivo de registro indicado
function writeLog(fileName, fields) {
  const line = JSON.stringify({ timestamp: new Date().toISOString(), ...fields });
  fs.appendFile(path.join(logDir, fileName), `${line}\n`, (error) => {
    if (error) console.error(error.message);
  });
}

function requestLogger(req, res, next) {
  res.once('finish', () => writeLog('request.log', {
    method: req.method,
    path: req.originalUrl,
    status: res.statusCode,
    ip: req.ip,
  }));
  next();
}

module.exports = { requestLogger, writeLog };
