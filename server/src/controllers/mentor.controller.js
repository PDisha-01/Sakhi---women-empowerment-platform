const mentorService = require("../services/mentor.service");
const { asyncHandler, parsePositiveInt } = require("../lib/errors");

const getAllMentors = asyncHandler(async (req, res) => {
  const result = await mentorService.getAllMentors(req.query);

  return res.status(200).json({
    success: true,
    ...result,
  });
});

const getMentorById = asyncHandler(async (req, res) => {
  const mentorId = parsePositiveInt(req.params.id, "mentor ID");
  const mentor = await mentorService.getMentorById(mentorId);

  return res.status(200).json({
    success: true,
    mentor,
  });
});

const requestMentorship = asyncHandler(async (req, res) => {
  const mentorId = parsePositiveInt(req.params.id, "mentor ID");
  const mentorshipRequest = await mentorService.createMentorshipRequest(
    req.user.userId,
    mentorId,
    req.body.message
  );

  return res.status(201).json({
    success: true,
    message: "Mentorship request sent successfully",
    mentorshipRequest,
  });
});

const getMyRequests = asyncHandler(async (req, res) => {
  const requests = await mentorService.getMyMentorshipRequests(req.user.userId);

  return res.status(200).json({
    success: true,
    requests,
  });
});

const updateRequestStatus = asyncHandler(async (req, res) => {
  const requestId = parsePositiveInt(req.params.requestId, "request ID");
  const mentorshipRequest = await mentorService.updateMentorshipRequestStatus(
    req.user.userId,
    requestId,
    req.body.status
  );

  return res.status(200).json({
    success: true,
    message: "Mentorship request updated successfully",
    mentorshipRequest,
  });
});

const scheduleSession = asyncHandler(async (req, res) => {
  const requestId = parsePositiveInt(req.params.requestId, "request ID");
  const session = await mentorService.scheduleMentorshipSession(
    req.user.userId,
    requestId,
    req.body
  );

  return res.status(201).json({
    success: true,
    message: "Mentorship session scheduled successfully",
    session,
  });
});

const updateSessionStatus = asyncHandler(async (req, res) => {
  const sessionId = parsePositiveInt(req.params.sessionId, "session ID");
  const session = await mentorService.updateSessionStatus(
    req.user.userId,
    sessionId,
    req.body.status
  );

  return res.status(200).json({
    success: true,
    message: "Session status updated successfully",
    session,
  });
});

module.exports = {
  getAllMentors,
  getMentorById,
  requestMentorship,
  getMyRequests,
  updateRequestStatus,
  scheduleSession,
  updateSessionStatus,
};
