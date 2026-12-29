const prisma = require("../lib/prisma");
const { AppError, parsePagination, buildMeta } = require("../lib/errors");

async function getJobs(query = {}) {
  const { search, category, location, jobType } = query;
  const { page, limit, skip } = parsePagination(query);

  const where = {};

  if (category && category !== "all") {
    where.category = { equals: category, mode: "insensitive" };
  }

  if (location && location !== "all") {
    where.location = { contains: location, mode: "insensitive" };
  }

  if (jobType && jobType !== "all") {
    where.jobType = { equals: jobType, mode: "insensitive" };
  }

  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { company: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { skills: { contains: q, mode: "insensitive" } },
      { location: { contains: q, mode: "insensitive" } },
    ];
  }

  const [jobs, total, categoriesRaw, jobTypesRaw] = await Promise.all([
    prisma.job.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.job.count({ where }),
    prisma.job.findMany({ select: { category: true }, distinct: ["category"] }),
    prisma.job.findMany({ select: { jobType: true }, distinct: ["jobType"] }),
  ]);

  return {
    jobs,
    meta: buildMeta(total, page, limit),
    facets: {
      categories: categoriesRaw.map((c) => c.category).sort(),
      jobTypes: jobTypesRaw.map((t) => t.jobType).sort(),
    },
  };
}

async function getJobById(jobId) {
  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) {
    throw new AppError(404, "Job not found");
  }
  return job;
}

async function createJob(jobData) {
  return prisma.job.create({
    data: {
      title: jobData.title,
      company: jobData.company,
      description: jobData.description,
      location: jobData.location,
      jobType: jobData.jobType,
      category: jobData.category,
      salary: jobData.salary ?? null,
      skills: jobData.skills ?? null,
      applyUrl: jobData.applyUrl ?? null,
      updatedAt: new Date(),
    },
  });
}

async function deleteJob(jobId) {
  const existing = await prisma.job.findUnique({ where: { id: jobId } });
  if (!existing) {
    throw new AppError(404, "Job not found");
  }
  await prisma.job.delete({ where: { id: jobId } });
  return true;
}

module.exports = {
  getJobs,
  getJobById,
  createJob,
  deleteJob,
};
