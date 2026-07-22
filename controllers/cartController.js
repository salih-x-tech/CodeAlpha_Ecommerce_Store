const Cart = require("../models/Cart");

// Show Cart
const showCart = async (req, res, next) => {

    try {

        const cartItems = await Cart.find({
            user: req.session.user.id,
        }).populate("product");

        // Remove invalid cart items
        const validCartItems = cartItems.filter(item => item.product);

        let grandTotal = 0;

        validCartItems.forEach(item => {

            grandTotal += item.product.price * item.quantity;

        });

        res.render("cart/index", {
            cartItems: validCartItems,
            grandTotal,
        });

    } catch (error) {

        next(error);

    }

};


// Add To Cart
const addToCart = async (req, res, next) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;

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

        next(error);

    }

};


// Increase Quantity
const increaseQuantity = async (req, res, next) => {

    try {

        const cart = await Cart.findOne({
            _id: req.params.id,
            user: req.session.user.id,
        });

        if (!cart) {

            return res.status(404).send("Cart item not found");

        }

        cart.quantity += 1;

        await cart.save();

        res.redirect("/cart");

    } catch (error) {

        next(error);

    }

};


// Decrease Quantity
const decreaseQuantity = async (req, res, next) => {

    try {

        const cart = await Cart.findOne({
            _id: req.params.id,
            user: req.session.user.id,
        });

        if (!cart) {

            return res.status(404).send("Cart item not found");

        }

        if (cart.quantity > 1) {

            cart.quantity -= 1;

            await cart.save();

        }

        res.redirect("/cart");

    } catch (error) {

        next(error);

    }

};


// Remove Item
const removeItem = async (req, res, next) => {

    try {

        const cart = await Cart.findOneAndDelete({
            _id: req.params.id,
            user: req.session.user.id,
        });

        if (!cart) {

            return res.status(404).send("Cart item not found");

        }

        res.redirect("/cart");

    } catch (error) {

        next(error);

    }

};


module.exports = {
    showCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
};