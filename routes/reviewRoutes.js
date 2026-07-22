const express = require("express");

const router = express.Router();

const { isLoggedIn } = require("../middleware/authMiddleware");

const {
    addReview,
} = require("../controllers/reviewController");


router.post(
    "/add/:id",
    isLoggedIn,
    addReview
);


module.exports = router;