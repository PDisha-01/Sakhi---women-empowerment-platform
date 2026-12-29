const dashboardService = require("../services/dashboard.service");
const { asyncHandler } = require("../lib/errors");

const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getDashboardSummary(req.user.userId);

  return res.status(200).json({
    success: true,
    ...summary,
  });
});

module.exports = {
  getSummary,
};
