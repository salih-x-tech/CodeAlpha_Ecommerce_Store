const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showProfile,
    showEditProfile,
    updateProfile,
    showChangePassword,
    changePassword,
} = require("../controllers/profileController");

router.get("/", isLoggedIn, showProfile);

router.get("/edit", isLoggedIn, showEditProfile);

router.post("/edit", isLoggedIn, updateProfile);

router.get("/change-password", isLoggedIn, showChangePassword);

router.post("/change-password", isLoggedIn, changePassword);

module.exports = router;