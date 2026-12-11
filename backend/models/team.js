
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        minlength: [3, "Name must be at least 3 characters"]
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    age: {
        type: Number,
        required: true,
        min: 18
    },

    designation: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }

}, {
    timestamps: true
});

const Team = mongoose.model("Team", teamSchema);

module.exports = Team;
