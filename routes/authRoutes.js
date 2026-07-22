const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    registerValidation,
    loginValidation,
} = require("../validations/authValidation");

const {
    showRegister,
    showLogin,
    registerUser,
    loginUser,
    dashboard,
    logoutUser,
} = require("../controllers/authController");


// ==============================
// REGISTER
// ==============================

// Show Register Page
router.get(
    "/register",
    showRegister
);

// Handle Register Form
router.post(
    "/register",
    registerValidation,
    registerUser
);


// ==============================
// LOGIN
// ==============================

// Show Login Page
router.get(
    "/login",
    showLogin
);

// Handle Login Form
router.post(
    "/login",
    loginValidation,
    loginUser
);


// ==============================
// DASHBOARD
// ==============================

router.get(
    "/dashboard",
    isLoggedIn,
    dashboard
);


// ==============================
// LOGOUT
// ==============================

router.get(
    "/logout",
    logoutUser
);


module.exports = router;