const mongoose = require("mongoose");
const connectDB = require("../config/db");
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age:Number
})
module.exports=mongoose.model("User",userSchema);
module.exports=connectDB;