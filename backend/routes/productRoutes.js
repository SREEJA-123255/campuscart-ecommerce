const express = require("express");

const {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getMyProducts,
} = require("../controllers/productController");

const {
    protect,
    admin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, addProduct);

router.get("/my", protect, getMyProducts);

router.get("/", getAllProducts);

router.get("/:id", getProductById);

router.put("/:id", protect, admin, updateProduct);

router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;
