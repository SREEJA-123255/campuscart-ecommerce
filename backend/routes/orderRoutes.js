const express = require("express");

const {
    placeOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,
    deleteOrder,
} = require("../controllers/orderController");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/place", protect, placeOrder);

router.get("/", protect, getOrders);

router.get("/:id", protect, getOrderById);

router.put("/:id", protect, updateOrderStatus);

router.delete("/:id", protect, deleteOrder);

module.exports = router;