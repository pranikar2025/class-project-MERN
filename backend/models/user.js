
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8
    },

    age: {
        type: Number,
        required: true,
        min: [18, "Age must be greater than or equal to 18"]
    },
    role:{
        type:String,
        default:"user"
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
