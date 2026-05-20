import { Router } from "express";
import { body } from "express-validator";
import { loginUser, registerUser } from "../controllers/authController";
import { validateRequest } from "../middleware/validateRequest";

const router = Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("A valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role")
      .optional()
      .isIn(["admin", "sales"])
      .withMessage("Role must be admin or sales"),
    validateRequest
  ],
  registerUser
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("A valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
    validateRequest
  ],
  loginUser
);

export default router;
