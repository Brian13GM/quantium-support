const pino = require('pino');
const pinoHttp = require('pino-http');

// Normaliza el entorno y el nivel de log desde variables de entorno
const rawEnv = (process.env.NODE_ENV || 'development').toLowerCase();
// Soporte para alias en español por si se usan
const env = rawEnv === 'produccion' ? 'production' : rawEnv === 'desarrollo' ? 'development' : rawEnv;

const allowedLevels = new Set(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']);

// Determina el nivel de log: LOG_LEVEL tiene prioridad; si no, por entorno
let level = (process.env.LOG_LEVEL || '').toLowerCase();
if (!allowedLevels.has(level)) {
  level = env === 'production' ? 'info' : env === 'debug' ? 'trace' : 'debug';
}

const logger = pino({
  level,
  transport: env === 'production' ? undefined : {
    target: 'pino-pretty',
    options: { colorize: true }
  }
});

// Log inicial para saber con qué config arrancó el logger
logger.info({ env, level }, 'Logger initialized');

const httpLogger = pinoHttp({ logger });

// Exportar ambos directamente
module.exports = { logger, httpLogger };
