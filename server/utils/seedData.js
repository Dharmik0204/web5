import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Subject from "../models/Subject.js";
import Student from "../models/Student.js";
import Faculty from "../models/Faculty.js";
import Notice from "../models/Notice.js";

export const runSeed = async ({ silent = false } = {}) => {
  const log = (msg) => { if (!silent) console.log(msg); };

  const adminEmail = "admin@campusone.edu";
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: "System Admin",
      email: adminEmail,
      password: await bcrypt.hash("admin123", 10),
      role: "admin",
    });
    log("Admin created: admin@campusone.edu / admin123");
  }

  let course = await Course.findOne({ code: "BSC-CS" });
  if (!course) {
    course = await Course.create({
      name: "B.Sc Computer Science",
      code: "BSC-CS",
      department: "Computer Science",
      seats: 120,
    });
  }

  const subjectCount = await Subject.countDocuments();
  if (!subjectCount) {
    await Subject.insertMany([
      { name: "Data Structures", code: "CS201", course: course._id, semester: 3, credits: 4 },
      { name: "Database Systems", code: "CS301", course: course._id, semester: 5, credits: 4 },
    ]);
  }

  const facultyEmail = "faculty@campusone.edu";
  let facultyUser = await User.findOne({ email: facultyEmail });
  if (!facultyUser) {
    facultyUser = await User.create({
      name: "Dr. Jane Faculty",
      email: facultyEmail,
      password: await bcrypt.hash("faculty123", 10),
      role: "faculty",
    });
    await Faculty.create({
      user: facultyUser._id,
      employeeId: "FAC001",
      department: "Computer Science",
      designation: "Professor",
    });
    log("Faculty created: faculty@campusone.edu / faculty123");
  }

  const studentEmail = "student@campusone.edu";
  let studentUser = await User.findOne({ email: studentEmail });
  if (!studentUser) {
    studentUser = await User.create({
      name: "Alex Student",
      email: studentEmail,
      password: await bcrypt.hash("student123", 10),
      role: "student",
    });
    await Student.create({
      user: studentUser._id,
      rollNumber: "STU2024001",
      course: course._id,
      semester: 3,
    });
    log("Student created: student@campusone.edu / student123");
  }

  const noticeCount = await Notice.countDocuments();
  if (!noticeCount) {
    await Notice.create({
      title: "Welcome to CampusOne",
      content: "Semester orientation begins next Monday at 10:00 AM in the main auditorium.",
      audience: "all",
      priority: "high",
      createdBy: admin._id,
    });
  }

  log("Seed completed.");
};
