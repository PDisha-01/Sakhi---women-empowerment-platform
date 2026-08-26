const jobService = require("../services/job.service");

async function getJobs(req, res) {
  try {
    const jobs = await jobService.getJobs({
      search: req.query.search,
      category: req.query.category,
      location: req.query.location,
      jobType: req.query.jobType,
    });

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error("Get jobs error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch jobs",
    });
  }
}

async function getJobById(req, res) {
  try {
    const job = await jobService.getJobById(
      req.params.id
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("Get job error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch job",
    });
  }
}

async function createJob(req, res) {
  try {
    const job = await jobService.createJob(
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    console.error("Create job error:", error);

    if (
      error.message ===
      "Title, company, description, location, job type and category are required"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create job",
    });
  }
}

module.exports = {
  getJobs,
  getJobById,
  createJob,
};