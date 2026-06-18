import express from "express";
import { body } from "express-validator";
import {
  forgotPassword,
  login,
  profile,
  register,
  resetPassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validationMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("role").optional().isIn(["faculty", "student"]),
    validate,
  ],
  register
);
router.post("/login", [body("email").isEmail(), body("password").notEmpty(), validate], login);
router.post("/forgot-password", [body("email").isEmail(), validate], forgotPassword);
router.post("/reset-password/:token", [body("password").isLength({ min: 6 }), validate], resetPassword);
router.get("/profile", protect, profile);

export default router;
