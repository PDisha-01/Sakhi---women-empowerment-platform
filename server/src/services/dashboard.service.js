const prisma = require("../lib/prisma");
const { AppError } = require("../lib/errors");

function formatRelativeTime(date) {
  const diffMs = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

async function getDashboardSummary(userId) {
  const [
    user,
    contactsCount,
    primaryContact,
    activeSosCount,
    recentEvents,
    jobsCount,
    freelanceCount,
    mentorsCount,
    mentorshipRequests,
    upcomingSessions,
  ] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
    }),
    prisma.emergencyContact.count({ where: { userId } }),
    prisma.emergencyContact.findFirst({
      where: { userId, isPrimary: true },
      select: { id: true, name: true, phone: true, relationship: true },
    }),
    prisma.emergencyEvent.count({
      where: { userId, type: "SOS", status: "ACTIVE" },
    }),
    prisma.emergencyEvent.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    prisma.job.count(),
    prisma.freelanceOpportunity.count(),
    prisma.mentor.count(),
    prisma.mentorshipRequest.findMany({
      where: { userId },
      include: { mentor: { select: { name: true, expertise: true } } },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    prisma.mentorshipSession.findMany({
      where: {
        mentorshipRequest: { userId },
        status: "SCHEDULED",
        scheduledAt: { gte: new Date() },
      },
      include: {
        mentorshipRequest: {
          include: { mentor: { select: { name: true, expertise: true } } },
        },
      },
      orderBy: { scheduledAt: "asc" },
      take: 3,
    }),
  ]);

  if (!user) {
    throw new AppError(404, "User not found");
  }

  // Real profile & safety readiness checklist
  const checklist = [
    { key: "account", label: "Account created", completed: true },
    { key: "phone", label: "Add your phone number", completed: Boolean(user.phone) },
    { key: "contact", label: "Add an emergency contact", completed: contactsCount > 0 },
    { key: "primary", label: "Set a primary contact", completed: Boolean(primaryContact) },
    {
      key: "mentor",
      label: "Connect with a mentor",
      completed: mentorshipRequests.length > 0,
    },
  ];

  const completedCount = checklist.filter((item) => item.completed).length;
  const readinessScore = Math.round((completedCount / checklist.length) * 100);

  // Build real chronological activity feed from database records
  const activityItems = [];

  for (const event of recentEvents) {
    activityItems.push({
      id: `event-${event.id}`,
      icon: event.type === "CHECK_IN" ? "✅" : event.status === "ACTIVE" ? "🚨" : "🛡️",
      title:
        event.type === "CHECK_IN"
          ? "Safe check-in logged"
          : event.status === "ACTIVE"
            ? "Emergency SOS active"
            : `SOS alert ${event.status.toLowerCase()}`,
      description:
        event.latitude !== null && event.longitude !== null
          ? "Location coordinates captured securely."
          : "Recorded in your Sakhi safety log.",
      timestamp: event.createdAt,
      time: formatRelativeTime(event.createdAt),
    });
  }

  for (const req of mentorshipRequests) {
    activityItems.push({
      id: `req-${req.id}`,
      icon: "🤝",
      title: `Mentorship request (${req.status.toLowerCase()})`,
      description: `${req.mentor.name} · ${req.mentor.expertise}`,
      timestamp: req.createdAt,
      time: formatRelativeTime(req.createdAt),
    });
  }

  if (activityItems.length === 0) {
    activityItems.push({
      id: "welcome",
      icon: "🌸",
      title: "Welcome to Sakhi",
      description: "Start by adding an emergency contact or exploring career opportunities.",
      timestamp: user.createdAt,
      time: formatRelativeTime(user.createdAt),
    });
  }

  activityItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  return {
    stats: {
      emergencyContacts: contactsCount,
      activeSosAlerts: activeSosCount,
      jobsCount,
      freelanceCount,
      totalOpportunities: jobsCount + freelanceCount,
      mentorsCount,
      mentorshipRequestsCount: mentorshipRequests.length,
      upcomingSessionsCount: upcomingSessions.length,
    },
    readiness: {
      score: readinessScore,
      completedCount,
      totalCount: checklist.length,
      checklist,
    },
    primaryContact,
    upcomingSessions,
    activities: activityItems.slice(0, 6),
  };
}

module.exports = {
  getDashboardSummary,
};
