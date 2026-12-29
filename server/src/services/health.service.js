const prisma = require("../lib/prisma");

async function getHealthStatus() {
  let database = "unknown";
  let latencyMs = null;

  try {
    const start = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    latencyMs = Date.now() - start;
    database = "connected";
  } catch (_error) {
    database = "disconnected";
  }

  return {
    success: database === "connected",
    message: "Sakhi API is running",
    version: "2.0.0",
    environment: process.env.NODE_ENV || "development",
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      status: database,
      latencyMs,
    },
    timestamp: new Date().toISOString(),
  };
}

module.exports = {
  getHealthStatus,
};
