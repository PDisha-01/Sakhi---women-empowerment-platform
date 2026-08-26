const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const jobs = [
    {
      title: "Frontend Developer Intern",
      company: "TechNova Solutions",
      description:
        "Work on modern web applications and build responsive user interfaces using React.",
      location: "Bengaluru",
      jobType: "Internship",
      category: "Technology",
      salary: "₹15,000/month",
      skills: "React, JavaScript, HTML, CSS",
      applyUrl: "https://example.com/jobs/frontend-intern",
    },
    {
      title: "Software Developer",
      company: "InnovateTech",
      description:
        "Develop and maintain scalable software applications while working with an experienced engineering team.",
      location: "Hyderabad",
      jobType: "Full-time",
      category: "Technology",
      salary: "₹6-10 LPA",
      skills: "Java, Python, SQL, Git",
      applyUrl: "https://example.com/jobs/software-developer",
    },
    {
      title: "Data Analyst Intern",
      company: "DataWorks India",
      description:
        "Analyze datasets, create dashboards and generate insights that support business decisions.",
      location: "Pune",
      jobType: "Internship",
      category: "Data",
      salary: "₹18,000/month",
      skills: "Python, SQL, Excel, Power BI",
      applyUrl: "https://example.com/jobs/data-analyst-intern",
    },
    {
      title: "UI/UX Designer",
      company: "Creative Labs",
      description:
        "Design intuitive digital experiences and collaborate with developers to improve product usability.",
      location: "Mumbai",
      jobType: "Full-time",
      category: "Design",
      salary: "₹5-8 LPA",
      skills: "Figma, UI Design, UX Research, Prototyping",
      applyUrl: "https://example.com/jobs/uiux-designer",
    },
    {
      title: "Digital Marketing Intern",
      company: "GrowthSphere",
      description:
        "Assist with social media campaigns, content creation, SEO and digital marketing analytics.",
      location: "Remote",
      jobType: "Internship",
      category: "Marketing",
      salary: "₹12,000/month",
      skills: "SEO, Social Media, Content Writing, Analytics",
      applyUrl: "https://example.com/jobs/marketing-intern",
    },
    {
      title: "Python Developer",
      company: "CodeCraft Technologies",
      description:
        "Build backend services and automation tools using Python and modern development practices.",
      location: "Chennai",
      jobType: "Full-time",
      category: "Technology",
      salary: "₹5-9 LPA",
      skills: "Python, Django, REST API, PostgreSQL",
      applyUrl: "https://example.com/jobs/python-developer",
    },
  ];

  for (const job of jobs) {
  await prisma.job.create({
    data: {
      ...job,
      updatedAt: new Date(),
    },
  });
}

  console.log(`Successfully inserted ${jobs.length} jobs.`);
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });