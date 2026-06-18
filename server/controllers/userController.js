import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Faculty from "../models/Faculty.js";
import { getPagination } from "../utils/queryHelpers.js";

export const listUsers = async (req, res) => {
  const { page, limit, search, skip } = getPagination(req.query);
  const role = req.query.role || req.params.role;

  const query = {
    role,
    ...(search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
        }
      : {}),
  };

  const [users, total] = await Promise.all([
    User.find(query).select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: users,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  });
};

export const createUserWithProfile = async (req, res) => {
  const { name, email, password, role, profile = {} } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ success: false, message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed, role });

  if (role === "student") {
    await Student.create({
      user: user._id,
      rollNumber: profile.rollNumber || `STU${Date.now()}`,
      course: profile.course,
      semester: profile.semester || 1,
      phone: profile.phone,
      address: profile.address,
    });
  }

  if (role === "faculty") {
    await Faculty.create({
      user: user._id,
      employeeId: profile.employeeId || `FAC${Date.now()}`,
      department: profile.department || "General",
      designation: profile.designation,
      phone: profile.phone,
    });
  }

  const safeUser = await User.findById(user._id).select("-password");
  res.status(201).json({ success: true, data: safeUser });
};

export const updateUser = async (req, res) => {
  const updates = { ...req.body };
  delete updates.password;
  if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 10);

  const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select("-password");
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, data: user });
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  await Promise.all([
    Student.deleteOne({ user: user._id }),
    Faculty.deleteOne({ user: user._id }),
  ]);
  res.json({ success: true, message: "User deleted" });
};

export const listStudents = async (req, res) => {
  const { page, limit, search, skip } = getPagination(req.query);
  const query = search
    ? {
        $or: [
          { rollNumber: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const [items, total] = await Promise.all([
    Student.find(query)
      .populate("user", "name email role")
      .populate("course", "name code")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Student.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  });
};

export const listFacultyProfiles = async (req, res) => {
  const { page, limit, search, skip } = getPagination(req.query);
  const query = search
    ? { $or: [{ employeeId: { $regex: search, $options: "i" } }, { department: { $regex: search, $options: "i" } }] }
    : {};

  const [items, total] = await Promise.all([
    Faculty.find(query).populate("user", "name email role").sort({ createdAt: -1 }).skip(skip).limit(limit),
    Faculty.countDocuments(query),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  });
};
