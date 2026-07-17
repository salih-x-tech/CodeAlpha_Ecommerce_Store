const Product = require("../models/Product");

// Show Add Product Page
const showAddProduct = (req, res) => {
    res.render("admin/addProduct");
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

        res.redirect("/products");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show All Products
const showProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.render("products/index", {
            products,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Product Details
const showProductDetails = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found");
        }

        res.render("products/details", {
            product,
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

        if (!product) {
            return res.status(404).send("Product not found");
        }

        res.render("admin/editProduct", {
            product,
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

        res.redirect("/products");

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

        res.redirect("/products");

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