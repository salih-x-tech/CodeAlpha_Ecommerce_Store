const Category = require("../models/Category");

// Show Categories
const showCategories = async (req, res, next) => {

    try {

        const categories = await Category.find();

        res.render("admin/categories", {
            categories,
        });

    } catch (error) {

        next(error);

    }

};

// Show Add Category Page
const showAddCategory = (req, res, next) => {

    try {

        res.render("admin/addCategory");

    } catch (error) {

        next(error);

    }

};

// Save Category
const addCategory = async (req, res, next) => {

    try {

        await Category.create({
            name: req.body.name,
        });

        res.redirect("/categories");

    } catch (error) {

        next(error);

    }

};

// Show Edit Category Page
const showEditCategory = async (req, res, next) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).render("errors/404");

        }

        res.render("admin/editCategory", {
            category,
        });

    } catch (error) {

        next(error);

    }

};

// Update Category
const updateCategory = async (req, res, next) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).render("errors/404");

        }

        category.name = req.body.name;

        await category.save();

        res.redirect("/categories");

    } catch (error) {

        next(error);

    }

};

// Delete Category
const deleteCategory = async (req, res, next) => {

    try {

        const category = await Category.findById(req.params.id);

        if (!category) {

            return res.status(404).render("errors/404");

        }

        await Category.findByIdAndDelete(req.params.id);

        res.redirect("/categories");

    } catch (error) {

        next(error);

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