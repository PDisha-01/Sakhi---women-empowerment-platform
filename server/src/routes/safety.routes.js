const express = require("express");
const safetyController = require("../controllers/safety.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const {
  sosSchema,
  updateEventStatusSchema,
} = require("../validators/schemas");

const router = express.Router();

router.use(authenticate);

router.post("/sos", validate(sosSchema), safetyController.activateSOS);
router.get("/events", safetyController.getEmergencyEvents);
router.patch(
  "/events/:id",
  validate(updateEventStatusSchema),
  safetyController.updateEmergencyEventStatus
);

module.exports = router;
