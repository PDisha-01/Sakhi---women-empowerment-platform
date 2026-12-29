class AppError extends Error {
  constructor(statusCode, message, errors = null) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function parsePositiveInt(value, label = "ID") {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new AppError(400, `Invalid ${label}`);
  }
  return num;
}

function parsePagination(query = {}, defaults = { page: 1, limit: 12, maxLimit: 50 }) {
  const pageRaw = Number(query.page);
  const limitRaw = Number(query.limit);

  const page = Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : defaults.page;
  const limit =
    Number.isInteger(limitRaw) && limitRaw > 0
      ? Math.min(limitRaw, defaults.maxLimit)
      : defaults.limit;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

function buildMeta(total, page, limit) {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

module.exports = {
  AppError,
  asyncHandler,
  parsePositiveInt,
  parsePagination,
  buildMeta,
};
