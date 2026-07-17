const express = require("express");

const {
    registerUser,
    loginUser,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", protect, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }
    res.status(200).json({ success: true, user });
}));

module.exports = router;
