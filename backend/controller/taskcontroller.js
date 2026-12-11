
const Task = require("../models/task");
const Project = require("../models/project");
const Team = require("../models/team");

// 1. CREATE TASK
const createTask = async (req, res) => {
    try {
        const {
            projectId,
            title,
            description,
            status,
            priority,
            dueDate,
            assignedTo
        } = req.body;

        // Check required fields
        if (!projectId || !title) {
            return res.status(400).json({
                success: false,
                message: "Project ID and task title are required"
            });
        }

        // Check whether project exists
        const project = await Project.findOne({
            _id: projectId,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Check whether selected members belong to this project
        if (assignedTo && assignedTo.length > 0) {

            const projectMembers = project.assignedTo.map(
                memberId => memberId.toString()
            );

            const validMembers = assignedTo.every(
                memberId => projectMembers.includes(memberId)
            );

            if (!validMembers) {
                return res.status(400).json({
                    success: false,
                    message: "Selected members must be allocated to this project"
                });
            }
        }

        const newTask = new Task({
            userId: req.user.id,
            projectId,
            title,
            description,
            status,
            priority,
            dueDate,
            assignedTo: assignedTo || []
        });

        await newTask.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: newTask
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET ALL MY TASKS
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        })
        .populate("assignedTo", "name email designation")
        .populate("projectId", "projectName")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. GET TASKS BY PROJECT
const getTasksByProject = async (req, res) => {
    try {
        const { projectId } = req.params;

        // Check project ownership
        const project = await Project.findOne({
            _id: projectId,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const tasks = await Task.find({
            projectId,
            userId: req.user.id
        })
        .populate("assignedTo", "name email designation")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Project tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. GET SINGLE TASK WITH TEAM MEMBERS
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user.id
        })
        .populate("assignedTo", "name email designation")
        .populate("projectId", "projectName");

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const {
            projectId,
            title,
            description,
            status,
            priority,
            dueDate,
            assignedTo
        } = req.body;

        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        // Check project if it is being changed
        const selectedProjectId = projectId || task.projectId;

        const project = await Project.findOne({
            _id: selectedProjectId,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Check selected team members
        if (assignedTo !== undefined) {

            const projectMembers = project.assignedTo.map(
                memberId => memberId.toString()
            );

            const validMembers = assignedTo.every(
                memberId => projectMembers.includes(memberId)
            );

            if (!validMembers) {
                return res.status(400).json({
                    success: false,
                    message: "Selected members must be allocated to this project"
                });
            }

            task.assignedTo = assignedTo;
        }

        if (projectId !== undefined) task.projectId = projectId;
        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (status !== undefined) task.status = status;
        if (priority !== undefined) task.priority = priority;
        if (dueDate !== undefined) task.dueDate = dueDate;

        await task.save();

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 6. DELETE TASK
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
    getTasksByProject,
    getTaskById,
    updateTask,
    deleteTask
};
