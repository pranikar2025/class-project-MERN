
const Project = require("../models/project");
const Team = require("../models/team");

// 1. CREATE PROJECT
const createProject = async (req, res) => {
    try {
        const { projectName, description, status, assignedTo } = req.body;

        if (!projectName || !description) {
            return res.status(400).json({
                success: false,
                message: "Project name and description are required"
            });
        }

        // Check whether the selected team members exist
        if (assignedTo && assignedTo.length > 0) {
            const members = await Team.find({
                _id: { $in: assignedTo }
            });

            if (members.length !== assignedTo.length) {
                return res.status(400).json({
                    success: false,
                    message: "One or more team members are invalid"
                });
            }
        }

        const newProject = new Project({
            userId: req.user.id,
            projectName,
            description,
            status,
            assignedTo: assignedTo || []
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
        })
        .populate("assignedTo", "name email designation")
        .sort({ createdAt: -1 });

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


// 3. GET SINGLE PROJECT
const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await Project.findOne({
            _id: id,
            userId: req.user.id
        }).populate("assignedTo", "name email designation");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project fetched successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { projectName, description, status, assignedTo } = req.body;

        // Check selected team members
        if (assignedTo && assignedTo.length > 0) {
            const members = await Team.find({
                _id: { $in: assignedTo }
            });

            if (members.length !== assignedTo.length) {
                return res.status(400).json({
                    success: false,
                    message: "One or more team members are invalid"
                });
            }
        }

        const updatedProject = await Project.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.id
            },
            {
                projectName,
                description,
                status,
                assignedTo
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("assignedTo", "name email designation");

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


// 5. DELETE PROJECT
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
    getProjectById,
    updateProject,
    deleteProject
};

