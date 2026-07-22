const Cart = require("../models/Cart");
const Order = require("../models/Order");

// Checkout
const checkout = async (req, res, next) => {

    try {

        const userId = req.session.user.id;

        // Get user's cart
        const cartItems = await Cart.find({
            user: userId,
        }).populate("product");

        // Cart is empty
        if (cartItems.length === 0) {

            return res.redirect("/cart");

        }

        let total = 0;

        const items = [];

        // Process cart items
        for (const item of cartItems) {

            // Product was deleted
            if (!item.product) {

                // Remove orphaned cart item
                await Cart.findByIdAndDelete(item._id);

                continue;

            }

            // Calculate total
            total += item.product.price * item.quantity;

            // Add product to order
            items.push({

                product: item.product._id,

                quantity: item.quantity,

                // Save price at time of purchase
                price: item.product.price,

            });

        }

        // No valid products left
        if (items.length === 0) {

            return res.redirect("/cart");

        }

        // Create Order
        await Order.create({

            user: userId,

            items,

            totalAmount: total,

            status: "Pending",

        });

        // Clear remaining cart items
        await Cart.deleteMany({

            user: userId,

        });

        // Redirect to Orders
        res.redirect("/orders");

    } catch (error) {

        next(error);

    }

};


// Show Orders
const showOrders = async (req, res, next) => {

    try {

        const orders = await Order.find({

            user: req.session.user.id,

        })
            .populate("items.product")
            .sort({

                createdAt: -1,

            });

        res.render("orders/index", {

            orders,

        });

    } catch (error) {

        next(error);

    }

};


module.exports = {

    checkout,

    showOrders,

};