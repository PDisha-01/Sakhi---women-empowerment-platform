const { z } = require("zod");

const optionalPhoneSchema = z
  .union([
    z.string().trim().regex(/^[0-9]{10}$/, "Phone number must contain exactly 10 digits"),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((val) => (val === "" || val === undefined ? null : val));

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(80, "Name must be 80 characters or fewer"),
  email: z.string().trim().toLowerCase().email("Please provide a valid email address"),
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters")
    .max(128, "Password is too long"),
  phone: optionalPhoneSchema,
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please provide a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z
    .string()
    .min(8, "New password must contain at least 8 characters")
    .max(128, "New password is too long"),
});

const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(80, "Name must be 80 characters or fewer")
      .optional(),
    phone: optionalPhoneSchema,
  })
  .refine((data) => data.name !== undefined || data.phone !== undefined, {
    message: "Please provide at least one field to update",
  });

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Contact name must contain at least 2 characters")
    .max(80, "Contact name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Phone number must contain exactly 10 digits"),
  relationship: z
    .string()
    .trim()
    .max(50, "Relationship must be 50 characters or fewer")
    .optional()
    .nullable()
    .transform((val) => (val ? val : null)),
  isPrimary: z.boolean().optional().default(false),
});

const sosSchema = z.object({
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
  type: z.enum(["SOS", "CHECK_IN"]).optional().default("SOS"),
});

const updateEventStatusSchema = z.object({
  status: z.enum(["ACTIVE", "RESOLVED", "CANCELLED"]),
});

const safeUrlSchema = z
  .union([
    z
      .string()
      .trim()
      .url("Apply URL must be a valid URL")
      .refine((url) => /^https?:\/\//i.test(url), "URL must start with http:// or https://"),
    z.literal(""),
    z.null(),
  ])
  .optional()
  .transform((val) => (val ? val : null));

const createJobSchema = z.object({
  title: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(3000),
  location: z.string().trim().min(2).max(100),
  jobType: z.string().trim().min(2).max(60),
  category: z.string().trim().min(2).max(80),
  salary: z.string().trim().max(80).optional().nullable().transform((v) => v || null),
  skills: z.string().trim().max(400).optional().nullable().transform((v) => v || null),
  applyUrl: safeUrlSchema,
});

const createFreelanceSchema = z.object({
  title: z.string().trim().min(2).max(120),
  client: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(3000),
  category: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(100),
  workType: z.string().trim().min(2).max(60),
  budget: z.string().trim().max(80).optional().nullable().transform((v) => v || null),
  skills: z.string().trim().max(400).optional().nullable().transform((v) => v || null),
  applyUrl: safeUrlSchema,
});

const mentorshipRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters) about your goals")
    .max(1000, "Message must be 1000 characters or fewer"),
});

const updateMentorshipRequestSchema = z.object({
  status: z.enum(["PENDING", "ACCEPTED", "DECLINED", "CANCELLED"]),
});

const createSessionSchema = z.object({
  scheduledAt: z
    .string()
    .refine((value) => !Number.isNaN(Date.parse(value)), "Please provide a valid date and time")
    .refine((value) => Date.parse(value) > Date.now() - 5 * 60 * 1000, "Session time must be in the future"),
  duration: z.number().int().min(15).max(180).optional().default(45),
  meetingUrl: safeUrlSchema,
});

const updateSessionStatusSchema = z.object({
  status: z.enum(["SCHEDULED", "COMPLETED", "CANCELLED"]),
});

module.exports = {
  registerSchema,
  loginSchema,
  changePasswordSchema,
  updateProfileSchema,
  contactSchema,
  sosSchema,
  updateEventStatusSchema,
  createJobSchema,
  createFreelanceSchema,
  mentorshipRequestSchema,
  updateMentorshipRequestSchema,
  createSessionSchema,
  updateSessionStatusSchema,
};
