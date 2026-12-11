
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const adminMiddleware = require("../middleware/adminmiddleware");

const {
    createTeamMember
} = require("../controller/adminController");

// CREATE TEAM MEMBER ACCOUNT
router.post(
    "/create-member",
    authmiddleware,
    adminMiddleware,
    createTeamMember
);

module.exports = router;
