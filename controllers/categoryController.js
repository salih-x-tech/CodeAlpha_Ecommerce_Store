const Category = require("../models/Category");

// Show Categories
const showCategories = async (req, res) => {
    try {
        const categories = await Category.find();

        res.render("admin/categories", {
            categories,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

// Show Add Category Page
const showAddCategory = (req, res) => {
    res.render("admin/addCategory");
};

// Save Category
const addCategory = async (req, res) => {
    try {
        await Category.create({
            name: req.body.name,
        });

        res.redirect("/categories");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
};

module.exports = {
    showCategories,
    showAddCategory,
    addCategory,
};