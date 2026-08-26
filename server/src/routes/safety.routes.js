const express = require("express");

const safetyController = require("../controllers/safety.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();

router.post(
  "/sos",
  authenticate,
  safetyController.activateSOS
);

router.get(
  "/events",
  authenticate,
  safetyController.getEmergencyEvents
);

module.exports = router;