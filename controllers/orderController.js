const Cart = require("../models/Cart");
const Order = require("../models/Order");

const checkout = async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.session.user.id,
        }).populate("product");

        if (cartItems.length === 0) {
            return res.redirect("/cart");
        }

        let total = 0;

        const items = [];

        cartItems.forEach(item => {

            total += item.product.price * item.quantity;

            items.push({
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price,
            });

        });

        await Order.create({
            user: req.session.user.id,
            items,
            totalAmount: total,
        });

        await Cart.deleteMany({
            user: req.session.user.id,
        });

        res.redirect("/orders");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const showOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.session.user.id,
        })
            .populate("items.product")
            .sort({ createdAt: -1 });

        res.render("orders/index", {
            orders,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    checkout,
    showOrders,
};