const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function activateSOS(userId, location = {}) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const emergencyEvent =
    await prisma.emergencyEvent.create({
      data: {
        userId: user.id,
        type: "SOS",
        status: "ACTIVE",
        latitude: location.latitude ?? null,
        longitude: location.longitude ?? null,
      },
    });

  return {
    success: true,
    message: "SOS activated successfully",
    emergencyEvent,
    user,
  };
}

async function getEmergencyEvents(userId) {
  return prisma.emergencyEvent.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

module.exports = {
  activateSOS,
  getEmergencyEvents,
};