
const express = require("express");
const router = express.Router();

const {
    createTask,
    getMyTasks,
    getTasksByProject,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controller/taskcontroller");

const authmiddleware = require("../middleware/authmiddleware");

// CREATE TASK
router.post("/create", authmiddleware, createTask);

// GET ALL LOGGED-IN ADMIN TASKS
router.get("/mytasks", authmiddleware, getMyTasks);

// GET TASKS BELONGING TO A PROJECT
router.get("/project/:projectId", authmiddleware, getTasksByProject);

// GET ONE TASK WITH ASSIGNED TEAM MEMBERS
router.get("/:id", authmiddleware, getTaskById);

// UPDATE TASK
router.put("/update/:id", authmiddleware, updateTask);

// DELETE TASK
router.delete("/delete/:id", authmiddleware, deleteTask);

module.exports = router;
