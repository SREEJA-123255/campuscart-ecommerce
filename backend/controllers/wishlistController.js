const Wishlist = require("../models/Wishlist");
const asyncHandler = require("../middleware/asyncHandler");


const addToWishlist = asyncHandler(async (req, res) => {
    const { product } = req.body;

    if (!product) {
        res.status(400);
        throw new Error("Product is required");
    }

    const existingItem = await Wishlist.findOne({
        user: req.user._id,
        product,
    });

    if (existingItem) {
        res.status(400);
        throw new Error("Product already exists in wishlist");
    }

    const wishlistItem = await Wishlist.create({
        user: req.user._id,
        product,
    });

    res.status(201).json({
        success: true,
        message: "Product added to wishlist",
        wishlistItem,
    });
});


const getWishlist = asyncHandler(async (req, res) => {
    const wishlist = await Wishlist.find({
        user: req.user._id,
    })
        .populate("product")
        .populate("user", "-password");

    res.status(200).json({
        success: true,
        count: wishlist.length,
        wishlist,
    });
});


const deleteWishlistItem = asyncHandler(async (req, res) => {
    const wishlistItem = await Wishlist.findById(req.params.id);

    if (!wishlistItem) {
        res.status(404);
        throw new Error("Wishlist item not found");
    }

    if (wishlistItem.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Access denied");
    }

    await wishlistItem.deleteOne();

    res.status(200).json({
        success: true,
        message: "Wishlist item removed successfully",
    });
});

module.exports = {
    addToWishlist,
    getWishlist,
    deleteWishlistItem,
};