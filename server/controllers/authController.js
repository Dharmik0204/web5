import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Faculty from "../models/Faculty.js";

const signToken = (id, role) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured on the server");
  }
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const sanitizeUser = (user) => {
  const obj = user.toObject();
  delete obj.password;
  return obj;
};

const normalizeEmail = (email = "") => email.trim().toLowerCase();

export const register = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { name, password, role = "student", rollNumber } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!name?.trim()) {
      await session.abortTransaction();
      return res.status(400).json({ success: false, message: "Name is required" });
    }
    if (!email) {
      await session.abortTransaction();
      return res.status(400).json({ success: false, message: "Valid email is required" });
    }
    if (!password || password.length < 6) {
      await session.abortTransaction();
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    const allowedRole = ["student", "faculty"].includes(role) ? role : "student";

    const exists = await User.findOne({ email }).session(session);
    if (exists) {
      await session.abortTransaction();
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [user] = await User.create(
      [
        {
          name: name.trim(),
          email,
          password: hashedPassword,
          role: allowedRole,
        },
      ],
      { session }
    );

    if (allowedRole === "student") {
      await Student.create(
        [
          {
            user: user._id,
            rollNumber: rollNumber?.trim() || `STU${Date.now()}${Math.floor(Math.random() * 1000)}`,
            semester: 1,
          },
        ],
        { session }
      );
    }

    if (allowedRole === "faculty") {
      await Faculty.create(
        [
          {
            user: user._id,
            employeeId: `FAC${Date.now()}${Math.floor(Math.random() * 1000)}`,
            department: "General",
            designation: "Faculty",
          },
        ],
        { session }
      );
    }

    await session.commitTransaction();

    const token = signToken(user._id, user.role);
    res.status(201).json({ success: true, token, user: sanitizeUser(user) });
  } catch (error) {
    await session.abortTransaction();
    console.error("Register error:", error.message);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern || {})[0] || "field";
      return res.status(409).json({
        success: false,
        message: `${field} already exists. Try a different value.`,
      });
    }

    res.status(500).json({ success: false, message: error.message || "Registration failed" });
  } finally {
    session.endSession();
  }
};

export const login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = signToken(user._id, user.role);
    res.json({ success: true, token, user: sanitizeUser(user) });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ success: false, message: error.message || "Login failed" });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const resetToken = crypto.randomBytes(24).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 1000 * 60 * 30);
    await user.save();

    res.json({
      success: true,
      message: "Reset token generated. Integrate email service for production.",
      resetToken,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || "Request failed" });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });
    if (!user) return res.status(400).json({ success: false, message: "Invalid or expired token" });

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || "Reset failed" });
  }
};

export const profile = async (req, res) => {
  res.json({ success: true, user: req.user });
};
