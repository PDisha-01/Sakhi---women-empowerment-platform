const safetyService = require("../services/safety.service");

async function activateSOS(req, res) {
  try {
    const { latitude, longitude } = req.body || {};

const result = await safetyService.activateSOS(
  req.user.userId,
  {
    latitude,
    longitude,
  }
);

    return res.status(200).json(result);
  } catch (error) {
    console.error("SOS activation error:", error);

    if (error.message === "User not found") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(500).json({
  success: false,
  message: "Unable to activate SOS",
});
  }
}

async function getEmergencyEvents(req, res) {
  try {
    const events = await safetyService.getEmergencyEvents(
      req.user.userId
    );

    return res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    console.error("Get emergency events error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load emergency events",
    });
  }
}

module.exports = {
  activateSOS,
  getEmergencyEvents,
};