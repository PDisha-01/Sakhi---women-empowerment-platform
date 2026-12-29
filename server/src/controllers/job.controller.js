const jobService = require("../services/job.service");
const { asyncHandler, parsePositiveInt } = require("../lib/errors");

const getJobs = asyncHandler(async (req, res) => {
  const result = await jobService.getJobs(req.query);

  return res.status(200).json({
    success: true,
    ...result,
  });
});

const getJobById = asyncHandler(async (req, res) => {
  const jobId = parsePositiveInt(req.params.id, "job ID");
  const job = await jobService.getJobById(jobId);

  return res.status(200).json({
    success: true,
    job,
  });
});

const createJob = asyncHandler(async (req, res) => {
  const job = await jobService.createJob(req.body);

  return res.status(201).json({
    success: true,
    message: "Job created successfully",
    job,
  });
});

const deleteJob = asyncHandler(async (req, res) => {
  const jobId = parsePositiveInt(req.params.id, "job ID");
  await jobService.deleteJob(jobId);

  return res.status(200).json({
    success: true,
    message: "Job deleted successfully",
  });
});

module.exports = {
  getJobs,
  getJobById,
  createJob,
  deleteJob,
};
