const express = require("express");

const {
    addToCart,
    getCart,
    updateCartItem,
    deleteCartItem,
} = require("../controllers/cartController");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, addToCart);

router.get("/", protect, getCart);

router.put("/:id", protect, updateCartItem);

router.delete("/:id", protect, deleteCartItem);

module.exports = router;