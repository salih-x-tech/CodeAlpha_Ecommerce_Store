const Wishlist = require("../models/Wishlist");


// Show Wishlist
const showWishlist = async (req, res, next) => {

    try {

        const userId = req.session.user.id;

        const wishlist = await Wishlist.find({
            user: userId,
        }).populate("product");

        // Find wishlist items with valid products
        const validWishlist = wishlist.filter(
            item => item.product
        );

        // Find wishlist items with deleted products
        const invalidWishlist = wishlist.filter(
            item => !item.product
        );

        // Remove orphaned wishlist records
        if (invalidWishlist.length > 0) {

            await Wishlist.deleteMany({
                _id: {
                    $in: invalidWishlist.map(item => item._id),
                },
                user: userId,
            });

        }

        res.render("wishlist/index", {

            wishlist: validWishlist,

        });

    } catch (error) {

        next(error);

    }

};


// Add to Wishlist
const addWishlist = async (req, res, next) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;

        // Check if product is already in wishlist
        const exists = await Wishlist.findOne({

            user: userId,

            product: productId,

        });

        // Add only if it doesn't exist
        if (!exists) {

            await Wishlist.create({

                user: userId,

                product: productId,

            });

        }

        res.redirect("/wishlist");

    } catch (error) {

        next(error);

    }

};


// Remove from Wishlist
const removeWishlist = async (req, res, next) => {

    try {

        const userId = req.session.user.id;

        // Delete only the logged-in user's wishlist item
        const wishlistItem = await Wishlist.findOneAndDelete({

            _id: req.params.id,

            user: userId,

        });

        if (!wishlistItem) {

            return res.status(404).send(
                "Wishlist item not found"
            );

        }

        res.redirect("/wishlist");

    } catch (error) {

        next(error);

    }

};


module.exports = {

    showWishlist,

    addWishlist,

    removeWishlist,

};