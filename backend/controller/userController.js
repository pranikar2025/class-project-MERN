/*
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            age
        });

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                age: newUser.age
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        // Generate token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL USERS
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Data fetched",
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET USER BY ID
const getuserbyId = async (req, res) => {
    try {
        const userdata = await User.findById(req.user.id)
            .select("-password");

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: userdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateuserprofile = async(req,res,next)=>{
    try{
        const{id,name,email,age}=req.body;
        const update={}
        if(id===undefined){
            return res.status(400).json({
                success:false,
                message:"needed to updated"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;
        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"no new update to updated"
            })
        }
        const updateduser=await  User.findByIdAndUpdate(
            registerUser.user.id,
            update,{
                new :true,
                runValidators:true
            }
        ).select ("-password")
        if(!updateduser){
            return res.status(404).json({
                success:false,
                message:"no user id founded"
            })
        }
        res.status(200).json({
            success:false,
            message:"data updated",
            data:updateduser
        })
    }
    catch(error){
        next(error);
    }
}

// EXPORT ALL FUNCTIONS
module.exports = {
    registerUser,
    loginUser,
    getusers,
    getuserbyId,updateuserprofile
};
*/

const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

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

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        const token = jwt.sign(
            {
                id: user._id.toString(),
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL USERS
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET LOGGED-IN USER
const getuserbyId = async (req, res) => {
    try {
        const userdata = await User.findById(req.user.id).select("-password");

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "data fetched successfully",
            data: userdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE USER PROFILE
const updateuserprofile = async (req, res, next) => {
    try {
        const { id, name, email, age } = req.body;

        const update = {};

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Need id to update"
            });
        }

        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (age !== undefined) update.age = age;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const updateduser = await User.findByIdAndUpdate(
            id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "data updated",
            data: updateduser
        });

    } catch (error) {
        next(error);
    }
};

// UPLOAD PROFILE PHOTO
const uploadProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const fileExtension = req.file.mimetype.split("/")[1];

        const fileName =
            `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { profilePhotoKey: fileName },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            imageKey: fileName
        });

    } catch (error) {
        console.error("Profile photo upload error:", error);
        next(error);
    }
};

// GET PROFILE PHOTO
const getProfilePhoto = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (!user.profilePhotoKey) {
            return res.status(404).json({
                success: false,
                message: "Profile photo not found"
            });
        }

        const command = new GetObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: user.profilePhotoKey
        });

        const imageUrl = await getSignedUrl(s3, command, {
            expiresIn: 3600
        });

        return res.status(200).json({
            success: true,
            message: "Profile photo retrieved successfully",
            imageUrl
        });

    } catch (error) {
        console.error("Profile photo retrieval error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve profile photo"
        });
    }
};

module.exports = {
    loginUser,
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
};
