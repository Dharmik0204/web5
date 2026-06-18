export const getPagination = (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const search = (query.search || "").trim();
  const status = query.status || "";
  return { page, limit, search, status, skip: (page - 1) * limit };
};

export const buildSearchQuery = (search, fields = ["name", "title"]) => {
  if (!search) return {};
  return {
    $or: fields.map((field) => ({ [field]: { $regex: search, $options: "i" } })),
  };
};

export const parseQueryFilter = (query = {}) => {
  const filter = {};

  if (query.subject) filter.subject = query.subject;
  if (query.course) filter.course = query.course;
  if (query.student) filter.student = query.student;

  if (query.filter) {
    try {
      const parsed = typeof query.filter === "string" ? JSON.parse(query.filter) : query.filter;
      Object.assign(filter, parsed);
    } catch {
      // ignore invalid filter JSON
    }
  }

  return filter;
};
