
const Project = require("../models/project");

// 1. CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const { projectName, description, status } = req.body;

        const newProject = new Project({
            userId: req.user.id,
            projectName,
            description,
            status
        });

        await newProject.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: newProject
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET MY PROJECTS
const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedProject = await Project.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: updatedProject
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProject = await Project.findOneAndDelete({
            _id: id,
            userId: req.user.id
        });

        if (!deletedProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createProject,
    getMyProjects,
    updateProject,
    deleteProject
};
