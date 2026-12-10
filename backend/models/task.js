
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    dueDate: {
        type: Date
    }

}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);

console.log("Task model file loaded");
console.log("Task export type:", typeof Task);

module.exports = Task;
