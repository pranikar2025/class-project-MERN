const User = require("../models/user")
const bcrypt=require("bcrypt")
const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        if(!name ||!email||!password||!age){
          return res.status(400).json({success:false,
          message : "all the feilder are required"})
        }
   
        const existinguser = await User.findone({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
              success:false,
              message:"user already exist",
              data:email
            })
        }   
      const hasedpassword=await bcrypt.hash(password,10); 
        const data = new User({
            name,
            email,
            password:hasedpassword,
            age
        })
        console.log(data)
        const validpassword =await bcrypt.compare(
            password,User.password
        )
  if(!validpassword){
    return res.status(400).json({
        success:false,
        message:"password is wrong"
    })
  }
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
      if(error.message==="validationerror"){
        res.status(400).json({
            success:false,
            message:"data not stored",
            data: error.message
        })
      }
      if(error.code===11000){
        res.status(409).json({
            success:false,
            message:"data is not defined",
            data:error.code
        })
      }
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

module.exports = {registerUser}