const User = require("../models/User");

const bcrypt = require("bcryptjs");

const showProfile = async (req, res) => {

    try {

        const user = await User.findById(req.session.user.id);

        res.render("profile/index", {
            user,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showEditProfile = async (req, res) => {

    try {

        const user = await User.findById(req.session.user.id);

        res.render("profile/edit", {
            user,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const updateProfile = async (req, res) => {

    try {

        const { name } = req.body;

        await User.findByIdAndUpdate(
            req.session.user.id,
            {
                name,
            }
        );

        req.session.user.name = name;

        res.redirect("/profile");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showChangePassword = (req, res) => {

    res.render("profile/change-password");

};

const changePassword = async (req, res) => {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword,
        } = req.body;

        const user = await User.findById(req.session.user.id);

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {

            return res.send("Current password is incorrect.");

        }

        if (newPassword !== confirmPassword) {

            return res.send("Passwords do not match.");

        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;

        await user.save();

        res.redirect("/profile");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    showProfile,
    showEditProfile,
    updateProfile,
    showChangePassword,
    changePassword,
};