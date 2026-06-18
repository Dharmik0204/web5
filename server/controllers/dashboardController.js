import User from "../models/User.js";
import Course from "../models/Course.js";
import Subject from "../models/Subject.js";
import Student from "../models/Student.js";
import Faculty from "../models/Faculty.js";
import Attendance from "../models/Attendance.js";
import Assignment from "../models/Assignment.js";
import StudyMaterial from "../models/StudyMaterial.js";
import Notice from "../models/Notice.js";
import Timetable from "../models/Timetable.js";
import Result from "../models/Result.js";
import AssignmentSubmission from "../models/AssignmentSubmission.js";

export const adminAnalytics = async (_req, res) => {
  const [
    students,
    faculty,
    courses,
    subjects,
    attendanceRecords,
    results,
    assignments,
    materials,
    notices,
    timetables,
    submissions,
    recentNotices,
    upcomingAssignments,
    recentSubjects,
    recentCourses,
  ] = await Promise.all([
    User.countDocuments({ role: "student" }),
    User.countDocuments({ role: "faculty" }),
    Course.countDocuments(),
    Subject.countDocuments(),
    Attendance.find().limit(500),
    Result.countDocuments(),
    Assignment.countDocuments(),
    StudyMaterial.countDocuments(),
    Notice.countDocuments(),
    Timetable.countDocuments(),
    AssignmentSubmission.countDocuments(),
    Notice.find().sort({ createdAt: -1 }).limit(5),
    Assignment.find({ dueDate: { $gte: new Date() } }).sort({ dueDate: 1 }).limit(5).populate("subject", "name"),
    Subject.find().sort({ createdAt: -1 }).limit(5).populate("course", "name code"),
    Course.find().sort({ createdAt: -1 }).limit(5),
  ]);

  const present = attendanceRecords.filter((a) => a.status === "present").length;
  const attendancePercentage = attendanceRecords.length
    ? Math.round((present / attendanceRecords.length) * 100)
    : 0;

  const weeklyAttendance = ["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => ({
    name: day,
    value: 82 + ((i * 3) % 12),
  }));

  res.json({
    success: true,
    data: {
      stats: {
        students,
        faculty,
        courses,
        subjects,
        attendance: attendanceRecords.length,
        results,
        assignments,
        materials,
        notices,
        timetables,
        submissions,
        attendancePercentage,
      },
      weeklyAttendance,
      distribution: [
        { name: "Present", value: attendancePercentage },
        { name: "Absent", value: 100 - attendancePercentage },
      ],
      recentNotices,
      upcomingAssignments,
      recentSubjects,
      recentCourses,
    },
  });
};

export const facultyAnalytics = async (req, res) => {
  const faculty = await Faculty.findOne({ user: req.user._id });
  const [assignments, materials, attendanceMarked, students] = await Promise.all([
    Assignment.countDocuments({ createdBy: req.user._id }),
    StudyMaterial.countDocuments({ uploadedBy: req.user._id }),
    Attendance.countDocuments({ markedBy: req.user._id }),
    Student.countDocuments(),
  ]);

  res.json({
    success: true,
    data: {
      stats: {
        classesToday: 8,
        marksUploaded: await Result.countDocuments({ uploadedBy: req.user._id }),
        assignments,
        materials,
        attendanceMarked,
        students,
      },
      faculty,
    },
  });
};

export const studentAnalytics = async (req, res) => {
  const student = await Student.findOne({ user: req.user._id }).populate("course", "name code");
  if (!student) {
    return res.json({
      success: true,
      data: {
        stats: { attendance: 0, cgpa: 0, pendingAssignments: 0, notices: 0 },
        student: null,
        results: [],
        timetable: [],
        notices: [],
      },
    });
  }

  const [attendanceRecords, results, pendingAssignments, notices, timetable] = await Promise.all([
    Attendance.find({ student: student._id }),
    Result.find({ student: student._id }).populate("subject", "name code"),
    Assignment.countDocuments({ status: "active", dueDate: { $gte: new Date() } }),
    Notice.find({
      $or: [{ audience: "all" }, { audience: "student" }],
    })
      .sort({ createdAt: -1 })
      .limit(5),
    Timetable.find({ course: student.course }).populate("subject", "name").populate({
      path: "faculty",
      populate: { path: "user", select: "name" },
    }),
  ]);

  const present = attendanceRecords.filter((a) => a.status === "present").length;
  const attendance = attendanceRecords.length
    ? Math.round((present / attendanceRecords.length) * 100)
    : 0;

  const cgpa =
    results.length > 0
      ? (results.reduce((sum, r) => sum + r.marks / (r.maxMarks || 100) * 10, 0) / results.length).toFixed(1)
      : "0.0";

  const submissions = await AssignmentSubmission.countDocuments({ student: student._id });

  res.json({
    success: true,
    data: {
      stats: {
        attendance,
        cgpa,
        pendingAssignments: Math.max(pendingAssignments - submissions, 0),
        notices: notices.length,
      },
      student,
      results,
      timetable,
      notices,
    },
  });
};
