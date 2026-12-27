// The single seam all logging goes through.
const createLogger = (sink = console) => ({
  error: (message, context = {}) => sink.error(message, context),
  warn: (message, context = {}) => sink.warn(message, context),
  info: (message, context = {}) => sink.info(message, context),
});
module.exports = { createLogger };
