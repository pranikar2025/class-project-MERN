
const Team = require("../models/team");

// 1. CREATE TEAM MEMBER
const createTeamMember = async (req, res) => {
    try {

        const { name, email, age, designation, status } = req.body;

        // Check required fields
        if (!name || !email || !age || !designation) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check whether email already exists
        const existingMember = await Team.findOne({ email });

        if (existingMember) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        // Create new team member
        const newMember = new Team({
            name,
            email,
            age,
            designation,
            status
        });

        await newMember.save();

        res.status(201).json({
            success: true,
            message: "Team member added successfully",
            data: newMember
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. GET ALL TEAM MEMBERS
const getTeamMembers = async (req, res) => {
    try {

        const members = await Team.find();

        res.status(200).json({
            success: true,
            message: "Team members fetched successfully",
            data: members
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. UPDATE TEAM MEMBER
const updateTeamMember = async (req, res) => {
    try {

        const { id } = req.params;

        const updatedMember = await Team.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedMember) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            data: updatedMember
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. DELETE TEAM MEMBER
const deleteTeamMember = async (req, res) => {
    try {

        const { id } = req.params;

        const deletedMember = await Team.findByIdAndDelete(id);

        if (!deletedMember) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createTeamMember,
    getTeamMembers,
    updateTeamMember,
    deleteTeamMember
};
