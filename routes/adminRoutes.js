const express = require("express");

const router = express.Router();

const { isAdmin } = require("../middleware/adminMiddleware");

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    showDashboard,
    showUsers,
    deleteUser,
    showOrders,
    updateOrderStatus,
    showProducts,
} = require("../controllers/adminController");

// Admin Dashboard
router.get(
    "/dashboard",
    isLoggedIn,
    isAdmin,
    showDashboard
);

router.get(
    "/users",
    isLoggedIn,
    isAdmin,
    showUsers
);

router.get(
    "/orders",
    isLoggedIn,
    isAdmin,
    showOrders
);

router.post(
    "/orders/update/:id",
    isLoggedIn,
    isAdmin,
    updateOrderStatus
);

router.get(
    "/products",
    isLoggedIn,
    isAdmin,
    showProducts
);

router.get(
    "/users/delete/:id",
    isLoggedIn,
    isAdmin,
    deleteUser
);



module.exports = router;