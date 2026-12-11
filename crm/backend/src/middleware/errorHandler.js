import ApiError from '../utils/ApiError.js';

export const notFoundHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (error, req, res, _next) => {
  const statusCode = Number(error.statusCode) || 500;
  const exposeMessage = statusCode < 500 || process.env.NODE_ENV !== 'production';

  res.status(statusCode).json({
    success: false,
    message: exposeMessage ? error.message : 'Internal server error',
    errors: error.errors || [],
    requestId: req.requestId,
    timestamp: new Date().toISOString(),
  });
};
