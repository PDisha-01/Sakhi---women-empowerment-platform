const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { env } = require("../config/env");

const globalForPrisma = globalThis;

function createPrismaClient() {
  if (env.DATABASE_URL && PrismaPg) {
    const adapter = new PrismaPg({
      connectionString: env.DATABASE_URL,
    });

    return new PrismaClient({
      adapter,
      log: env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }

  return new PrismaClient({
    log: env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

const prisma = globalForPrisma.__sakhiPrisma || createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.__sakhiPrisma = prisma;
}

module.exports = prisma;
