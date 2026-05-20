"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const apiError_1 = require("../utils/apiError");
const jwt_1 = require("../utils/jwt");
const protect = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new apiError_1.ApiError(401, "Unauthorized: token missing"));
    }
    const token = authHeader.split(" ")[1];
    try {
        const payload = (0, jwt_1.verifyToken)(token);
        req.user = payload;
        next();
    }
    catch {
        next(new apiError_1.ApiError(401, "Unauthorized: invalid token"));
    }
};
exports.protect = protect;
