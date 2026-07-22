# 🛒 CodeAlpha Store

A modern, full-stack e-commerce web application built with **Node.js, Express.js, MongoDB, Mongoose, and EJS**.

CodeAlpha Store provides a complete online shopping experience with user authentication, product management, search and filtering, wishlist, shopping cart, checkout, order management, product reviews, and an admin dashboard.

---

## 🚀 Live Project

> Add your deployed project URL here when you deploy the application.

🔗 **Live Demo:** Coming Soon

---

## 📌 Project Overview

CodeAlpha Store is a full-stack e-commerce application designed to demonstrate real-world web development concepts and backend architecture.

The application supports two main user roles:

- 👤 **Customer**
- 👨‍💼 **Administrator**

Customers can browse products, manage their wishlist and cart, place orders, write reviews, and manage their profiles.

Administrators can manage products, categories, users, and orders from the admin dashboard.

---

# ✨ Features

## 👤 User Features

- 🔐 User Registration
- 🔑 Secure Login & Logout
- 🛡️ Session-Based Authentication
- 👥 Role-Based Authorization
- 👤 User Dashboard
- 📝 Edit Profile
- 🔒 Change Password
- 📦 View Order History
- ❤️ Wishlist Management
- 🛒 Shopping Cart
- 🛍️ Checkout System
- ⭐ Product Reviews & Ratings

---

## 🛍️ Product Features

- 📦 Browse All Products
- 🔍 Product Search
- 🗂️ Category Filtering
- 💰 Price Sorting
- 🆕 Newest Product Sorting
- 📅 Oldest Product Sorting
- 🖼️ Product Image Upload
- 📄 Product Details Page
- ⭐ Average Product Rating
- 💬 Customer Reviews
- 📊 Stock Availability

---

## 🛒 Shopping Cart

Users can:

- Add products to cart
- Increase product quantity
- Decrease product quantity
- Remove products
- View cart total
- Checkout their cart

---

## ❤️ Wishlist

Users can:

- Add products to wishlist
- View saved products
- Remove products from wishlist

---

## 📦 Order Management

Customers can:

- Place orders
- View order history
- View order details
- Track order status

Supported order statuses:

- `Pending`
- `Shipped`
- `Delivered`

---

# 👨‍💼 Admin Features

The admin dashboard provides management functionality for:

### 📊 Dashboard

- Total Users
- Total Products
- Total Categories
- Total Orders
- Total Reviews
- Revenue Overview

### 👥 User Management

- View registered users
- Delete users
- Prevent admin from deleting their own account

### 📦 Product Management

- Add products
- Edit products
- Delete products
- Upload product images
- Manage stock
- Assign categories

### 🗂️ Category Management

- Create categories
- Edit categories
- Delete categories

### 🚚 Order Management

- View all customer orders
- View customer information
- Update order status
- Monitor order history

---

# 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- EJS
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Authentication & Security

- Express Session
- bcrypt / bcryptjs
- Role-Based Authorization
- Express Validator

### File Uploads

- Multer

### Development Tools

- Nodemon
- Morgan
- dotenv
- Method Override
- Connect Flash

---

# 🏗️ Project Architecture

The project follows an **MVC (Model-View-Controller)** architecture.

```text
CodeAlpha_Ecommerce_Store
│
├── config/
│   ├── db.js
│   └── multer.js
│
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── cartController.js
│   ├── categoryController.js
│   ├── orderController.js
│   ├── productController.js
│   ├── profileController.js
│   ├── reviewController.js
│   └── wishlistController.js
│
├── middleware/
│   ├── adminMiddleware.js
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── Cart.js
│   ├── Category.js
│   ├── Order.js
│   ├── Product.js
│   ├── Review.js
│   ├── User.js
│   └── Wishlist.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   ├── cartRoutes.js
│   ├── categoryRoutes.js
│   ├── orderRoutes.js
│   ├── productRoutes.js
│   ├── profileRoutes.js
│   ├── reviewRoutes.js
│   └── wishlistRoutes.js
│
├── validations/
│
├── public/
│   ├── css/
│   ├── js/
│   ├── uploads/
│   └── screenshots/
│
├── views/
│   ├── admin/
│   ├── auth/
│   ├── cart/
│   ├── categories/
│   ├── errors/
│   ├── layouts/
│   ├── orders/
│   ├── products/
│   ├── profile/
│   ├── wishlist/
│   ├── partials/
│   └── home.ejs
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md