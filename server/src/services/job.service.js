const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function getJobs(filters = {}) {
  const {
    search,
    category,
    location,
    jobType,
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

  if (jobType) {
    where.jobType = {
      equals: jobType,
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
        company: {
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

  return prisma.job.findMany({
    where,
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function getJobById(jobId) {
  return prisma.job.findUnique({
    where: {
      id: Number(jobId),
    },
  });
}

async function createJob(jobData) {
  const {
    title,
    company,
    description,
    location,
    jobType,
    category,
    salary,
    skills,
    applyUrl,
  } = jobData;

  if (
    !title ||
    !company ||
    !description ||
    !location ||
    !jobType ||
    !category
  ) {
    throw new Error(
      "Title, company, description, location, job type and category are required"
    );
  }

  return prisma.job.create({
    data: {
      title,
      company,
      description,
      location,
      jobType,
      category,
      salary: salary || null,
      skills: skills || null,
      applyUrl: applyUrl || null,
    },
  });
}

module.exports = {
  getJobs,
  getJobById,
  createJob,
};