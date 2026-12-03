
const User = require("../models/user");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        console.log("Received body:", req.body);

        const { name, email, password, age } = req.body;

        if (!name || !email || !password || age === undefined || age === null) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                name: data.name,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        console.log("Registration Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Validation error",
                error: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed",
            error: error.message
        });
    }
};

// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const existinguser = await User.findOne({ email });

        if (!existinguser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            existinguser.password
        );

        if (!validpassword) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password"
            });
        }

        const token = JWT.sign(
            {
                id: existinguser._id,
                role: existinguser.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                name: existinguser.name,
                email: existinguser.email,
                age: existinguser.age
            }
        });

    } catch (error) {
        console.log("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message
        });
    }
};

// GET ALL USERS
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        return res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: users
        });

    } catch (error) {
        console.log("Get Users Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    registerUser,
    loginUser,
    getusers
};
