// Validation middleware using express-validator for input validation
const { body, param, validationResult } = require("express-validator")

// Helper function to handle validation results
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    })
  }
  next()
}

// User registration validation rules
const validateUserRegistration = [
  body("username")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username can only contain letters, numbers, and underscores"),

  body("email").trim().isEmail().normalizeEmail().withMessage("Please provide a valid email address"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage("Password must contain at least one lowercase letter, one uppercase letter, and one number"),

  handleValidationErrors,
]

// User login validation rules
const validateUserLogin = [
  body("email").trim().isEmail().normalizeEmail().withMessage("Please provide a valid email address"),

  body("password").notEmpty().withMessage("Password is required"),

  handleValidationErrors,
]

// Todo creation validation rules
const validateTodoCreation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Todo title is required")
    .isLength({ max: 100 })
    .withMessage("Title cannot exceed 100 characters"),

  body("description").optional().trim().isLength({ max: 500 }).withMessage("Description cannot exceed 500 characters"),

  body("status")
    .optional()
    .isIn(["incomplete", "completed"])
    .withMessage("Status must be either incomplete or completed"),

  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Priority must be low, medium, or high"),

  body("dueDate").optional().isISO8601().withMessage("Due date must be a valid date"),

  handleValidationErrors,
]

// Todo update validation rules
const validateTodoUpdate = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Todo title cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Title cannot exceed 100 characters"),

  body("description").optional().trim().isLength({ max: 500 }).withMessage("Description cannot exceed 500 characters"),

  body("status")
    .optional()
    .isIn(["incomplete", "completed"])
    .withMessage("Status must be either incomplete or completed"),

  body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Priority must be low, medium, or high"),

  body("dueDate").optional().isISO8601().withMessage("Due date must be a valid date"),

  handleValidationErrors,
]

// MongoDB ObjectId validation
const validateObjectId = [
  param("id").isMongoId().withMessage("Invalid todo ID format"),

  handleValidationErrors,
]

module.exports = {
  validateUserRegistration,
  validateUserLogin,
  validateTodoCreation,
  validateTodoUpdate,
  validateObjectId,
}
