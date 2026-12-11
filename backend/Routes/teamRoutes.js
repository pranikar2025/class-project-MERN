
const express = require("express");
const router = express.Router();

const {
    createTeamMember,
    getTeamMembers,
    updateTeamMember,
    deleteTeamMember
} = require("../controller/teamController");

// CREATE team member
router.post("/create", createTeamMember);

// GET all team members
router.get("/all", getTeamMembers);

// UPDATE team member
router.put("/update/:id", updateTeamMember);

// DELETE team member
router.delete("/delete/:id", deleteTeamMember);

module.exports = router;
