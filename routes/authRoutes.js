const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showRegister,
    showLogin,
    registerUser,
    loginUser,
    dashboard,
    logoutUser,
} = require("../controllers/authController");

router.get("/register", showRegister);
router.post("/register", registerUser);

router.get("/login", showLogin);

router.post("/login", loginUser);

router.get("/dashboard", isLoggedIn, dashboard);

router.get("/logout", logoutUser);

module.exports = router;