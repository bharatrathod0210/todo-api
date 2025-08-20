// Global error handling middleware for consistent error responses
const errorHandler = (err, req, res, next) => {
  let error = { ...err }
  error.message = err.message

  console.error("Error:", err)

  if (err.name === "CastError") {
    const message = "Invalid resource ID format"
    error = { message, statusCode: 400 }
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    const message = `${field} already exists. Please use a different ${field}.`
    error = { message, statusCode: 400 }
  }

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ")
    error = { message, statusCode: 400 }
  }

  if (err.name === "JsonWebTokenError") {
    const message = "Invalid token. Please login again."
    error = { message, statusCode: 401 }
  }

  if (err.name === "TokenExpiredError") {
    const message = "Token expired. Please login again."
    error = { message, statusCode: 401 }
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  })
}

module.exports = errorHandler
