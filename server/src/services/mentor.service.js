const prisma = require("../lib/prisma");
const { AppError } = require("../lib/errors");

async function getAllMentors(query = {}) {
  const { search, industry, availability } = query;
  const where = {};

  if (industry && industry !== "all") {
    where.industry = { equals: industry, mode: "insensitive" };
  }

  if (availability && availability !== "all") {
    where.availability = { equals: availability, mode: "insensitive" };
  }

  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { expertise: { contains: q, mode: "insensitive" } },
      { industry: { contains: q, mode: "insensitive" } },
      { skills: { contains: q, mode: "insensitive" } },
      { bio: { contains: q, mode: "insensitive" } },
    ];
  }

  const [mentors, industriesRaw, availabilitiesRaw] = await Promise.all([
    prisma.mentor.findMany({
      where,
      orderBy: [{ rating: "desc" }, { experience: "desc" }],
    }),
    prisma.mentor.findMany({ select: { industry: true }, distinct: ["industry"] }),
    prisma.mentor.findMany({
      select: { availability: true },
      distinct: ["availability"],
    }),
  ]);

  return {
    mentors,
    facets: {
      industries: industriesRaw.map((i) => i.industry).sort(),
      availabilities: availabilitiesRaw.map((a) => a.availability).sort(),
    },
  };
}

async function getMentorById(id) {
  const mentor = await prisma.mentor.findUnique({ where: { id } });
  if (!mentor) {
    throw new AppError(404, "Mentor not found");
  }
  return mentor;
}

async function createMentorshipRequest(userId, mentorId, message) {
  const mentor = await prisma.mentor.findUnique({ where: { id: mentorId } });
  if (!mentor) {
    throw new AppError(404, "Mentor not found");
  }

  const existingActive = await prisma.mentorshipRequest.findFirst({
    where: {
      userId,
      mentorId,
      status: { in: ["PENDING", "ACCEPTED"] },
    },
  });

  if (existingActive) {
    throw new AppError(
      409,
      "You already have an active mentorship request with this mentor"
    );
  }

  return prisma.mentorshipRequest.create({
    data: {
      userId,
      mentorId,
      message,
      status: "PENDING",
    },
    include: {
      mentor: true,
      sessions: { orderBy: { scheduledAt: "asc" } },
    },
  });
}

async function getMyMentorshipRequests(userId) {
  return prisma.mentorshipRequest.findMany({
    where: { userId },
    include: {
      mentor: true,
      sessions: { orderBy: { scheduledAt: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });
}

async function updateMentorshipRequestStatus(userId, requestId, status) {
  const existing = await prisma.mentorshipRequest.findFirst({
    where: { id: requestId, userId },
  });

  if (!existing) {
    throw new AppError(404, "Mentorship request not found");
  }

  return prisma.mentorshipRequest.update({
    where: { id: requestId },
    data: { status },
    include: {
      mentor: true,
      sessions: { orderBy: { scheduledAt: "asc" } },
    },
  });
}

async function scheduleMentorshipSession(userId, requestId, payload) {
  const request = await prisma.mentorshipRequest.findFirst({
    where: { id: requestId, userId },
  });

  if (!request) {
    throw new AppError(404, "Mentorship request not found");
  }

  if (request.status === "CANCELLED" || request.status === "DECLINED") {
    throw new AppError(
      400,
      "Cannot schedule a session for a cancelled or declined request"
    );
  }

  const session = await prisma.mentorshipSession.create({
    data: {
      mentorshipRequestId: requestId,
      scheduledAt: new Date(payload.scheduledAt),
      duration: payload.duration || 45,
      meetingUrl: payload.meetingUrl ?? null,
      status: "SCHEDULED",
    },
  });

  return session;
}

async function updateSessionStatus(userId, sessionId, status) {
  const session = await prisma.mentorshipSession.findUnique({
    where: { id: sessionId },
    include: { mentorshipRequest: true },
  });

  if (!session || session.mentorshipRequest.userId !== userId) {
    throw new AppError(404, "Mentorship session not found");
  }

  return prisma.mentorshipSession.update({
    where: { id: sessionId },
    data: { status },
  });
}

module.exports = {
  getAllMentors,
  getMentorById,
  createMentorshipRequest,
  getMyMentorshipRequests,
  updateMentorshipRequestStatus,
  scheduleMentorshipSession,
  updateSessionStatus,
};
