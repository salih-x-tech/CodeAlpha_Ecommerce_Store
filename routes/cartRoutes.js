const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
} = require("../controllers/cartController");

router.get("/", isLoggedIn, showCart);

router.post("/add/:id", isLoggedIn, addToCart);

router.get("/increase/:id", isLoggedIn, increaseQuantity);

router.get("/decrease/:id", isLoggedIn, decreaseQuantity);

router.get("/remove/:id", isLoggedIn, removeItem);

module.exports = router;