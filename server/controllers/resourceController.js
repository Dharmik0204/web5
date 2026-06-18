import AssignmentSubmission from "../models/AssignmentSubmission.js";
import Course from "../models/Course.js";
import Subject from "../models/Subject.js";
import Student from "../models/Student.js";
import Attendance from "../models/Attendance.js";
import Result from "../models/Result.js";
import Assignment from "../models/Assignment.js";
import StudyMaterial from "../models/StudyMaterial.js";
import Notice from "../models/Notice.js";
import Timetable from "../models/Timetable.js";
import { createCrudController } from "../utils/crudFactory.js";
import { getFileUrl } from "../middleware/uploadMiddleware.js";
import { getPagination } from "../utils/queryHelpers.js";

const attendancePopulate = [
  { path: "student", populate: { path: "user", select: "name" } },
  { path: "subject", select: "name code" },
];

const resultPopulate = [
  { path: "student", populate: { path: "user", select: "name" } },
  { path: "subject", select: "name code" },
];

const baseAttendance = createCrudController(Attendance, {
  searchFields: [],
  populate: attendancePopulate,
  beforeCreate: async (req) => ({ ...req.body, markedBy: req.user._id }),
});

const baseResult = createCrudController(Result, {
  searchFields: [],
  populate: resultPopulate,
  beforeCreate: async (req) => ({ ...req.body, uploadedBy: req.user._id }),
});

export const attendanceController = baseAttendance;

export const resultController = baseResult;

export const courseController = createCrudController(Course, {
  searchFields: ["name", "code", "department"],
});

export const subjectController = createCrudController(Subject, {
  searchFields: ["name", "code"],
  populate: [{ path: "course", select: "name code" }],
});
export const assignmentController = createCrudController(Assignment, {
  searchFields: ["title"],
  populate: [{ path: "subject", select: "name code" }],
  beforeCreate: async (req) => ({ ...req.body, createdBy: req.user._id }),
});

export const studyMaterialController = createCrudController(StudyMaterial, {
  searchFields: ["title"],
  populate: [{ path: "subject", select: "name code" }],
  beforeCreate: async (req) => ({ ...req.body, uploadedBy: req.user._id }),
});

export const noticeController = createCrudController(Notice, {
  searchFields: ["title", "content"],
  beforeCreate: async (req) => ({ ...req.body, createdBy: req.user._id }),
});

const timetablePopulate = [
  { path: "course", select: "name code" },
  { path: "subject", select: "name code" },
  { path: "faculty", populate: { path: "user", select: "name" } },
];

const baseTimetable = createCrudController(Timetable, {
  searchFields: ["day", "room"],
  populate: timetablePopulate,
});

export const timetableController = {
  ...baseTimetable,
};

export const uploadFile = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });
  res.json({
    success: true,
    data: { fileUrl: getFileUrl(req, req.file.filename), filename: req.file.originalname },
  });
};

export const submitAssignment = async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });
  if (!student) return res.status(404).json({ success: false, message: "Student profile not found" });

  const payload = {
    assignment: req.params.id,
    student: student._id,
    fileUrl: req.body.fileUrl,
    status: "submitted",
  };

  const submission = await AssignmentSubmission.findOneAndUpdate(
    { assignment: payload.assignment, student: payload.student },
    payload,
    { upsert: true, new: true }
  );

  res.status(201).json({ success: true, data: submission });
};

export const getMySubmissions = async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });
  if (!student) return res.json({ success: true, data: [] });

  const items = await AssignmentSubmission.find({ student: student._id })
    .populate({ path: "assignment", populate: { path: "subject", select: "name" } });
  res.json({ success: true, data: items });
};
