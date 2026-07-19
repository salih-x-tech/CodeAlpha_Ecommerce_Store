const Review = require("../models/Review");

const addReview = async (req, res) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;

        const { rating, comment } = req.body;

        const existing = await Review.findOne({
            user: userId,
            product: productId,
        });

        if (existing) {

            return res.send("You have already reviewed this product.");

        }

        await Review.create({

            user: userId,

            product: productId,

            rating,

            comment,

        });

        res.redirect("/products/" + productId);

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

module.exports = {
    addReview,
};