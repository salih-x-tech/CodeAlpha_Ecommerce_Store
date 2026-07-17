const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showCategories,
    showAddCategory,
    addCategory,
} = require("../controllers/categoryController");

router.get("/", isLoggedIn, showCategories);

router.get("/add", isLoggedIn, showAddCategory);

router.post("/add", isLoggedIn, addCategory);

module.exports = router;