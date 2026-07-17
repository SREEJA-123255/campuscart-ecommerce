const Order = require("../models/Order");
const Cart = require("../models/Cart");
const asyncHandler = require("../middleware/asyncHandler");


const placeOrder = asyncHandler(async (req, res) => {
    const { products, totalAmount } = req.body;

    if (!products || products.length === 0) {
        res.status(400);
        throw new Error("No products selected");
    }

    if (!totalAmount) {
        res.status(400);
        throw new Error("Total amount is required");
    }

    const order = await Order.create({
        user: req.user._id,
        products,
        totalAmount,
        status: "Pending",
    });

    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json({
        success: true,
        message: "Order placed successfully",
        order,
    });
});


const getOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({
        user: req.user._id,
    })
        .populate("user", "-password")
        .populate("products.product");

    res.status(200).json({
        success: true,
        count: orders.length,
        orders,
    });
});


const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id)
        .populate("user", "-password")
        .populate("products.product");

    if (!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    if (order.user._id.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Access denied");
    }

    res.status(200).json({
        success: true,
        order,
    });
});


const updateOrderStatus = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    order.status = req.body.status || order.status;

    await order.save();

    res.status(200).json({
        success: true,
        message: "Order status updated successfully",
        order,
    });
});


const deleteOrder = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    await order.deleteOne();

    res.status(200).json({
        success: true,
        message: "Order deleted successfully",
    });
});

module.exports = {
    placeOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,
    deleteOrder,
};