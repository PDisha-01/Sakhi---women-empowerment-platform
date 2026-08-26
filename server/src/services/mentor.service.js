const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function getAllMentors() {
  return prisma.mentor.findMany({
    orderBy: {
      rating: "desc",
    },
  });
}

async function getMentorById(id) {
  return prisma.mentor.findUnique({
    where: {
      id: Number(id),
    },
  });
}

module.exports = {
  getAllMentors,
  getMentorById,
};