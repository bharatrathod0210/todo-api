// Todo model for storing todo items with user association
const mongoose = require("mongoose")

// Define todo schema with proper validation
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Todo title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: "",
    },
    status: {
      type: String,
      enum: ["incomplete", "completed"],
      default: "incomplete",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    dueDate: {
      type: Date,
      default: null,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
)

// Index for better query performance
todoSchema.index({ userId: 1, status: 1 })
todoSchema.index({ userId: 1, createdAt: -1 })

// Update completedAt when status changes to completed
todoSchema.pre("save", function (next) {
  if (this.isModified("status")) {
    if (this.status === "completed" && !this.completedAt) {
      this.completedAt = new Date()
    } else if (this.status === "incomplete") {
      this.completedAt = null
    }
  }
  next()
})

module.exports = mongoose.model("Todo", todoSchema)
