import pino from 'pino';

export const logger = pino({
  level: process.env['LOG_LEVEL'] || 'info',
  formatters: {
    level: (label) => {
      return { level: label.toUpperCase() };
    },
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export const requestLogger = logger.child({ context: 'request' });
export const errorLogger = logger.child({ context: 'error' });
export const auditLogger = logger.child({ context: 'audit' });
