
const User = require("../models/user");
const bcrypt = require("bcrypt");

// CREATE TEAM MEMBER ACCOUNT
const createTeamMember = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        // Check required fields
        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters"
            });
        }

        // Check whether email already exists
        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create team member account
        const newMember = new User({
            name,
            email,
            password: hashedPassword,
            age,
            role: "teamMember",
            createdBy: req.user.id
        });

        await newMember.save();

        res.status(201).json({
            success: true,
            message: "Team member account created successfully",
            data: {
                id: newMember._id,
                name: newMember.name,
                email: newMember.email,
                age: newMember.age,
                role: newMember.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTeamMember
};
