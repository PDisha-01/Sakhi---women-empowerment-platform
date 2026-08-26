
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const opportunities = [
  {
    title: "Social Media Content Creator",
    client: "BrightWave Media",
    description:
      "Create engaging social media posts, captions and short-form content for a growing digital brand.",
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
      "Design and develop responsive website pages for small businesses using modern frontend technologies.",
    category: "Technology",
    location: "Remote",
    workType: "Freelance",
    budget: "₹15,000 - ₹30,000",
    skills: "HTML, CSS, JavaScript, React",
    applyUrl: "https://example.com/freelance/frontend",
  },
  {
    title: "Graphic Designer",
    client: "CreativeNest",
    description:
      "Create social media graphics, promotional banners and simple marketing materials.",
    category: "Design",
    location: "Remote",
    workType: "Part-time Freelance",
    budget: "₹10,000 - ₹20,000",
    skills: "Canva, Photoshop, Graphic Design",
    applyUrl: "https://example.com/freelance/graphic-design",
  },
  {
    title: "Content Writer",
    client: "WriteWell Solutions",
    description:
      "Write clear and engaging articles, website content and informative blog posts.",
    category: "Writing",
    location: "Remote",
    workType: "Freelance",
    budget: "₹5,000 - ₹12,000",
    skills: "Content Writing, SEO, Research",
    applyUrl: "https://example.com/freelance/content-writing",
  },
  {
    title: "Data Entry Assistant",
    client: "DataPoint Services",
    description:
      "Organize spreadsheets, update records and maintain accurate digital information.",
    category: "Data & Administration",
    location: "Remote",
    workType: "Part-time Freelance",
    budget: "₹6,000 - ₹10,000",
    skills: "Excel, Google Sheets, Data Entry",
    applyUrl: "https://example.com/freelance/data-entry",
  },
  {
    title: "Online Tutor",
    client: "LearnBridge",
    description:
      "Provide online tutoring and academic support to school and college students.",
    category: "Education",
    location: "Remote",
    workType: "Freelance",
    budget: "₹8,000 - ₹18,000",
    skills: "Teaching, Communication, Subject Knowledge",
    applyUrl: "https://example.com/freelance/online-tutor",
  },
];

async function main() {
  for (const opportunity of opportunities) {
    await prisma.freelanceOpportunity.create({
      data: opportunity,
    });
  }

  console.log(
    `Successfully inserted ${opportunities.length} freelance opportunities.`
  );
}

main()
  .catch((error) => {
    console.error("Freelancing seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

