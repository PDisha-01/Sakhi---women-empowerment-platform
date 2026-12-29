const express = require("express");
const mentorController = require("../controllers/mentor.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const {
  mentorshipRequestSchema,
  updateMentorshipRequestSchema,
  createSessionSchema,
  updateSessionStatusSchema,
} = require("../validators/schemas");

const router = express.Router();

// Authenticated user mentorship requests & sessions (declared before /:id!)
router.get("/requests/me", authenticate, mentorController.getMyRequests);
router.patch(
  "/requests/:requestId",
  authenticate,
  validate(updateMentorshipRequestSchema),
  mentorController.updateRequestStatus
);
router.post(
  "/requests/:requestId/sessions",
  authenticate,
  validate(createSessionSchema),
  mentorController.scheduleSession
);
router.patch(
  "/sessions/:sessionId",
  authenticate,
  validate(updateSessionStatusSchema),
  mentorController.updateSessionStatus
);

// Public mentor catalog
router.get("/", mentorController.getAllMentors);
router.get("/:id", mentorController.getMentorById);

// Request mentorship from a specific mentor
router.post(
  "/:id/request",
  authenticate,
  validate(mentorshipRequestSchema),
  mentorController.requestMentorship
);

module.exports = router;
