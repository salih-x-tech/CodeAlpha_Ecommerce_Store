const User = require("../models/User");
const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const Review = require("../models/Review");

const showDashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalCategories = await Category.countDocuments();

        const totalOrders = await Order.countDocuments();

        const totalReviews = await Review.countDocuments();

        const orders = await Order.find();

        let totalRevenue = 0;

        orders.forEach(order => {

            totalRevenue += order.totalPrice;

        });

        res.render("admin/dashboard", {

            totalUsers,

            totalProducts,

            totalCategories,

            totalOrders,

            totalReviews,

            totalRevenue,

        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showUsers = async (req, res) => {

    try {

        const users = await User.find().sort({
            createdAt: -1,
        });

        res.render("admin/users", {
            users,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const deleteUser = async (req, res) => {

    try {

        if (req.params.id === req.session.user.id) {

            return res.send("You cannot delete your own admin account.");

        }

        await User.findByIdAndDelete(req.params.id);

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showOrders = async (req, res) => {

    try {

        const orders = await Order
            .find()
            .populate("user", "name email")
            .sort({
                createdAt: -1,
            });

        res.render("admin/orders", {
            orders,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const updateOrderStatus = async (req, res) => {

    try {

        await Order.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status,
            }
        );

        res.redirect("/admin/orders");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showProducts = async (req, res) => {

    try {

        const products = await Product
            .find()
            .populate("category")
            .sort({
                createdAt: -1,
            });

        res.render("admin/products", {
            products,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    showDashboard,
    showUsers,
    deleteUser,
    showOrders,
    updateOrderStatus,
    showProducts,
};