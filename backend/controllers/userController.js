const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../middleware/asyncHandler");
const {
    sendRegistrationEmail,
    sendLoginNotificationEmail,
} = require("../utils/email");

const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );
};

const registerUser = asyncHandler(async (req, res) => {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password) {
        res.status(400);
        throw new Error("Please fill all fields");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        res.status(400);
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        mobile,
        password: hashedPassword,
    });

    // Send registration email (non-blocking)
    sendRegistrationEmail(user);

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
        },
        token: generateToken(user._id),
    });
});

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("Please provide email and password");
    }

    const user = await User.findOne({ email });

    if (!user) {
        res.status(404);
        throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        res.status(401);
        throw new Error("Invalid password");
    }

    // Send login notification email (non-blocking)
    sendLoginNotificationEmail(user);

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: generateToken(user._id),
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
        },
    });
});

module.exports = {
    registerUser,
    loginUser,
};
