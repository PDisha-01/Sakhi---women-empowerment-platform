const prisma = require("../lib/prisma");

async function getFreelanceOpportunities(filters = {}) {
  const {
    search,
    category,
    location,
    workType,
  } = filters;

  const where = {};

  if (category) {
    where.category = {
      equals: category,
      mode: "insensitive",
    };
  }

  if (location) {
    where.location = {
      contains: location,
      mode: "insensitive",
    };
  }

  if (workType) {
    where.workType = {
      equals: workType,
      mode: "insensitive",
    };
  }

  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        client: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        skills: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  return prisma.freelanceOpportunity.findMany({
    where,
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function getFreelanceOpportunityById(opportunityId) {
  return prisma.freelanceOpportunity.findUnique({
    where: {
      id: Number(opportunityId),
    },
  });
}

async function createFreelanceOpportunity(opportunityData) {
  const {
    title,
    client,
    description,
    category,
    location,
    workType,
    budget,
    skills,
    applyUrl,
  } = opportunityData;

  if (
    !title ||
    !client ||
    !description ||
    !category ||
    !location ||
    !workType
  ) {
    throw new Error(
      "Title, client, description, category, location and work type are required"
    );
  }

  return prisma.freelanceOpportunity.create({
    data: {
      title,
      client,
      description,
      category,
      location,
      workType,
      budget: budget || null,
      skills: skills || null,
      applyUrl: applyUrl || null,
    },
  });
}

module.exports = {
  getFreelanceOpportunities,
  getFreelanceOpportunityById,
  createFreelanceOpportunity,
};
