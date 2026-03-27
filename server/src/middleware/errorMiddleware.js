/**
 * Global error handler — must be registered last in Express middleware chain.
 * Catches any error passed via next(err).
 */
export const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}`, err)

  const status  = err.statusCode || err.status || 500
  const message = err.message    || 'Internal server error'

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

/** Convenience: create an error with a custom HTTP status */
export const createError = (message, statusCode = 400) => {
  const err = new Error(message)
  err.statusCode = statusCode
  return err
}
