const prisma = require("../lib/prisma");
const { AppError } = require("../lib/errors");

function buildAlertPayload(user, event, contacts) {
  const hasCoordinates =
    typeof event.latitude === "number" && typeof event.longitude === "number";

  const mapsUrl = hasCoordinates
    ? `https://www.google.com/maps?q=${event.latitude},${event.longitude}`
    : null;

  const isCheckIn = event.type === "CHECK_IN";
  const message = isCheckIn
    ? `${user.name} checked in safely via Sakhi.${mapsUrl ? ` Location: ${mapsUrl}` : ""}`
    : `EMERGENCY SOS from ${user.name} via Sakhi! Please check on me immediately.${mapsUrl ? ` Live location: ${mapsUrl}` : ""}`;

  const encodedMessage = encodeURIComponent(message);

  return {
    mapsUrl,
    alertMessage: message,
    notifiedContacts: contacts.map((contact) => ({
      id: contact.id,
      name: contact.name,
      phone: contact.phone,
      relationship: contact.relationship,
      isPrimary: contact.isPrimary,
      smsLink: `sms:${contact.phone}?body=${encodedMessage}`,
      whatsappLink: `https://wa.me/91${contact.phone}?text=${encodedMessage}`,
    })),
  };
}

async function activateSOS(userId, payload = {}) {
  const { latitude = null, longitude = null, type = "SOS" } = payload;

  const [user, contacts] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, phone: true },
    }),
    prisma.emergencyContact.findMany({
      where: { userId },
      orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
    }),
  ]);

  if (!user) {
    throw new AppError(404, "User not found");
  }

  const emergencyEvent = await prisma.emergencyEvent.create({
    data: {
      userId: user.id,
      type,
      status: type === "CHECK_IN" ? "RESOLVED" : "ACTIVE",
      latitude,
      longitude,
    },
  });

  const alertPayload = buildAlertPayload(user, emergencyEvent, contacts);

  return {
    emergencyEvent,
    user,
    ...alertPayload,
  };
}

async function getEmergencyEvents(userId, limit = 20) {
  return prisma.emergencyEvent.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

async function updateEmergencyEventStatus(userId, eventId, status) {
  const existing = await prisma.emergencyEvent.findFirst({
    where: { id: eventId, userId },
  });

  if (!existing) {
    throw new AppError(404, "Emergency event not found");
  }

  return prisma.emergencyEvent.update({
    where: { id: eventId },
    data: { status },
  });
}

module.exports = {
  activateSOS,
  getEmergencyEvents,
  updateEmergencyEventStatus,
};
