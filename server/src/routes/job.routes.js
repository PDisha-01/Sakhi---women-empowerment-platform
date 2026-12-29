const express = require("express");
const jobController = require("../controllers/job.controller");
const { authenticate, requireRole } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { createJobSchema } = require("../validators/schemas");

const router = express.Router();

// Public browsing with search, filtering, and pagination
router.get("/", jobController.getJobs);
router.get("/:id", jobController.getJobById);

// Admin-only management
router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  validate(createJobSchema),
  jobController.createJob
);
router.delete("/:id", authenticate, requireRole("ADMIN"), jobController.deleteJob);

module.exports = router;
