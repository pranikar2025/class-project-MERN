const User = require("../models/user")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        console.log(name)
        const data = new User({
            name,
            email,
            password,
            age
        })
        console.log(data)

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

module.exports = {registerUser}