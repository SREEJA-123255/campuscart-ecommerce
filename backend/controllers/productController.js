const Product = require("../models/Product");
const asyncHandler = require("../middleware/asyncHandler");
const { sendProductPublishedEmail } = require("../utils/email");


const addProduct = asyncHandler(async (req, res) => {
    const { name, description, price, category, image, stock } = req.body;

    if (!name || !description || !price || !category || !image) {
        res.status(400);
        throw new Error("Please fill all required fields");
    }

    const existingProduct = await Product.findOne({ name });

    if (existingProduct) {
        res.status(400);
        throw new Error("Product already exists");
    }

    const product = await Product.create({
        name,
        description,
        price,
        category,
        image,
        stock,
        user: req.user._id,
        seller: req.user.name,
    });

    // Send product published email (non-blocking)
    sendProductPublishedEmail(req.user, product);

    res.status(201).json({
        success: true,
        message: "Product added successfully",
        product,
    });
});


const getAllProducts = asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const keyword = req.query.keyword
        ? {
              name: {
                  $regex: req.query.keyword,
                  $options: "i",
              },
          }
        : {};

    const category = req.query.category
        ? {
              category: req.query.category,
          }
        : {};

    const filter = {
        ...keyword,
        ...category,
    };

    let query = Product.find(filter);

    if (req.query.sort === "low") {
        query = query.sort({ price: 1 });
    }

    if (req.query.sort === "high") {
        query = query.sort({ price: -1 });
    }

    const totalProducts = await Product.countDocuments(filter);

    const products = await query
        .skip(skip)
        .limit(limit);

    res.status(200).json({
        success: true,
        page,
        limit,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        count: products.length,
        products,
    });
});


const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    res.status(200).json({
        success: true,
        product,
    });
});


const updateProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true,
        }
    );

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: updatedProduct,
    });
});


const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    await product.deleteOne();

    res.status(200).json({
        success: true,
        message: "Product deleted successfully",
    });
});

const getMyProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: products.length,
        products,
    });
});

module.exports = {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getMyProducts,
};