const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    checkout,
    showOrders,
} = require("../controllers/orderController");

// View My Orders
router.get(
    "/",
    isLoggedIn,
    showOrders
);

// Checkout / Create Order
router.post(
    "/checkout",
    isLoggedIn,
    checkout
);

module.exports = router;