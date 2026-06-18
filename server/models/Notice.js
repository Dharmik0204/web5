import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    audience: { type: String, enum: ["all", "student", "faculty"], default: "all" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    expiresAt: Date,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Notice", noticeSchema);
