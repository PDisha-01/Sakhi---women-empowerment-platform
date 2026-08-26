const express = require("express");

const jobController = require("../controllers/job.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();

// Get all jobs + filters
router.get(
  "/",
  authenticate,
  jobController.getJobs
);

// Get one job
router.get(
  "/:id",
  authenticate,
  jobController.getJobById
);

// Create a job
router.post(
  "/",
  authenticate,
  jobController.createJob
);

module.exports = router;