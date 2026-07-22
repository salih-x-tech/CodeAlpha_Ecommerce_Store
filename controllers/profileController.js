const User = require("../models/User");
const bcrypt = require("bcryptjs");


// ===============================
// Show Profile
// ===============================

const showProfile = async (req, res, next) => {

    try {

        const user = await User.findById(
            req.session.user.id
        );

        // User no longer exists
        if (!user) {

            return res.status(404).send(
                "User not found"
            );

        }

        res.render("profile/index", {
            user,
        });

    } catch (error) {

        next(error);

    }

};


// ===============================
// Show Edit Profile
// ===============================

const showEditProfile = async (req, res, next) => {

    try {

        const user = await User.findById(
            req.session.user.id
        );

        // User no longer exists
        if (!user) {

            return res.status(404).send(
                "User not found"
            );

        }

        res.render("profile/edit", {
            user,
        });

    } catch (error) {

        next(error);

    }

};


// ===============================
// Update Profile
// ===============================

const updateProfile = async (req, res, next) => {

    try {

        const { name } = req.body;

        // Check name
        if (!name || name.trim() === "") {

            return res.status(400).send(
                "Name cannot be empty."
            );

        }

        const user = await User.findById(
            req.session.user.id
        );

        // User no longer exists
        if (!user) {

            return res.status(404).send(
                "User not found"
            );

        }

        // Update name
        user.name = name.trim();

        await user.save();

        // Update session
        req.session.user.name = user.name;

        res.redirect("/profile");

    } catch (error) {

        next(error);

    }

};


// ===============================
// Show Change Password Page
// ===============================

const showChangePassword = (req, res) => {

    res.render(
        "profile/change-password"
    );

};


// ===============================
// Change Password
// ===============================

const changePassword = async (req, res, next) => {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword,
        } = req.body;


        // Check required fields
        if (
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {

            return res.status(400).send(
                "All password fields are required."
            );

        }


        // Check password length
        if (newPassword.length < 6) {

            return res.status(400).send(
                "New password must be at least 6 characters."
            );

        }


        // Check new password confirmation
        if (
            newPassword !== confirmPassword
        ) {

            return res.status(400).send(
                "Passwords do not match."
            );

        }


        // Find logged-in user
        const user = await User.findById(
            req.session.user.id
        );

        // User no longer exists
        if (!user) {

            return res.status(404).send(
                "User not found"
            );

        }


        // Check current password
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {

            return res.status(400).send(
                "Current password is incorrect."
            );

        }


        // Prevent using same password
        const isSamePassword =
            await bcrypt.compare(
                newPassword,
                user.password
            );

        if (isSamePassword) {

            return res.status(400).send(
                "New password must be different from your current password."
            );

        }


        // Hash new password
        const hashedPassword =
            await bcrypt.hash(
                newPassword,
                10
            );


        // Save new password
        user.password =
            hashedPassword;

        await user.save();


        // Redirect to profile
        res.redirect("/profile");

    } catch (error) {

        next(error);

    }

};


// ===============================
// Export Controllers
// ===============================

module.exports = {

    showProfile,

    showEditProfile,

    updateProfile,

    showChangePassword,

    changePassword,

};