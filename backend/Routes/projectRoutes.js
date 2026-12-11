
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createProject,
    getMyProjects,
    getProjectById,
    updateProject,
    deleteProject
} = require("../controller/projectController");

// Create a project
router.post("/create", authmiddleware, createProject);

// Get all projects created by the logged-in Admin
router.get("/myprojects", authmiddleware, getMyProjects);

// Get one project by ID
router.get("/:id", authmiddleware, getProjectById);

// Update a project
router.put("/update/:id", authmiddleware, updateProject);

// Delete a project
router.delete("/delete/:id", authmiddleware, deleteProject);

module.exports = router;

