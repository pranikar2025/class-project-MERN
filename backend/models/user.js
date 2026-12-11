
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be 3 characters"]
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: [8, "Password must be 8 characters"]
    },

    age: {
        type: Number,
        required: true,
        min: 18
    },

    role: {
        type: String,
        enum: ["admin", "teamMember"],
        default: "teamMember"
    },

    profilePhotoKey: {
        type: String,
        default: null
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);

