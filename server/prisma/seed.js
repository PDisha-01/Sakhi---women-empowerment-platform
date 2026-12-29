const prisma = require("../src/lib/prisma");

const jobs = [
  {
    title: "Frontend Developer Intern",
    company: "TechNova Solutions",
    description:
      "Work on modern web applications and build responsive user interfaces using React and accessible design systems.",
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
      "Develop and maintain scalable backend and full-stack software applications alongside an experienced engineering team.",
    location: "Hyderabad",
    jobType: "Full-time",
    category: "Technology",
    salary: "₹6-10 LPA",
    skills: "Node.js, Python, SQL, Git",
    applyUrl: "https://example.com/jobs/software-developer",
  },
  {
    title: "Data Analyst Intern",
    company: "DataWorks India",
    description:
      "Analyze datasets, build executive dashboards, and generate actionable insights that support product and business decisions.",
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
      "Design intuitive digital experiences, conduct user research, and collaborate with developers to improve product usability.",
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
      "Assist with social media campaigns, content creation, SEO audits, and digital marketing performance analytics.",
    location: "Remote",
    jobType: "Internship",
    category: "Marketing",
    salary: "₹12,000/month",
    skills: "SEO, Social Media, Content Writing, Analytics",
    applyUrl: "https://example.com/jobs/marketing-intern",
  },
  {
    title: "Python Backend Developer",
    company: "CodeCraft Technologies",
    description:
      "Build reliable APIs, data pipelines, and automation tools using Python, PostgreSQL, and modern cloud practices.",
    location: "Chennai",
    jobType: "Full-time",
    category: "Technology",
    salary: "₹5-9 LPA",
    skills: "Python, Django, REST API, PostgreSQL",
    applyUrl: "https://example.com/jobs/python-developer",
  },
  {
    title: "Product Operations Associate",
    company: "NariVentures",
    description:
      "Coordinate cross-functional product launches, monitor community feedback, and improve onboarding workflows.",
    location: "Remote",
    jobType: "Full-time",
    category: "Business",
    salary: "₹4.5-7 LPA",
    skills: "Operations, Communication, Excel, Notion",
    applyUrl: "https://example.com/jobs/product-ops",
  },
  {
    title: "QA Automation Engineer",
    company: "QualityFirst Systems",
    description:
      "Create end-to-end automated test suites, report bugs clearly, and champion release quality across web apps.",
    location: "Noida",
    jobType: "Hybrid",
    category: "Technology",
    salary: "₹6-9 LPA",
    skills: "Playwright, JavaScript, API Testing, CI/CD",
    applyUrl: "https://example.com/jobs/qa-automation",
  },
];

const freelanceOpportunities = [
  {
    title: "Social Media Content Creator",
    client: "BrightWave Media",
    description:
      "Create engaging social media posts, captions, and short-form video scripts for a growing D2C lifestyle brand.",
    category: "Digital Marketing",
    location: "Remote",
    workType: "Freelance",
    budget: "₹8,000 - ₹15,000",
    skills: "Canva, Instagram, Content Writing",
    applyUrl: "https://example.com/freelance/social-media",
  },
  {
    title: "Frontend Website Designer",
    client: "PixelCraft Studio",
    description:
      "Design and build responsive marketing websites for women-led small businesses using React and modern CSS.",
    category: "Technology",
    location: "Remote",
    workType: "Freelance",
    budget: "₹15,000 - ₹30,000",
    skills: "HTML, CSS, JavaScript, React",
    applyUrl: "https://example.com/freelance/frontend",
  },
  {
    title: "Brand Graphic Designer",
    client: "CreativeNest",
    description:
      "Create clean social media templates, promotional banners, and product packaging mockups.",
    category: "Design",
    location: "Remote",
    workType: "Part-time Freelance",
    budget: "₹10,000 - ₹20,000",
    skills: "Canva, Photoshop, Graphic Design",
    applyUrl: "https://example.com/freelance/graphic-design",
  },
  {
    title: "SEO Blog & Content Writer",
    client: "WriteWell Solutions",
    description:
      "Write clear, research-backed articles, landing page copy, and informative guides for SaaS clients.",
    category: "Writing",
    location: "Remote",
    workType: "Freelance",
    budget: "₹5,000 - ₹12,000",
    skills: "Content Writing, SEO, Research",
    applyUrl: "https://example.com/freelance/content-writing",
  },
  {
    title: "Operations & Data Assistant",
    client: "DataPoint Services",
    description:
      "Organize spreadsheets, validate catalog entries, and maintain accurate digital records on flexible hours.",
    category: "Data & Administration",
    location: "Remote",
    workType: "Part-time Freelance",
    budget: "₹6,000 - ₹10,000",
    skills: "Excel, Google Sheets, Data Entry",
    applyUrl: "https://example.com/freelance/data-entry",
  },
  {
    title: "Online Academic Tutor",
    client: "LearnBridge",
    description:
      "Provide structured online tutoring and mentorship to school and college students in Math, Science, or English.",
    category: "Education",
    location: "Remote",
    workType: "Freelance",
    budget: "₹8,000 - ₹18,000",
    skills: "Teaching, Communication, Subject Knowledge",
    applyUrl: "https://example.com/freelance/online-tutor",
  },
];

const mentors = [
  {
    name: "Ananya Sharma",
    email: "ananya.mentor@sakhi.com",
    profileImage: null,
    bio: "Senior software engineer helping women break into full-stack engineering, ace interviews, and grow into leadership roles.",
    expertise: "Software Development",
    experience: 8,
    industry: "Technology",
    skills: "React, JavaScript, Node.js, System Design",
    availability: "Weekends",
    rating: 4.9,
  },
  {
    name: "Priya Mehta",
    email: "priya.mentor@sakhi.com",
    profileImage: null,
    bio: "Data science lead passionate about helping students and career switchers build practical analytics and ML portfolios.",
    expertise: "Data Science & AI",
    experience: 7,
    industry: "Data & AI",
    skills: "Python, SQL, Machine Learning, Power BI",
    availability: "Evenings",
    rating: 4.8,
  },
  {
    name: "Neha Kapoor",
    email: "neha.mentor@sakhi.com",
    profileImage: null,
    bio: "Product designer mentoring aspiring designers on UX case studies, portfolio storytelling, and design interviews.",
    expertise: "UI/UX Design",
    experience: 6,
    industry: "Design",
    skills: "Figma, UX Research, UI Design, Prototyping",
    availability: "Weekdays",
    rating: 4.7,
  },
  {
    name: "Riya Banerjee",
    email: "riya.mentor@sakhi.com",
    profileImage: null,
    bio: "Digital marketing strategist helping women grow online careers and launch profitable consumer brands.",
    expertise: "Digital Marketing",
    experience: 9,
    industry: "Marketing",
    skills: "SEO, Social Media, Content Strategy, Analytics",
    availability: "Evenings",
    rating: 4.9,
  },
  {
    name: "Kavya Iyer",
    email: "kavya.mentor@sakhi.com",
    profileImage: null,
    bio: "HR leader and career coach specializing in resume reviews, mock interviews, salary negotiation, and workplace confidence.",
    expertise: "Career Development",
    experience: 10,
    industry: "Human Resources",
    skills: "Resume Building, Interview Preparation, Communication",
    availability: "Weekends",
    rating: 4.8,
  },
  {
    name: "Meera Nair",
    email: "meera.mentor@sakhi.com",
    profileImage: null,
    bio: "Independent consultant helping women price their services, win remote clients, and build sustainable freelance businesses.",
    expertise: "Freelancing & Entrepreneurship",
    experience: 7,
    industry: "Freelancing",
    skills: "Freelancing, Client Management, Personal Branding, Proposals",
    availability: "Weekends",
    rating: 4.9,
  },
];

async function seedJobs() {
  let created = 0;
  for (const job of jobs) {
    const existing = await prisma.job.findFirst({
      where: { title: job.title, company: job.company },
    });
    if (!existing) {
      await prisma.job.create({ data: { ...job, updatedAt: new Date() } });
      created += 1;
    }
  }
  console.log(`Jobs: ${created} created (${jobs.length - created} already existed).`);
}

async function seedFreelance() {
  let created = 0;
  for (const opportunity of freelanceOpportunities) {
    const existing = await prisma.freelanceOpportunity.findFirst({
      where: { title: opportunity.title, client: opportunity.client },
    });
    if (!existing) {
      await prisma.freelanceOpportunity.create({ data: opportunity });
      created += 1;
    }
  }
  console.log(
    `Freelance: ${created} created (${freelanceOpportunities.length - created} already existed).`
  );
}

async function seedMentors() {
  let created = 0;
  for (const mentor of mentors) {
    const existing = await prisma.mentor.findUnique({ where: { email: mentor.email } });
    if (!existing) {
      await prisma.mentor.create({ data: mentor });
      created += 1;
    } else {
      await prisma.mentor.update({
        where: { email: mentor.email },
        data: {
          bio: mentor.bio,
          expertise: mentor.expertise,
          experience: mentor.experience,
          industry: mentor.industry,
          skills: mentor.skills,
          availability: mentor.availability,
          rating: mentor.rating,
        },
      });
    }
  }
  console.log(`Mentors: ${created} created (${mentors.length - created} updated).`);
}

async function main() {
  console.log("Seeding Sakhi database (idempotent)...");
  await seedJobs();
  await seedFreelance();
  await seedMentors();
  console.log("Sakhi seed completed.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
