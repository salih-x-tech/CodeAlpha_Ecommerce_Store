const Wishlist = require("../models/Wishlist");

const showWishlist = async (req, res) => {

    try {

        const wishlist = await Wishlist.find({
            user: req.session.user.id,
        }).populate("product");

        res.render("wishlist/index", {
            wishlist,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const addWishlist = async (req, res) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;

        const exists = await Wishlist.findOne({
            user: userId,
            product: productId,
        });

        if (!exists) {

            await Wishlist.create({
                user: userId,
                product: productId,
            });

        }

        res.redirect("/wishlist");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

const removeWishlist = async (req, res) => {

    try {

        await Wishlist.findByIdAndDelete(req.params.id);

        res.redirect("/wishlist");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    showWishlist,
    addWishlist,
    removeWishlist,
};