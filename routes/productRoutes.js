const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");
const upload = require("../config/multer");

const {
    showAddProduct,
    addProduct,
    showProducts,
    showProductDetails,
    showEditProduct,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");
// Show All Products
router.get("/", showProducts);

// Add Product Page
router.get("/add", isLoggedIn, showAddProduct);

// Save Product
router.post(
    "/add",
    isLoggedIn,
    upload.single("image"),
    addProduct
);

router.get("/edit/:id", isLoggedIn, showEditProduct);

router.post(
    "/edit/:id",
    isLoggedIn,
    upload.single("image"),
    updateProduct
);

router.post(
    "/delete/:id",
    isLoggedIn,
    deleteProduct
);

// Product Details (Keep this LAST)
router.get("/:id", showProductDetails);

module.exports = router;