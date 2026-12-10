const modelPath = require.resolve("../models/task");

console.log("Controller file:", __filename);
console.log("Task model path:", modelPath);

const Task = require("../models/task");

console.log("Task model type:", typeof Task);
console.log("Task model:", Task);
// 1. CREATE TASK
const createTask = async (req, res) => {
    try {

        const { title, description, status, priority, dueDate } = req.body;

        const newTask = new Task({
            userId: req.user.id,
            title,
            description,
            status,
            priority,
            dueDate
        });

        await newTask.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET LOGGED-IN USER TASKS
const getMyTasks = async (req, res) => {
    try {

        const tasks = await Task.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            tasks: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. UPDATE TASK
const updateTask = async (req, res) => {
    try {

        const { title, description, status, priority, dueDate } = req.body;

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            {
                title,
                description,
                status,
                priority,
                dueDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. DELETE TASK
const deleteTask = async (req, res) => {
    try {

        const deletedTask = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createTask,
    getMyTasks,
    updateTask,
    deleteTask
};
