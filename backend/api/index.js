const { logError } = require('../src/middleware/logger');
const { metric } = require('@vercel/functions');

let app;
let initError = null;

try {
  app = require('../server').app;
} catch (error) {
  initError = error;
  logError('server:init', error);
}

const handler = (req, res) => {
  if (initError || !app) {
    res.status(500).json({
      error: 'Server initialization failed',
    });
    return;
  }
  try {
    return app(req, res);
  } catch (err) {
    logError('server:handler', err);
    metric('api.handler.errors', 1, { outcome: 'error' });
    res.status(500).json({
      error: 'Handler error',
    });
  }
};

module.exports = handler;
