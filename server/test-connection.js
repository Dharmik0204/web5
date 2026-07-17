import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Student from "./models/Student.js";
import Result from "./models/Result.js";
import User from "./models/User.js";
import Subject from "./models/Subject.js";

async function main() {
  await connectDB();
  console.log("Connected. Querying all students...");
  const students = await Student.find().populate("user", "name email role");
  console.log(`Total students: ${students.length}`);
  const studentWithNoUser = students.filter(s => !s.user);
  console.log("Students with no user:", studentWithNoUser.map(s => s._id));

  console.log("Querying all results...");
  const results = await Result.find().populate([
    { path: "student", populate: { path: "user", select: "name" } },
    { path: "subject", select: "name code" }
  ]);
  console.log(`Total results: ${results.length}`);
  
  const resultsWithNoStudent = results.filter(r => !r.student);
  console.log("Results with no student populated:", resultsWithNoStudent.map(r => r._id));
  
  const resultsWithNoUser = results.filter(r => r.student && !r.student.user);
  console.log("Results with student but no user populated:", resultsWithNoUser.map(r => r._id));

  await mongoose.disconnect();
}

main().catch(console.error);
