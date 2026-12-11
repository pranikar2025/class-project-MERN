
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    // Admin who created the task
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Project to which this task belongs
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },

    // Team members responsible for this task
    assignedTo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }],

    // Task title
    title: {
        type: String,
        required: true,
        trim: true
    },

    // Task description
    description: {
        type: String
    },

    // Task status
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    // Task priority
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    // Task deadline
    dueDate: {
        type: Date
    }

}, {
    timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
