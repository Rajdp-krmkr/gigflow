"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const express_validator_1 = require("express-validator");
const authController_1 = require("../controllers/authController");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)();
router.post("/register", [
    (0, express_validator_1.body)("name").trim().notEmpty().withMessage("Name is required"),
    (0, express_validator_1.body)("email").isEmail().withMessage("A valid email is required"),
    (0, express_validator_1.body)("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),
    (0, express_validator_1.body)("role")
        .optional()
        .isIn(["admin", "sales"])
        .withMessage("Role must be admin or sales"),
    validateRequest_1.validateRequest
], authController_1.registerUser);
router.post("/login", [
    (0, express_validator_1.body)("email").isEmail().withMessage("A valid email is required"),
    (0, express_validator_1.body)("password").notEmpty().withMessage("Password is required"),
    validateRequest_1.validateRequest
], authController_1.loginUser);
exports.default = router;
