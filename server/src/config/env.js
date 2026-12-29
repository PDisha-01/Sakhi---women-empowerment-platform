try {
  require("dotenv").config();
} catch (_) {
  // dotenv may be omitted in environments where variables are injected directly
}

const DEFAULT_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "https://sakhi-women-empowerment.vercel.app",
];

function parseAllowedOrigins() {
  const envOrigins = (process.env.CORS_ORIGINS || process.env.CLIENT_URL || "")
    .split(",")
    .map((item) => item.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return Array.from(new Set([...DEFAULT_ORIGINS, ...envOrigins]));
}

function isOriginAllowed(origin, allowedOrigins) {
  if (!origin) {
    return true;
  }

  const normalized = origin.replace(/\/$/, "");
  if (allowedOrigins.includes(normalized)) {
    return true;
  }

  // Allow Vercel preview deployments for the Sakhi frontend
  if (/^https:\/\/sakhi-women-empowerment(-[a-z0-9-]+)?\.vercel\.app$/i.test(normalized)) {
    return true;
  }

  return false;
}

const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 5000,
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  ALLOWED_ORIGINS: parseAllowedOrigins(),
  isOriginAllowed,
};

function assertRequiredEnv() {
  const missing = [];
  if (!env.DATABASE_URL) missing.push("DATABASE_URL");
  if (!env.JWT_SECRET) missing.push("JWT_SECRET");
  return missing;
}

module.exports = {
  env,
  assertRequiredEnv,
  isOriginAllowed,
};
