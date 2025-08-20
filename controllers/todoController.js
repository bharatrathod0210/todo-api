// Todo controller handling all CRUD operations for todo items
const Todo = require("../models/Todo")

// Create a new todo item
const createTodo = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body

    const newTodo = new Todo({
      title,
      description,
      status,
      priority,
      dueDate,
      userId: req.user._id,
    })

    const savedTodo = await newTodo.save()

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: {
        todo: savedTodo,
      },
    })
  } catch (error) {
    console.error("Create todo error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to create todo item",
    })
  }
}

// Get all todos for the authenticated user
const getAllTodos = async (req, res) => {
  try {
    const { status, priority, page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc" } = req.query

    const filter = { userId: req.user._id }

    if (status) {
      filter.status = status
    }

    if (priority) {
      filter.priority = priority
    }

    const sort = {}
    sort[sortBy] = sortOrder === "asc" ? 1 : -1

    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)

    const todos = await Todo.find(filter).sort(sort).skip(skip).limit(Number.parseInt(limit))

    const totalTodos = await Todo.countDocuments(filter)
    const totalPages = Math.ceil(totalTodos / Number.parseInt(limit))

    res.status(200).json({
      success: true,
      message: "Todos retrieved successfully",
      data: {
        todos: todos,
        pagination: {
          currentPage: Number.parseInt(page),
          totalPages: totalPages,
          totalTodos: totalTodos,
          hasNextPage: Number.parseInt(page) < totalPages,
          hasPrevPage: Number.parseInt(page) > 1,
        },
      },
    })
  } catch (error) {
    console.error("Get todos error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to retrieve todos",
    })
  }
}

// Get a specific todo by ID
const getTodoById = async (req, res) => {
  try {
    const { id } = req.params

    const todo = await Todo.findOne({
      _id: id,
      userId: req.user._id,
    })

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to access it",
      })
    }

    res.status(200).json({
      success: true,
      message: "Todo retrieved successfully",
      data: {
        todo: todo,
      },
    })
  } catch (error) {
    console.error("Get todo by ID error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to retrieve todo",
    })
  }
}

// Update a specific todo
const updateTodo = async (req, res) => {
  try {
    const { id } = req.params
    const updateData = req.body

    const updatedTodo = await Todo.findOneAndUpdate(
      {
        _id: id,
        userId: req.user._id,
      },
      updateData,
      {
        new: true, 
        runValidators: true,
      },
    )

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to update it",
      })
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: {
        todo: updatedTodo,
      },
    })
  } catch (error) {
    console.error("Update todo error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to update todo",
    })
  }
}

// Delete a specific todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params

    const deletedTodo = await Todo.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    })

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found or you do not have permission to delete it",
      })
    }

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      data: {
        deletedTodo: deletedTodo,
      },
    })
  } catch (error) {
    console.error("Delete todo error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to delete todo",
    })
  }
}

// Get todo statistics for the user
const getTodoStats = async (req, res) => {
  try {
    const userId = req.user._id

    const totalTodos = await Todo.countDocuments({ userId })
    const completedTodos = await Todo.countDocuments({ userId, status: "completed" })
    const incompleteTodos = await Todo.countDocuments({ userId, status: "incomplete" })

    const highPriorityTodos = await Todo.countDocuments({ userId, priority: "high", status: "incomplete" })
    const mediumPriorityTodos = await Todo.countDocuments({ userId, priority: "medium", status: "incomplete" })
    const lowPriorityTodos = await Todo.countDocuments({ userId, priority: "low", status: "incomplete" })

    res.status(200).json({
      success: true,
      message: "Todo statistics retrieved successfully",
      data: {
        stats: {
          total: totalTodos,
          completed: completedTodos,
          incomplete: incompleteTodos,
          completionRate: totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0,
          priorityBreakdown: {
            high: highPriorityTodos,
            medium: mediumPriorityTodos,
            low: lowPriorityTodos,
          },
        },
      },
    })
  } catch (error) {
    console.error("Get stats error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to retrieve todo statistics",
    })
  }
}

module.exports = {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  getTodoStats,
}
