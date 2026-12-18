const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Internal Server Error';
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid task ID format';
  }
  res.status(statusCode).json({ success: false, message });
};

module.exports = errorHandler;
