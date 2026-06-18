import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    assignment: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    fileUrl: String,
    remarks: String,
    status: { type: String, enum: ["submitted", "graded", "late"], default: "submitted" },
    grade: String,
  },
  { timestamps: true }
);

submissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

export default mongoose.model("AssignmentSubmission", submissionSchema);
