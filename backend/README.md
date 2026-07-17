# CampusCart Backend

CampusCart Backend is an E-commerce platform backend developed using **Node.js, Express.js, and MongoDB**. It provides APIs for user authentication, product management, cart, wishlist, and order management.

## Developer

**Kilari Sreeja**

Role: Backend Developer

Responsibilities:
- User Authentication
- Product Management
- Cart Management
- Wishlist Management
- Order Management
- MongoDB Database Integration
- REST API Development

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- dotenv
- cors
- nodemon

---

# Project Structure

```
backend
│
├── config
│   └── db.js
│
├── controllers
│   ├── userController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── wishlistController.js
│   └── orderController.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   ├── Wishlist.js
│   └── Order.js
│
├── routes
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── wishlistRoutes.js
│   └── orderRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

---

# Features

## User Authentication

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication

---

## Product Management

- Add Product
- Get All Products
- Get Product By ID
- Update Product
- Delete Product

---

## Cart Management

- Add Product to Cart
- View Cart
- Update Cart Quantity
- Remove Cart Item

---

## Wishlist Management

- Add Product to Wishlist
- View Wishlist
- Remove Wishlist Item

---

## Order Management

- Place Order
- View All Orders
- View Order By ID

---

## Security

- JWT Protected Routes
- Password Hashing
- Environment Variables using dotenv

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/your-username/campuscart-ecommerce.git
```

Move to backend folder

```bash
cd backend
```

---

## 2. Install Packages

```bash
npm install
```

---

## 3. Create .env File

Create a `.env` file inside backend folder.

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## 4. Run Project

```bash
npm run dev
```

---

# Output

```
Server running on port 5000
MongoDB Connected
```

---

# API Endpoints

## User APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/users/register |
| POST | /api/users/login |

---

## Product APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/products/add |
| GET | /api/products |
| GET | /api/products/:id |
| PUT | /api/products/:id |
| DELETE | /api/products/:id |

---

## Cart APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/cart/add |
| GET | /api/cart |
| PUT | /api/cart/:id |
| DELETE | /api/cart/:id |

---

## Wishlist APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/wishlist/add |
| GET | /api/wishlist |
| DELETE | /api/wishlist/:id |

---

## Order APIs

| Method | Endpoint |
|---------|----------|
| POST | /api/orders/place |
| GET | /api/orders |
| GET | /api/orders/:id |

---

# Authentication

Protected APIs require a JWT Token.

Header:

```
Authorization: Bearer <JWT_TOKEN>
```

JWT token is generated after successful login.

---

# Database

MongoDB is used as the database.

Collections:

- Users
- Products
- Cart
- Wishlist
- Orders

---

# Future Improvements

- Payment Gateway Integration
- Product Search
- Product Filters
- User Profile
- Order Tracking
- Admin Dashboard

---

# Developed By

**Kilari Sreeja**

Backend Developer

CampusCart E-commerce Platform