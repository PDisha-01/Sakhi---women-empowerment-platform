const prisma = require("../lib/prisma");
const { AppError } = require("../lib/errors");
const { PUBLIC_USER_SELECT } = require("./auth.service");

async function getUserProfile(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: PUBLIC_USER_SELECT,
  });

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return user;
}

async function updateUserProfile(userId, data) {
  const updateData = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.phone !== undefined) updateData.phone = data.phone;

  return prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: PUBLIC_USER_SELECT,
  });
}

module.exports = {
  getUserProfile,
  updateUserProfile,
};
