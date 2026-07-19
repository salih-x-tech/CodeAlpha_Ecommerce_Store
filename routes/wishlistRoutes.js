const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showWishlist,
    addWishlist,
} = require("../controllers/wishlistController");

router.get("/", isLoggedIn, showWishlist);

router.get("/add/:id", isLoggedIn, addWishlist);

module.exports = router;