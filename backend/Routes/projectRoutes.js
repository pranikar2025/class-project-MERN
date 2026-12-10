
const express = require("express");
const router = express.Router();

// Import authentication middleware
const authmiddleware = require("../middleware/authmiddleware");

// Import project controller functions
const {
    createProject,
    getMyProjects,
    updateProject,
    deleteProject
} = require("../controller/projectController");

// Create Project
router.post("/create", authmiddleware, createProject);

// Get My Projects
router.get("/myprojects", authmiddleware, getMyProjects);

// Update Project
router.put("/update/:id", authmiddleware, updateProject);

// Delete Project
router.delete("/delete/:id", authmiddleware, deleteProject);

module.exports = router;
