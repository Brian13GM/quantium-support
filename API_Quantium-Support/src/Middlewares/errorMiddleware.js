const logger = require('../Utils/logger').logger;
const { AppError } = require('../Errors/AppError');

function errorMiddleware(err, req, res, next) {
  if (err instanceof AppError) {
    logger.error(`[AppError] ${err.message}`);
    return res.status(err.statusCode).json({ error: err.message });
  }
  logger.error(`[Error] ${err.message}`);
  res.status(500).json({ error: 'Error interno del servidor' });
}

module.exports = errorMiddleware;
