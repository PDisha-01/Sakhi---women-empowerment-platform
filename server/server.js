const express = require("express");
const cors = require("cors");

const { env, assertRequiredEnv, isOriginAllowed } = require("./src/config/env");
const {
  securityHeaders,
  requestContext,
  createRateLimiter,
} = require("./src/middleware/security.middleware");
const {
  notFoundHandler,
  errorHandler,
} = require("./src/middleware/error.middleware");
const { openapiSpec, renderDocsHtml } = require("./src/docs/openapi");

const healthRoutes = require("./src/routes/health.routes");
const authRoutes = require("./src/routes/auth.routes");
const userRoutes = require("./src/routes/user.routes");
const dashboardRoutes = require("./src/routes/dashboard.routes");
const safetyRoutes = require("./src/routes/safety.routes");
const contactRoutes = require("./src/routes/contact.routes");
const jobRoutes = require("./src/routes/job.routes");
const freelanceRoutes = require("./src/routes/freelance.routes");
const mentorRoutes = require("./src/routes/mentor.routes");

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(securityHeaders);
app.use(requestContext);

app.use(
  cors({
    origin(origin, callback) {
      if (isOriginAllowed(origin, env.ALLOWED_ORIGINS)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

const apiRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 180,
  message: "Too many API requests. Please slow down and try again.",
});

app.use("/api", apiRateLimiter);

// Docs & metadata
app.get("/api/openapi.json", (_req, res) => res.json(openapiSpec));
app.get("/api/docs", (_req, res) => res.type("html").send(renderDocsHtml()));

// Core routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/freelancing", freelanceRoutes);
app.use("/api/mentors", mentorRoutes);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    name: "Sakhi API",
    version: "2.0.0",
    status: "OK",
    docs: "/api/docs",
    openapi: "/api/openapi.json",
    health: "/api/health",
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;

if (require.main === module) {
  const missingEnv = assertRequiredEnv();
  if (missingEnv.length > 0) {
    console.warn(
      `⚠️  Missing environment variable(s): ${missingEnv.join(", ")}. Database and auth endpoints may fail until configured.`
    );
  }

  const server = app.listen(env.PORT, () => {
    console.log(`Sakhi API v2.0.0 running on http://localhost:${env.PORT}`);
    console.log(`API docs available at http://localhost:${env.PORT}/api/docs`);
  });

  const shutdown = (signal) => {
    console.log(`\n${signal} received. Closing Sakhi server gracefully...`);
    server.close(async () => {
      try {
        const prisma = require("./src/lib/prisma");
        await prisma.$disconnect();
      } catch (_err) {
        // Ignore disconnect errors on shutdown
      }
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}
