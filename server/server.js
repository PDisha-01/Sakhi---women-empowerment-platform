const express = require("express");
const cors = require("cors");

const healthRoutes = require("./src/routes/health.routes");
const authRoutes = require("./src/routes/auth.routes");
const userRoutes = require("./src/routes/user.routes");
const safetyRoutes = require("./src/routes/safety.routes");
const contactRoutes = require("./src/routes/contact.routes");
const jobRoutes = require("./src/routes/job.routes");
const freelanceRoutes = require("./src/routes/freelance.routes");
const mentorRoutes = require("./src/routes/mentor.routes");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://sakhi-women-empowerment-platform-0.vercel.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/freelancing", freelanceRoutes);
app.use("/api/mentors", mentorRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Sakhi backend is running",
    status: "OK"
  });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Sakhi server running on port ${PORT}`);
  });
}