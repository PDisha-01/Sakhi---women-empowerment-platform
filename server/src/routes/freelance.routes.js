const express = require("express");
const freelanceController = require("../controllers/freelance.controller");
const { authenticate, requireRole } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { createFreelanceSchema } = require("../validators/schemas");

const router = express.Router();

// Public browsing with search, filtering, and pagination
router.get("/", freelanceController.getFreelanceOpportunities);
router.get("/:id", freelanceController.getFreelanceOpportunityById);

// Admin-only management
router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  validate(createFreelanceSchema),
  freelanceController.createFreelanceOpportunity
);
router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  freelanceController.deleteFreelanceOpportunity
);

module.exports = router;
