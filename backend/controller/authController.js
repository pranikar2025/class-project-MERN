/*const User = require("../models/user")
const bcrypt=require("bcrypt")
const jwt =require("jsonwebtoken")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        
       // if(!name || !email || !password || !age){
        //  return res.status(400).json({
        // success:false,
        // message:"All fields must be filled"
        // })
        //  }
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User Already Exist",
                data:email
            })
        }

        const hasedpassword = await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password : hasedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){

        if(error.message === "validationError"){
            res.status(409).json({
                success:false,
                message:"Validation Error",
                data: error.message
            })
        }
        if(error.code === 11000){
            res.status(409).json({
                success:false,
                message:"Email already exist error"
            })
        }



        next(error);
    }
}
const loginUser = async(req,res)=>{
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({
                success:false,
                message:"No email Exsit"
            });
        }

        
        const validpassword = await bcrypt.compare(
            password,user.password
        )

        if(!validpassword){
            return res.status(400).json({
                success:false,
                message :"password is wrong "
            })
        }

        const token =jwt.sign(
            {
                id : user._id,
                role :user.role
                
            },
            process.env.JWT_SECRET,{
                expiresIn:"1d"
            }
        )
        console.log(token)
        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token : token,
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                age:user.age
            })
        });

    }catch(error){
        next(error)
    }
}


const getusers = async(req,res)=>{
    try{
        const users =  await User.find().select("-password")
         res.status(200).json({
            success : true,
            message : "data fetched",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success : false,
            message : "data not fetched"
        })
    }
}
module.exports = {registerUser , loginUser }
*/


const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 1. REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            age,
            role: "teamMember"
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                age: newUser.age,
                role: newUser.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. LOGIN USER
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
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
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


module.exports = {
    registerUser,
    loginUser
};
