// Main server file - entry point of our application
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const authRoutes = require("./routes/authRoutes")
const todoRoutes = require("./routes/todoRoutes")

const errorHandler = require("./middleware/errorHandler")
const requestLogger = require("./middleware/requestLogger")

const app = express()

const PORT = process.env.PORT || 5000

app.use(cors()) 
app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 
app.use(requestLogger)

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Successfully connected to MongoDB database")
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message)
    process.exit(1)
  })

// API routes
app.use("/api/auth", authRoutes)
app.use("/api/todos", todoRoutes)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running perfectly!",
    timestamp: new Date().toISOString(),
  })
})

app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  })
})

app.use(errorHandler)

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV}`)
})

module.exports = app
