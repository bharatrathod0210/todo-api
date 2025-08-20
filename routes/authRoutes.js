// Authentication routes for user registration, login, and profile management
const express = require("express")
const router = express.Router()

const { registerUser, loginUser, getCurrentUser, logoutUser } = require("../controllers/authController")

const authenticateToken = require("../middleware/auth")
const { validateUserRegistration, validateUserLogin } = require("../middleware/validation")

// POST /api/auth/register - Register a new user
router.post("/register", validateUserRegistration, registerUser)

// POST /api/auth/login - Login user
router.post("/login", validateUserLogin, loginUser)

// GET /api/auth/profile - Get current user profile (protected route)
router.get("/profile", authenticateToken, getCurrentUser)

// POST /api/auth/logout - Logout user (protected route)
router.post("/logout", authenticateToken, logoutUser)

module.exports = router
