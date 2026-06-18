export const notFound = (req, res) => {
  res.status(404).json({ success: false, message: `Not found - ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, _next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server error",
  });
};
