const safetyService = require("../services/safety.service");
const { asyncHandler, parsePositiveInt } = require("../lib/errors");

const activateSOS = asyncHandler(async (req, res) => {
  const result = await safetyService.activateSOS(req.user.userId, req.body);
  const isCheckIn = req.body.type === "CHECK_IN";

  return res.status(201).json({
    success: true,
    message: isCheckIn
      ? "Safe check-in recorded successfully"
      : "SOS alert activated successfully",
    ...result,
  });
});

const getEmergencyEvents = asyncHandler(async (req, res) => {
  const limitRaw = Number(req.query.limit);
  const limit = Number.isInteger(limitRaw) && limitRaw > 0 ? Math.min(limitRaw, 100) : 20;
  const events = await safetyService.getEmergencyEvents(req.user.userId, limit);

  return res.status(200).json({
    success: true,
    events,
  });
});

const updateEmergencyEventStatus = asyncHandler(async (req, res) => {
  const eventId = parsePositiveInt(req.params.id, "event ID");
  const event = await safetyService.updateEmergencyEventStatus(
    req.user.userId,
    eventId,
    req.body.status
  );

  return res.status(200).json({
    success: true,
    message: `Emergency event marked as ${req.body.status.toLowerCase()}`,
    emergencyEvent: event,
  });
});

module.exports = {
  activateSOS,
  getEmergencyEvents,
  updateEmergencyEventStatus,
};
