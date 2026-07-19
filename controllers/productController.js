const Product = require("../models/Product");
const Review = require("../models/Review");
const Category = require("../models/Category");
// Show Add Product Page
const showAddProduct = async (req, res) => {
    try {

        const categories = await Category.find();

        res.render("admin/addProduct", {
            categories,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Save Product
const addProduct = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        const { name, description, price, category, stock } = req.body;

        if (!req.file) {
            return res.status(400).send("No image uploaded.");
        }

        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            image: req.file.filename,
        });

        await product.save();

        res.redirect("/admin/products");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show All Products
const showProducts = async (req, res) => {
    try {

        const search = req.query.search || "";

        const category = req.query.category || "";

        const sort = req.query.sort || "";

        const filter = {
            name: {
                $regex: search,
                $options: "i",
            },
        };

        if (category) {
            filter.category = category;
        }

        let query = Product.find(filter).populate("category");

        if (sort === "low") {
            query = query.sort({ price: 1 });
        } else if (sort === "high") {
            query = query.sort({ price: -1 });
        } else if (sort === "new") {
            query = query.sort({ createdAt: -1 });
        } else if (sort === "old") {
            query = query.sort({ createdAt: 1 });
        }

        const products = await query;

        const categories = await Category.find();

        res.render("products/index", {
            products,
            search,
            category,
            categories,
            sort,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Product Details
const showProductDetails = async (req, res) => {

    try {

        const product = await Product
            .findById(req.params.id)
            .populate("category");

        if (!product) {

            return res.status(404).send("Product not found");

        }

        const reviews = await Review
            .find({
                product: product._id,
            })
            .populate("user", "name")
            .sort({
                createdAt: -1,
            });

        let averageRating = 0;

        if (reviews.length > 0) {

            const total = reviews.reduce((sum, review) => {

                return sum + review.rating;

            }, 0);

            averageRating = (total / reviews.length).toFixed(1);

        }

        res.render("products/details", {

            product,

            reviews,

            averageRating,

        });

            } catch (error) {

                console.log(error);

                res.status(500).send("Server Error");

            }

        };

// Show Edit Product Page
const showEditProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        const categories = await Category.find();

        if (!product) {
            return res.status(404).send("Product not found");
        }

        res.render("admin/editProduct", {
            product,
            categories,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};


// Update Product
const updateProduct = async (req, res) => {
    try {

        const { name, description, price, category, stock } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found");
        }

        product.name = name;
        product.description = description;
        product.price = price;
        product.category = category;
        product.stock = stock;

        if (req.file) {
            product.image = req.file.filename;
        }

        await product.save();

        res.redirect("/admin/products");

    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Delete Product
const deleteProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found");
        }

        await Product.findByIdAndDelete(req.params.id);

        res.redirect("/admin/products");

    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

module.exports = {
    showAddProduct,
    addProduct,
    showProducts,
    showProductDetails,
    showEditProduct,
    updateProduct,
    deleteProduct,
};