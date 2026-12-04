
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getusers,
    getuserbyId
} = require("../controller/userController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET ALL USERS (ADMIN ONLY)
router.get(
    "/getUsers".
    authmiddleware,
    authorizedrole("User admin"),
    getusers
);

// GET LOGGED-IN USER
router.get(
    "/getuser",
    authmiddleware,
    getuserbyId
);

module.exports = router;

