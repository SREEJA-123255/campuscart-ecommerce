# CampusCart Backend

Backend for CampusCart — a student-to-student marketplace app. Built with Node.js, Express, and MongoDB.

**Developer:** Kilari Sreeja

---

## Tech Stack

Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, dotenv, cors

---

## How to Run This Project

**1. Install packages**
```bash
cd backend
npm install
```

**2. Create a `.env` file** inside the `backend` folder:
```dotenv
PORT=5000
MONGODB_URI=<ask team lead for the shared MongoDB connection string>
JWT_SECRET=<ask team lead for the shared secret key>
```
⚠️ Everyone on the team must use the **same** `MONGODB_URI` and `JWT_SECRET`. If your values are different, products and logins won't work across team members.

**3. (Optional) Add demo products**
```bash
node seed/seedProducts.js
```

**4. Start the server**
```bash
npm run dev
```
You should see:
```
MongoDB Connected
Server running on port 5000
```

---

## Main API Routes

| Method | Route | Purpose |
|---|---|---|
| POST | /api/users/register | Register a new user |
| POST | /api/users/login | Login |
| GET | /api/products | Get all products |
| POST | /api/products/add | Add a product (login required) |
| GET | /api/products/my | Get your own products |
| POST | /api/cart/add | Add to cart |
| POST | /api/wishlist/add | Add to wishlist |
| POST | /api/orders/place | Place an order |

Protected routes need a header: `Authorization: Bearer <token>`

---

## Common Errors & Fixes

| Error | Fix |
|---|---|
| `uri parameter... got "undefined"` | `.env` is missing `MONGODB_URI`, or the name is spelled wrong |
| `querySrv ECONNREFUSED` | Your WiFi is blocking MongoDB. Try mobile hotspot |
| `invalid signature` | Your `JWT_SECRET` doesn't match the team's. Fix `.env`, restart server, log in again |
| Products not visible to others | Everyone must use the same `MONGODB_URI` |

---

**Developed by Kilari Sreeja — Backend Developer, CampusCart**