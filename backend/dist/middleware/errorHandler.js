"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.notFound = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const apiError_1 = require("../utils/apiError");
const notFound = (req, _res, next) => {
    next(new apiError_1.ApiError(404, `Route not found: ${req.originalUrl}`));
};
exports.notFound = notFound;
const errorHandler = (error, _req, res, _next) => {
    if (error instanceof apiError_1.ApiError) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message
        });
        return;
    }
    if (error instanceof mongoose_1.default.Error.CastError) {
        res.status(400).json({
            success: false,
            message: "Invalid resource id"
        });
        return;
    }
    if (error.code === 11000) {
        res.status(409).json({
            success: false,
            message: "Duplicate value found"
        });
        return;
    }
    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};
exports.errorHandler = errorHandler;
