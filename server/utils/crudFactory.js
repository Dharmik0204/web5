import { buildSearchQuery, getPagination, parseQueryFilter } from "./queryHelpers.js";

export const createCrudController = (Model, options = {}) => {
  const {
    searchFields = ["name", "title"],
    populate = [],
    beforeCreate,
    beforeUpdate,
  } = options;

  return {
    list: async (req, res) => {
      const { page, limit, search, status, skip } = getPagination(req.query);
      const query = {
        ...buildSearchQuery(search, searchFields),
        ...(status ? { status } : {}),
        ...parseQueryFilter(req.query),
        ...(req.studentScope || {}),
      };

      const [items, total] = await Promise.all([
        Model.find(query).populate(populate).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Model.countDocuments(query),
      ]);

      res.json({
        success: true,
        data: items,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
      });
    },

    getOne: async (req, res) => {
      const item = await Model.findById(req.params.id).populate(populate);
      if (!item) return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, data: item });
    },

    create: async (req, res) => {
      const payload = beforeCreate ? await beforeCreate(req) : req.body;
      const created = await Model.create(payload);
      const item = await Model.findById(created._id).populate(populate);
      res.status(201).json({ success: true, data: item });
    },

    update: async (req, res) => {
      const payload = beforeUpdate ? await beforeUpdate(req) : req.body;
      const item = await Model.findByIdAndUpdate(req.params.id, payload, { new: true }).populate(populate);
      if (!item) return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, data: item });
    },

    remove: async (req, res) => {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: "Not found" });
      res.json({ success: true, message: "Deleted successfully" });
    },
  };
};
