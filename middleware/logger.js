const morgan = require('morgan');

morgan.token('body', (req) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    const body = { ...req.body };
    if (body.password) body.password = '***';
    return JSON.stringify(body);
  }
  return '';
});

const logger =
  process.env.NODE_ENV === 'development'
    ? morgan(':method :url :status :response-time ms - :body')
    : morgan('combined');

module.exports = logger;
