const Cart = require("../models/Cart");

const Product = require("../models/Product");
// Show Cart
const showCart = async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.session.user.id,
        }).populate("product");

        let grandTotal = 0;

        cartItems.forEach(item => {
            grandTotal += item.product.price * item.quantity;
        });

        res.render("cart/index", {
            cartItems,
            grandTotal,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

// Add To Cart
const addToCart = async (req, res) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;
        console.log("Session User:", req.session.user);

        const existingItem = await Cart.findOne({
            user: userId,
            product: productId,
        });

        if (existingItem) {

            existingItem.quantity += 1;

            await existingItem.save();

        } else {

            await Cart.create({
                user: userId,
                product: productId,
                quantity: 1,
            });

        }

        res.redirect("/cart");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const increaseQuantity = async (req, res) => {

    try {

        const cart = await Cart.findById(req.params.id);

        cart.quantity += 1;

        await cart.save();

        res.redirect("/cart");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const decreaseQuantity = async (req, res) => {

    try {

        const cart = await Cart.findById(req.params.id);

        if (cart.quantity > 1) {

            cart.quantity -= 1;

            await cart.save();

        }

        res.redirect("/cart");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const removeItem = async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.redirect("/cart");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    showCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
};