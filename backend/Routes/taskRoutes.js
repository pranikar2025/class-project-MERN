
const express = require("express");
const router = express.Router();

const {
    createTask,
    getMyTasks,
    updateTask,
    deleteTask
} = require("../controller/taskcontroller");

const authmiddleware = require("../middleware/authmiddleware");

// CREATE TASK
router.post("/create", authmiddleware, createTask);

// GET LOGGED-IN USER TASKS
router.get("/mytasks", authmiddleware, getMyTasks);

// UPDATE TASK
router.put("/update/:id", authmiddleware, updateTask);

// DELETE TASK
router.delete("/delete/:id", authmiddleware, deleteTask);

module.exports = router;
