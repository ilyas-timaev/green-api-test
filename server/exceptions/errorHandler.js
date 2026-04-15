const { AppError } = require("./AppError");

/**
 * Express error-handling middleware.
 */
function errorHandler(err, _req, res, _next) {
  const status =
    err instanceof AppError ? err.statusCode : err.statusCode || 500;
  const message =
    err instanceof Error ? err.message : "Internal Server Error";
  const details = err instanceof AppError ? err.details : undefined;

  if (process.env.NODE_ENV !== "production" && !(err instanceof AppError)) {
    console.error(err);
  }

  res.status(status >= 400 && status < 600 ? status : 500).json({
    ok: false,
    error: message,
    ...(details !== undefined ? { details } : {}),
  });
}

module.exports = { errorHandler };
