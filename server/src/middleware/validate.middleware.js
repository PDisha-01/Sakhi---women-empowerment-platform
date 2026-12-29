const { AppError } = require("../lib/errors");

function validate(schema, source = "body") {
  return function validateRequest(req, res, next) {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const formattedErrors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError(
          400,
          formattedErrors[0]?.message || "Validation failed",
          formattedErrors
        )
      );
    }

    req[source] = result.data;
    next();
  };
}

module.exports = {
  validate,
};
