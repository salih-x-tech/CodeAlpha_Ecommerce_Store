const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/adminMiddleware");

const {
    showCategories,
    showAddCategory,
    addCategory,
    showEditCategory,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");

// Show Categories
router.get(
    "/",
    isLoggedIn,
    isAdmin,
    showCategories
);

// Add Category Page
router.get(
    "/add",
    isLoggedIn,
    isAdmin,
    showAddCategory
);

// Save Category
router.post(
    "/add",
    isLoggedIn,
    isAdmin,
    addCategory
);

// Show Edit Category Page
router.get(
    "/edit/:id",
    isLoggedIn,
    isAdmin,
    showEditCategory
);

// Update Category
router.post(
    "/edit/:id",
    isLoggedIn,
    isAdmin,
    updateCategory
);

// Delete Category
router.post(
    "/delete/:id",
    isLoggedIn,
    isAdmin,
    deleteCategory
);

module.exports = router;