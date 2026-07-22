const User = require("../models/User");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");

const showRegister = (req, res) => {
    res.render("auth/register", {
        errors: [],
        old: {},
    });
};

const showLogin = (req, res) => {
    res.render("auth/login", {
        errors: [],
        old: {},
    });
};

const registerUser = async (req, res, next) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.render("auth/register", {
                errors: errors.array(),
                old: req.body,
            });

        }

        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.render("auth/register", {
                errors: [
                    {
                        msg: "Email already registered.",
                    },
                ],
                old: req.body,
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

        res.redirect("/auth/login");

    } catch (error) {

        next(error);

    }
};

const loginUser = async (req, res, next) => {
    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.render("auth/login", {
                errors: errors.array(),
                old: req.body,
            });

        }

        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.render("auth/login", {
                errors: [
                    {
                        msg: "Invalid Email or Password",
                    },
                ],
                old: req.body,
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Invalid Email or Password");
        }

        // Store user in session
        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        };

        res.redirect("/auth/dashboard");

    } catch (error) {

        next(error);

    }
};

const dashboard = (req, res) => {
    res.render("dashboard", {
        user: req.session.user,
    });
};

const logoutUser = (req, res, next) => {

    req.session.destroy((err) => {

        if (err) {
            return next(err);
        }

        res.redirect("/auth/login");

    });

};

module.exports = {
    showRegister,
    showLogin,
    registerUser,
    loginUser,
    dashboard,
    logoutUser,
};