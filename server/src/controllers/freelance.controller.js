const freelanceService = require("../services/freelance.service");
const { asyncHandler, parsePositiveInt } = require("../lib/errors");

const getFreelanceOpportunities = asyncHandler(async (req, res) => {
  const result = await freelanceService.getFreelanceOpportunities(req.query);

  return res.status(200).json({
    success: true,
    ...result,
  });
});

const getFreelanceOpportunityById = asyncHandler(async (req, res) => {
  const id = parsePositiveInt(req.params.id, "opportunity ID");
  const opportunity = await freelanceService.getFreelanceOpportunityById(id);

  return res.status(200).json({
    success: true,
    opportunity,
  });
});

const createFreelanceOpportunity = asyncHandler(async (req, res) => {
  const opportunity = await freelanceService.createFreelanceOpportunity(req.body);

  return res.status(201).json({
    success: true,
    message: "Freelance opportunity created successfully",
    opportunity,
  });
});

const deleteFreelanceOpportunity = asyncHandler(async (req, res) => {
  const id = parsePositiveInt(req.params.id, "opportunity ID");
  await freelanceService.deleteFreelanceOpportunity(id);

  return res.status(200).json({
    success: true,
    message: "Freelance opportunity deleted successfully",
  });
});

module.exports = {
  getFreelanceOpportunities,
  getFreelanceOpportunityById,
  createFreelanceOpportunity,
  deleteFreelanceOpportunity,
};
