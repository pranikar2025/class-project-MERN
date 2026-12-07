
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
