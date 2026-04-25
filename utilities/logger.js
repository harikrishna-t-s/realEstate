export const logger = {
  log: function(message, context = {}) {
    try {
      const timestamp = new Date().toISOString();
      const logEntry = {
        timestamp,
        level: 'INFO',
        message,
        context
      };
      console.log(JSON.stringify(logEntry));
    } catch (error) {
      console.error('Logger error:', error.message);
    }
  },

  error: function(message, context = {}) {
    try {
      const timestamp = new Date().toISOString();
      const logEntry = {
        timestamp,
        level: 'ERROR',
        message,
        context
      };
      console.error(JSON.stringify(logEntry));
    } catch (error) {
      console.error('Logger error:', error.message);
    }
  },

  warn: function(message, context = {}) {
    try {
      const timestamp = new Date().toISOString();
      const logEntry = {
        timestamp,
        level: 'WARN',
        message,
        context
      };
      console.warn(JSON.stringify(logEntry));
    } catch (error) {
      console.error('Logger error:', error.message);
    }
  }
};
