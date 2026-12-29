const prisma = require("../lib/prisma");
const { AppError, parsePagination, buildMeta } = require("../lib/errors");

async function getFreelanceOpportunities(query = {}) {
  const { search, category, location, workType } = query;
  const { page, limit, skip } = parsePagination(query);

  const where = {};

  if (category && category !== "all") {
    where.category = { equals: category, mode: "insensitive" };
  }

  if (location && location !== "all") {
    where.location = { contains: location, mode: "insensitive" };
  }

  if (workType && workType !== "all") {
    where.workType = { equals: workType, mode: "insensitive" };
  }

  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { client: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { skills: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
    ];
  }

  const [opportunities, total, categoriesRaw, workTypesRaw] = await Promise.all([
    prisma.freelanceOpportunity.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.freelanceOpportunity.count({ where }),
    prisma.freelanceOpportunity.findMany({
      select: { category: true },
      distinct: ["category"],
    }),
    prisma.freelanceOpportunity.findMany({
      select: { workType: true },
      distinct: ["workType"],
    }),
  ]);

  return {
    opportunities,
    meta: buildMeta(total, page, limit),
    facets: {
      categories: categoriesRaw.map((c) => c.category).sort(),
      workTypes: workTypesRaw.map((w) => w.workType).sort(),
    },
  };
}

async function getFreelanceOpportunityById(opportunityId) {
  const opportunity = await prisma.freelanceOpportunity.findUnique({
    where: { id: opportunityId },
  });

  if (!opportunity) {
    throw new AppError(404, "Freelance opportunity not found");
  }

  return opportunity;
}

async function createFreelanceOpportunity(opportunityData) {
  return prisma.freelanceOpportunity.create({
    data: {
      title: opportunityData.title,
      client: opportunityData.client,
      description: opportunityData.description,
      category: opportunityData.category,
      location: opportunityData.location,
      workType: opportunityData.workType,
      budget: opportunityData.budget ?? null,
      skills: opportunityData.skills ?? null,
      applyUrl: opportunityData.applyUrl ?? null,
    },
  });
}

async function deleteFreelanceOpportunity(opportunityId) {
  const existing = await prisma.freelanceOpportunity.findUnique({
    where: { id: opportunityId },
  });

  if (!existing) {
    throw new AppError(404, "Freelance opportunity not found");
  }

  await prisma.freelanceOpportunity.delete({ where: { id: opportunityId } });
  return true;
}

module.exports = {
  getFreelanceOpportunities,
  getFreelanceOpportunityById,
  createFreelanceOpportunity,
  deleteFreelanceOpportunity,
};
