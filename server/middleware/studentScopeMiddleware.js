import Attendance from "../models/Attendance.js";
import Result from "../models/Result.js";
import Student from "../models/Student.js";
import { getStudentProfile, recordBelongsToStudent } from "../utils/studentScope.js";

export const studentDataScope = async (req, res, next) => {
  if (req.user.role !== "student") return next();

  const student = await getStudentProfile(req.user._id);
  req.studentScope = student ? { student: student._id } : { _id: null };
  next();
};

export const studentCourseScope = async (req, res, next) => {
  if (req.user.role !== "student") return next();

  const student = await Student.findOne({ user: req.user._id });
  if (!student?.course) {
    req.studentScope = { _id: null };
  } else {
    req.studentScope = { course: student.course };
  }
  next();
};

export const studentRecordGuard = (Model) => async (req, res, next) => {
  if (req.user.role !== "student") return next();

  const item = await Model.findById(req.params.id);
  if (!item) return next();

  const student = await getStudentProfile(req.user._id);
  if (!recordBelongsToStudent(student, item)) {
    return res.status(403).json({ success: false, message: "You can only view your own records" });
  }
  next();
};

export const attendanceStudentGuard = studentRecordGuard(Attendance);
export const resultStudentGuard = studentRecordGuard(Result);
