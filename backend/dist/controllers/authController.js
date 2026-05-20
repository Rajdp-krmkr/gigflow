"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const User_1 = require("../models/User");
const asyncHandler_1 = require("../utils/asyncHandler");
const apiError_1 = require("../utils/apiError");
const jwt_1 = require("../utils/jwt");
exports.registerUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { name, email, password, role } = req.body;
    const existingUser = await User_1.User.findOne({ email });
    if (existingUser) {
        throw new apiError_1.ApiError(409, "Email already in use");
    }
    const user = await User_1.User.create({
        name,
        email,
        password,
        role: role || "sales"
    });
    const token = (0, jwt_1.signToken)({
        userId: user._id.toString(),
        role: user.role
    });
    res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    });
});
exports.loginUser = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { email, password } = req.body;
    const user = await User_1.User.findOne({ email }).select("+password");
    if (!user) {
        throw new apiError_1.ApiError(401, "Invalid email or password");
    }
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
        throw new apiError_1.ApiError(401, "Invalid email or password");
    }
    const token = (0, jwt_1.signToken)({
        userId: user._id.toString(),
        role: user.role
    });
    res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }
    });
});
