const mongoose = require("mongoose");
const connectDB = require("../config/db");
const userSchema = new mongoose.Schema({
    name:{
       type:String,
       required:true,
       minlength:8
    },

    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true
       },

    password:{
        type:String,
        required:true,
        minlength:8
    },
    age:{
        type:Number,
        required:true,
        min:[18,"age must be the greate than 18"]
    }
})
module.exports=mongoose.model("User",userSchema);
module.exports=connectDB;