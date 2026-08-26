const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});


async function createContact(userId, contactData) {
  const {
    name,
    phone,
    relationship,
    isPrimary = false,
  } = contactData;

  if (!name || !phone) {
    throw new Error("Name and phone are required");
  }

  if (isPrimary) {
    await prisma.emergencyContact.updateMany({
      where: {
        userId,
      },
      data: {
        isPrimary: false,
      },
    });
  }

  return prisma.emergencyContact.create({
    data: {
      userId,
      name,
      phone,
      relationship: relationship || null,
      isPrimary,
    },
  });
}


async function getContacts(userId) {
  return prisma.emergencyContact.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}


async function updateContact(userId, contactId, contactData) {
  const id = Number(contactId);

  if (Number.isNaN(id)) {
    throw new Error("Invalid contact ID");
  }

  const {
    name,
    phone,
    relationship,
    isPrimary = false,
  } = contactData;

  if (!name || !phone) {
    throw new Error("Name and phone are required");
  }

  const existingContact =
    await prisma.emergencyContact.findFirst({
      where: {
        id,
        userId,
      },
    });

  if (!existingContact) {
    throw new Error("Contact not found");
  }

  if (isPrimary) {
    await prisma.emergencyContact.updateMany({
      where: {
        userId,
        NOT: {
          id,
        },
      },
      data: {
        isPrimary: false,
      },
    });
  }

  return prisma.emergencyContact.update({
    where: {
      id,
    },
    data: {
      name,
      phone,
      relationship: relationship || null,
      isPrimary,
    },
  });
}


async function deleteContact(userId, contactId) {
  const id = Number(contactId);

  if (Number.isNaN(id)) {
    throw new Error("Invalid contact ID");
  }

  const existingContact =
    await prisma.emergencyContact.findFirst({
      where: {
        id,
        userId,
      },
    });

  if (!existingContact) {
    throw new Error("Contact not found");
  }

  await prisma.emergencyContact.delete({
    where: {
      id,
    },
  });

  return true;
}


module.exports = {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
};