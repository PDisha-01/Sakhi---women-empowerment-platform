
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function test() {
  try {
    const opportunities =
      await prisma.freelanceOpportunity.findMany();

    console.log("SUCCESS");
    console.log(opportunities);
  } catch (error) {
    console.error("PRISMA ERROR:");
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

test();

