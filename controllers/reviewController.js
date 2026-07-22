const Review = require("../models/Review");
const Product = require("../models/Product");

const addReview = async (req, res, next) => {

    try {

        const productId = req.params.id;

        const userId = req.session.user.id;

        const { rating, comment } = req.body;


        // Check if product exists

        const product = await Product.findById(productId);

        if (!product) {

            return res.status(404).render("errors/404");

        }


        // Check if user already reviewed this product

        const existing = await Review.findOne({

            user: userId,

            product: productId,

        });


        if (existing) {

            return res.send(
                "You have already reviewed this product."
            );

        }


        // Create review

        await Review.create({

            user: userId,

            product: productId,

            rating,

            comment,

        });


        // Redirect to product page

        res.redirect(
            "/products/" + productId
        );


    } catch (error) {

        next(error);

    }

};


module.exports = {

    addReview,

};