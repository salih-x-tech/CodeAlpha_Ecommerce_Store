const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {

    showWishlist,

    addWishlist,

    removeWishlist,

} = require("../controllers/wishlistController");

router.get("/", isLoggedIn, showWishlist);

router.get("/add/:id", isLoggedIn, addWishlist);

router.get("/remove/:id", isLoggedIn, removeWishlist);

module.exports = router;