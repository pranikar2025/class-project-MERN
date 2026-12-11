
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    // Admin who created the project
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // Project name
    projectName: {
        type: String,
        required: true,
        trim: true
    },

    // Project description
    description: {
        type: String,
        required: true
    },

    // Team members allocated to this project
    assignedTo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }],

    // Project status
    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    }

}, {
    timestamps: true
});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
