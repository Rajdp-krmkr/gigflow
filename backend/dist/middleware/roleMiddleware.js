"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRoles = void 0;
const apiError_1 = require("../utils/apiError");
const authorizeRoles = (...roles) => {
    return (req, _res, next) => {
        if (!req.user) {
            return next(new apiError_1.ApiError(401, "Unauthorized"));
        }
        if (!roles.includes(req.user.role)) {
            return next(new apiError_1.ApiError(403, "Forbidden: insufficient permissions"));
        }
        next();
    };
};
exports.authorizeRoles = authorizeRoles;
