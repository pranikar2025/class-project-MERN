
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getusers,
    getuserbyId,
    updateuserprofile
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET ALL USERS
router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// GET LOGGED-IN USER
router.get(
    "/getuser",
    authmiddleware,
    getuserbyId
);

// UPDATE USER PROFILE
router.patch(
    "/updateuserprofile",
    authmiddleware,
    updateuserprofile
);

module.exports = router;
