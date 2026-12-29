const { env } = require("../config/env");

function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, req, res, _next) {
  // Handle malformed JSON request bodies cleanly
  if (err?.type === "entity.parse.failed" || (err instanceof SyntaxError && "body" in err)) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
    });
  }

  // Handle CORS rejections
  if (err?.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "Origin is not allowed by CORS policy",
    });
  }

  // Handle Prisma known errors without leaking internal details
  if (err?.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "A record with this unique value already exists",
    });
  }

  if (err?.code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Requested record was not found",
    });
  }

  if (err?.code === "P2003") {
    return res.status(400).json({
      success: false,
      message: "Referenced record does not exist",
    });
  }

  const statusCode = Number(err?.statusCode) || 500;
  const isOperational = Boolean(err?.isOperational) || statusCode < 500;

  if (statusCode >= 500 && env.NODE_ENV !== "test") {
    console.error(`[ERROR ${req.requestId || "n/a"}]`, err);
  }

  return res.status(statusCode).json({
    success: false,
    message: isOperational ? err.message : "An unexpected server error occurred",
    ...(err?.errors ? { errors: err.errors } : {}),
    ...(env.NODE_ENV === "development" && !isOperational ? { stack: err.stack } : {}),
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
