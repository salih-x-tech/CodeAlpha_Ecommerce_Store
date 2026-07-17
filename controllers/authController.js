const User = require("../models/User");
const bcrypt = require("bcrypt");

const showRegister = (req, res) => {
    res.render("auth/register");
};

const showLogin = (req, res) => {
    res.render("auth/login");
};

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("Email already registered.");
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

        res.send("Registration Successful!");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Invalid Email or Password");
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
        console.log(error);
        res.status(500).send("Server Error");
    }
};

const dashboard = (req, res) => {
    res.render("dashboard", {
        user: req.session.user,
    });
};

const logoutUser = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send("Error while logging out.");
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