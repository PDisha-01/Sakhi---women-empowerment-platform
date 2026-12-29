const healthService = require("../services/health.service");
const { asyncHandler } = require("../lib/errors");

const getHealth = asyncHandler(async (_req, res) => {
  const result = await healthService.getHealthStatus();
  const statusCode = result.success ? 200 : 503;

  return res.status(statusCode).json(result);
});

module.exports = {
  getHealth,
};
