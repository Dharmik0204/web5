import Student from "../models/Student.js";

export const getStudentProfile = async (userId) => Student.findOne({ user: userId });

export const recordBelongsToStudent = (student, record) => {
  if (!student || !record) return false;
  const ownerId = record.student?._id?.toString() || record.student?.toString();
  return ownerId === student._id.toString();
};

export const emptyListResponse = (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
  res.json({
    success: true,
    data: [],
    pagination: { page: 1, limit, total: 0, totalPages: 1 },
  });
};
