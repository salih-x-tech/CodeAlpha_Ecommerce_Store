const User = require("../models/User");
const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const Review = require("../models/Review");
const Cart = require("../models/Cart");
const Wishlist = require("../models/Wishlist");

// Admin Dashboard
const showDashboard = async (req, res, next) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalProducts = await Product.countDocuments();

        const totalCategories = await Category.countDocuments();

        const totalOrders = await Order.countDocuments();

        const totalReviews = await Review.countDocuments();

        const orders = await Order.find();

        let totalRevenue = 0;

        orders.forEach(order => {

            totalRevenue += order.totalAmount || 0;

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

        next(error);

    }

};

// Show All Users
const showUsers = async (req, res, next) => {

    try {

        const users = await User.find().sort({
            createdAt: -1,
        });

        res.render("admin/users", {
            users,
        });

    } catch (error) {

        next(error);

    }

};

// Delete User
const deleteUser = async (req, res, next) => {

    try {

        if (req.params.id === req.session.user.id) {

            return res.send("You cannot delete your own admin account.");

        }

        const user = await User.findById(req.params.id);

        if (!user) {

            return res.status(404).render("errors/404");

        }

        // Remove user's cart items
        await Cart.deleteMany({
            user: req.params.id,
        });

        // Remove user's wishlist items
        await Wishlist.deleteMany({
            user: req.params.id,
        });

        // Remove user's reviews
        await Review.deleteMany({
            user: req.params.id,
        });

        // Delete user
        await User.findByIdAndDelete(req.params.id);

        res.redirect("/admin/users");

    } catch (error) {

        next(error);

    }

};

// Show Orders
const showOrders = async (req, res, next) => {

    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .sort({
                createdAt: -1,
            });

        res.render("admin/orders", {
            orders,
        });

    } catch (error) {

        next(error);

    }

};

// Update Order Status
const updateOrderStatus = async (req, res, next) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).render("errors/404");

        }

        order.status = req.body.status;

        await order.save();

        res.redirect("/admin/orders");

    } catch (error) {

        next(error);

    }

};

// Show Products
const showProducts = async (req, res, next) => {

    try {

        const products = await Product.find()
            .populate("category")
            .sort({
                createdAt: -1,
            });

        res.render("admin/products", {
            products,
        });

    } catch (error) {

        next(error);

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