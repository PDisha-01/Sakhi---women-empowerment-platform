const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const mentors = [
  {
    name: "Ananya Sharma",
    email: "ananya.mentor@sakhi.com",
    profileImage: null,
    bio: "Software engineer and career mentor helping women build strong careers in technology.",
    expertise: "Software Development",
    experience: 8,
    industry: "Technology",
    skills: "React, JavaScript, Node.js, Career Development",
    availability: "Weekends",
    rating: 4.9,
  },
  {
    name: "Priya Mehta",
    email: "priya.mentor@sakhi.com",
    profileImage: null,
    bio: "Data professional passionate about helping students and women transition into data careers.",
    expertise: "Data Science",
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
    bio: "Product designer and UX mentor helping aspiring designers build portfolios and enter the design industry.",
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
    bio: "Digital marketing strategist mentoring women interested in building careers and businesses online.",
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
    bio: "HR professional and career coach helping students prepare for interviews, resumes and professional growth.",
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
    bio: "Freelance consultant helping women start and grow sustainable freelance careers.",
    expertise: "Freelancing",
    experience: 7,
    industry: "Freelancing",
    skills: "Freelancing, Client Management, Personal Branding, Canva",
    availability: "Weekends",
    rating: 4.9,
  },
];

async function main() {
  for (const mentor of mentors) {
    await prisma.mentor.create({
      data: mentor,
    });
  }

  console.log(`Successfully inserted ${mentors.length} mentors.`);
}

main()
  .catch((error) => {
    console.error("Mentor seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });