import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
    faculty: { type: mongoose.Schema.Types.ObjectId, ref: "Faculty" },
    day: { type: String, enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    room: String,
  },
  { timestamps: true }
);

export default mongoose.model("Timetable", timetableSchema);
