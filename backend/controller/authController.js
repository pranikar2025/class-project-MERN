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

// REGISTER USER
const registerUser = async (req, res) => {
    try {

        const { name, email, password, age } = req.body;

        // Check required fields
        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields must be filled"
            });
        }

        // Check existing user
        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User Already Exist"
            });
        }

        // Hash password
        const hashedpassword = await bcrypt.hash(password, 10);

        // Create user
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        res.status(201).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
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

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No email Exists"
            });
        }

        // Compare password
        const validpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        // Generate JWT token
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
            message: "Login Successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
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
