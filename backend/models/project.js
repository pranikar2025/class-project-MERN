
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    projectName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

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
