export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    message: 'Internal server error',
    error: error.message,
  });
}
