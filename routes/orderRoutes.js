const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    checkout,
    showOrders,
} = require("../controllers/orderController");

router.get("/", isLoggedIn, showOrders);

router.post("/checkout", isLoggedIn, checkout);

module.exports = router;