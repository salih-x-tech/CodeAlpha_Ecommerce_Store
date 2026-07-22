require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./config/db");
const indexRoutes = require("./routes/indexRoutes");

const authRoutes = require("./routes/authRoutes");

const session = require("express-session");

const expressLayouts = require("express-ejs-layouts");

const productRoutes = require("./routes/productRoutes");

const categoryRoutes = require("./routes/categoryRoutes");

const cartRoutes = require("./routes/cartRoutes");

const orderRoutes = require("./routes/orderRoutes");

const profileRoutes = require("./routes/profileRoutes");

const wishlistRoutes = require("./routes/wishlistRoutes");

const reviewRoutes = require("./routes/reviewRoutes");

const adminRoutes = require("./routes/adminRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
    })
);

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");

app.use(expressLayouts);
app.set("layout", "layouts/main");


app.use((req, res, next) => {

    res.locals.session = req.session;

    next();

});

// Routes
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);
app.use("/profile", profileRoutes);
app.use("/wishlist", wishlistRoutes);
app.use("/reviews", reviewRoutes);
app.use("/admin", adminRoutes);


// 404 Page
app.use((req, res) => {

    res.status(404).render("errors/404");

});


// Global Error Handler
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});