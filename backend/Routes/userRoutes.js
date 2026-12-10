
/*const express = require("express");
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
const express = require("express")
const router = express.Router();

const {getusers, getuserbyId, updateuserprofile, uploadProfilePhoto, getProfilePhoto} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)

router.patch("/updateuser",authmiddleware,authorizedrole("admin"),updateuserprofile)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);


module.exports = router*/

/*const express = require("express");
const router = express.Router();

// Import authentication controller
const { loginUser } = require("../controller/authController");

// Import user controller
const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

// Import middleware
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

// LOGIN
router.post("/login", loginUser);

// GET ALL USERS
router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// GET LOGGED-IN USER
router.get(
    "/getuserbyid",
    authmiddleware,
    getuserbyId
);

// UPDATE USER
router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

// UPLOAD PROFILE PHOTO
router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

// GET PROFILE PHOTO
router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;*/


const express = require("express");
const router = express.Router();

// Import authentication controller
const {
    registerUser,
    loginUser
} = require("../controller/authController");

// Import user controller
const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

// Import middleware
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET ALL USERS
router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// GET LOGGED-IN USER
router.get(
    "/getuserbyid",
    authmiddleware,
    getuserbyId
);

// UPDATE USER
router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

// UPLOAD PROFILE PHOTO
router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

// GET PROFILE PHOTO
router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
