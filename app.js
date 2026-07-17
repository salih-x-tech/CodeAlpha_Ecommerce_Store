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

// Routes
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});