const prisma = require("../lib/prisma");
const { AppError } = require("../lib/errors");

async function createContact(userId, contactData) {
  const { name, phone, relationship = null, isPrimary = false } = contactData;

  return prisma.$transaction(async (tx) => {
    if (isPrimary) {
      await tx.emergencyContact.updateMany({
        where: { userId },
        data: { isPrimary: false },
      });
    }

    return tx.emergencyContact.create({
      data: {
        userId,
        name,
        phone,
        relationship,
        isPrimary,
      },
    });
  });
}

async function getContacts(userId) {
  return prisma.emergencyContact.findMany({
    where: { userId },
    orderBy: [{ isPrimary: "desc" }, { createdAt: "desc" }],
  });
}

async function updateContact(userId, contactId, contactData) {
  const existing = await prisma.emergencyContact.findFirst({
    where: { id: contactId, userId },
  });

  if (!existing) {
    throw new AppError(404, "Contact not found");
  }

  const { name, phone, relationship = null, isPrimary = false } = contactData;

  return prisma.$transaction(async (tx) => {
    if (isPrimary) {
      await tx.emergencyContact.updateMany({
        where: { userId, NOT: { id: contactId } },
        data: { isPrimary: false },
      });
    }

    return tx.emergencyContact.update({
      where: { id: contactId },
      data: {
        name,
        phone,
        relationship,
        isPrimary,
      },
    });
  });
}

async function deleteContact(userId, contactId) {
  const existing = await prisma.emergencyContact.findFirst({
    where: { id: contactId, userId },
  });

  if (!existing) {
    throw new AppError(404, "Contact not found");
  }

  await prisma.emergencyContact.delete({
    where: { id: contactId },
  });

  return true;
}

module.exports = {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
};
