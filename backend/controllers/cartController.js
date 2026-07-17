const Cart = require("../models/Cart");
const asyncHandler = require("../middleware/asyncHandler");


const addToCart = asyncHandler(async (req, res) => {
    const { product, quantity } = req.body;

    if (!product) {
        res.status(400);
        throw new Error("Product is required");
    }

    const cartItem = await Cart.create({
        user: req.user._id,
        product,
        quantity: quantity || 1,
    });

    res.status(201).json({
        success: true,
        message: "Product added to cart",
        cartItem,
    });
});


const getCart = asyncHandler(async (req, res) => {
    const cartItems = await Cart.find({ user: req.user._id })
        .populate("product")
        .populate("user", "-password");

    res.status(200).json({
        success: true,
        count: cartItems.length,
        cartItems,
    });
});


const updateCartItem = asyncHandler(async (req, res) => {
    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
        res.status(404);
        throw new Error("Cart item not found");
    }

    if (cartItem.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Access denied");
    }

    cartItem.quantity = req.body.quantity || cartItem.quantity;

    await cartItem.save();

    res.status(200).json({
        success: true,
        message: "Cart updated successfully",
        cartItem,
    });
});


const deleteCartItem = asyncHandler(async (req, res) => {
    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
        res.status(404);
        throw new Error("Cart item not found");
    }

    if (cartItem.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Access denied");
    }

    await cartItem.deleteOne();

    res.status(200).json({
        success: true,
        message: "Cart item removed successfully",
    });
});

module.exports = {
    addToCart,
    getCart,
    updateCartItem,
    deleteCartItem,
};