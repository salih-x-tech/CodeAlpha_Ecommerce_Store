const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showCategories,
    showAddCategory,
    addCategory,
    showEditCategory,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");

router.get("/", isLoggedIn, showCategories);

router.get("/add", isLoggedIn, showAddCategory);

router.post("/add", isLoggedIn, addCategory);

// Show Edit Category
router.get(
    "/edit/:id",
    isLoggedIn,
    showEditCategory
);

// Update Category
router.post(
    "/edit/:id",
    isLoggedIn,
    updateCategory
);

// Delete Category
router.post(
    "/delete/:id",
    isLoggedIn,
    deleteCategory
);

module.exports = router;