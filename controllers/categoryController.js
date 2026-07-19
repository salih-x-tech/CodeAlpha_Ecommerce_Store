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

// Show Edit Category Page
const showEditCategory = async (req, res) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {
            return res.status(404).send("Category not found");
        }

        res.render("admin/editCategory", {
            category,
        });

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

// Update Category
const updateCategory = async (req, res) => {

    try {

        await Category.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
            }
        );

        res.redirect("/categories");

    } catch (error) {

        console.log(error);

        res.status(500).send("Server Error");

    }

};

// Delete Category
const deleteCategory = async (req, res) => {

    try {

        await Category.findByIdAndDelete(req.params.id);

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
    showEditCategory,
    updateCategory,
    deleteCategory,
};