// Middleware to log all incoming requests for debugging and monitoring
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString()
  const method = req.method
  const url = req.originalUrl
  const userAgent = req.get("User-Agent") || "Unknown"

  console.log(`[${timestamp}] ${method} ${url} - User-Agent: ${userAgent}`)

  if ((method === "POST" || method === "PUT") && req.body) {
    const logBody = { ...req.body }
    delete logBody.password
    delete logBody.confirmPassword

    if (Object.keys(logBody).length > 0) {
      console.log(`[${timestamp}] Request Body:`, JSON.stringify(logBody, null, 2))
    }
  }

  next()
}

module.exports = requestLogger
