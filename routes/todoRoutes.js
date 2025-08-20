// Todo routes for all CRUD operations on todo items
const express = require("express")
const router = express.Router()

const {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  getTodoStats,
} = require("../controllers/todoController")

const authenticateToken = require("../middleware/auth")
const { validateTodoCreation, validateTodoUpdate, validateObjectId } = require("../middleware/validation")

// All todo routes require authentication
router.use(authenticateToken)

// GET /api/todos/stats - Get todo statistics for user
router.get("/stats", getTodoStats)

// POST /api/todos - Create a new todo item
router.post("/", validateTodoCreation, createTodo)

// GET /api/todos - Get all todos for authenticated user
router.get("/", getAllTodos)

// GET /api/todos/:id - Get specific todo by ID
router.get("/:id", validateObjectId, getTodoById)

// PUT /api/todos/:id - Update specific todo
router.put("/:id", validateObjectId, validateTodoUpdate, updateTodo)

// DELETE /api/todos/:id - Delete specific todo
router.delete("/:id", validateObjectId, deleteTodo)

module.exports = router
