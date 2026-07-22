const express = require("express");

const router = express.Router();

const {
    isLoggedIn,
} = require("../middleware/authMiddleware");

const {
    showProfile,
    showEditProfile,
    updateProfile,
    showChangePassword,
    changePassword,
} = require("../controllers/profileController");


// View Profile
router.get(
    "/",
    isLoggedIn,
    showProfile
);


// Edit Profile Page
router.get(
    "/edit",
    isLoggedIn,
    showEditProfile
);


// Update Profile
router.post(
    "/edit",
    isLoggedIn,
    updateProfile
);


// Change Password Page
router.get(
    "/change-password",
    isLoggedIn,
    showChangePassword
);


// Change Password
router.post(
    "/change-password",
    isLoggedIn,
    changePassword
);


module.exports = router;