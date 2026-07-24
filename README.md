# 🛒 CodeAlpha Ecommerce Store

A modern, full-stack e-commerce web application built with **Node.js, Express.js, MongoDB, and EJS**.

CodeAlpha Ecommerce Store provides a complete online shopping experience with user authentication, product management, shopping cart, wishlist, orders, reviews, categories, and an admin dashboard.

> 🚀 Developed as part of my full-stack web development journey and CodeAlpha project work.

## 🚀 Live Demo

🌐 [Visit the Live Website](https://codealphaecommercestore-production-d574.up.railway.app)

## 📸 Project Preview

![Home Page](public/screenshots/home.png)

## ✨ Features

### 👤 User Features

- 🔐 User registration and login
- 🔒 Secure password hashing
- 🛡️ Session-based authentication
- 👤 User profile management
- ✏️ Edit profile information
- 🔑 Change password
- ❤️ Add and remove products from wishlist
- 🛒 Add products to cart
- 📦 Place and manage orders
- ⭐ Product reviews and ratings
- 🔍 Search products
- 🗂️ Filter products by category
- ↕️ Sort products by price and date

### 👨‍💼 Admin Features

- 📊 Admin dashboard
- 📦 Manage products
- ➕ Add new products
- ✏️ Edit products
- 🗑️ Delete products
- 🗂️ Manage product categories
- 👥 Manage users
- 📋 Manage customer orders
- 🖼️ Product image uploads
- 🛡️ Role-based access control

### 🎨 UI & UX

- 📱 Responsive design
- 🎯 Modern Bootstrap-based interface
- 🧭 Responsive navigation
- ⚠️ Custom 404 and 500 error pages
- ✅ Form validation and error handling
- 📸 Product screenshots and visual documentation

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- EJS (Embedded JavaScript Templates)

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Authentication & Security

- Express Session
- bcrypt / bcryptjs
- Role-Based Access Control
- Express Validator

### File Uploads

- Multer

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Nodemon
- Postman / Thunder Client

## 📁 Project Structure

```text
CodeAlpha_Ecommerce_Store/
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
│   ├── errorHandler.js
│   └── ...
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
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── screenshots/
│   └── uploads/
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
│   └── authValidation.js
│
├── views/
│   ├── admin/
│   ├── auth/
│   ├── errors/
│   ├── layouts/
│   ├── orders/
│   ├── partials/
│   ├── products/
│   ├── profile/
│   └── wishlist/
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md


## 🚀 Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/salih-x-tech/CodeAlpha_Ecommerce_Store.git
```

### 2. Navigate to the Project Directory

```bash
cd CodeAlpha_Ecommerce_Store
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

SESSION_SECRET=your_session_secret
```

Replace the values with your own configuration.

> ⚠️ Never commit your `.env` file to GitHub. Make sure `.env` is included in `.gitignore`.

### 5. Start the Development Server

```bash
npm run dev
```

The application will run at:

```text
http://localhost:3000
```

### 6. Start the Production Server

```bash
npm start
```

---

## 📸 Screenshots

### 🏠 Home Page

![Home Page](public/screenshots/home.png)

### 🔐 Authentication

#### Login

![Login Page](public/screenshots/login.png)

#### Register

![Register Page](public/screenshots/register.png)

### 🛍️ Products

![Products](public/screenshots/products.png)

### 🔎 Product Search

![Product Search](public/screenshots/product-search.png)

### 🗂️ Category Filter

![Category Filter](public/screenshots/product-category-filter.png)

### 📦 Product Details

![Product Details](public/screenshots/product-details.png)

### ⭐ Product Reviews

![Product Reviews](public/screenshots/product-reviews.png)

### 🛒 Shopping Cart

![Shopping Cart](public/screenshots/cart.png)

### ❤️ Wishlist

![Wishlist](public/screenshots/wishlist.png)

### 📦 Orders

![Orders](public/screenshots/orders.png)

### 👤 User Profile

![User Profile](public/screenshots/profile.png)

### 📊 User Dashboard

![User Dashboard](public/screenshots/user-dashboard.png)

### 👨‍💼 Admin Dashboard

![Admin Dashboard](public/screenshots/admin-dashboard.png)

### 📋 Admin Orders

![Admin Orders](public/screenshots/admin-orders.png)

---

## 🔄 Application Workflow

### 👤 Customer Workflow

1. User visits the CodeAlpha Ecommerce Store.
2. User creates an account or logs in.
3. User browses available products.
4. User searches or filters products by category.
5. User views detailed product information.
6. User adds products to the wishlist or shopping cart.
7. User reviews cart items and proceeds with the order.
8. User can view and manage their orders.
9. User can submit product reviews and ratings.
10. User can manage their profile and change their password.

### 👨‍💼 Admin Workflow

1. Admin logs into the application.
2. Admin accesses the admin dashboard.
3. Admin manages products and categories.
4. Admin adds new products with images.
5. Admin edits or deletes products.
6. Admin views and manages customer orders.
7. Admin accesses protected administrative features through role-based authorization.

---

## 🔒 Security & Validation

The application includes several security and validation measures to improve reliability and protect user data.

- 🔐 Passwords are securely hashed before being stored in the database.
- 🛡️ Session-based authentication protects user accounts.
- 👨‍💼 Role-based access control restricts admin-only features.
- 🚫 Protected routes prevent unauthorized users from accessing restricted pages.
- ✅ Server-side input validation is implemented for authentication forms.
- ⚠️ Validation errors are displayed to users with clear error messages.
- 🧹 Centralized error-handling middleware manages application errors.
- 📄 Custom 404 and 500 error pages improve the user experience.
- 🔑 Sensitive environment variables are stored in `.env`.
- 🚫 `.env` is excluded from Git tracking using `.gitignore`.
- 🖼️ Multer is used to handle product image uploads.
- 🔄 Related cart, wishlist, and review data is cleaned up when products are deleted.

---

## 🚀 Future Improvements

The project can be further enhanced with the following features:

- 💳 Online payment gateway integration
- 📧 Email notifications for registration and orders
- 📦 Real-time order tracking
- 🔄 Order cancellation and return management
- 🔎 Advanced product filtering and pagination
- ⭐ Review editing and deletion
- 🛍️ Multiple product images
- ☁️ Cloud-based image storage
- 📱 Progressive Web App (PWA) support
- 🌐 Deployment to a cloud hosting platform
- 📊 Advanced admin analytics and sales reports
- 🔔 Real-time notifications

---

## 👨‍💻 Author

**Salih Hayat**

BS Computer Science Student | Full-Stack Web Development Learner

I built this project as part of my journey to strengthen my skills in backend development, database integration, authentication, and full-stack web application development.

### 🔗 Connect With Me

- GitHub: https://github.com/salih-x-tech
- LinkedIn: https://www.linkedin.com/in/salih-hayat-dev/
- X (Twitter): https://x.com/salih_haya2241
- Instagram: https://www.instagram.com/salihxtech/

---

## ⭐ Support

If you found this project helpful or interesting, consider giving it a ⭐ on GitHub.

Thanks for checking out **CodeAlpha Ecommerce Store**! 🚀