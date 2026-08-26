const { z } = require("zod");
const authService = require("../services/auth.service");

const registerSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),

  email: z.string().email("Please provide a valid email"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must contain 10 digits")
    .optional(),
});

const loginSchema = z.object({
  email: z.string().email("Please provide a valid email"),

  password: z
    .string()
    .min(1, "Password is required"),
});

async function register(req, res) {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
    }

    const user = await authService.registerUser(validation.data);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    if (error.message === "Email is already registered") {
      return res.status(409).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Register error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function login(req, res) {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
    }

    const loginResult = await authService.loginUser(validation.data);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      ...loginResult,
    });
  } catch (error) {
    if (error.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function me(req, res) {
  try {
    const user = await authService.getCurrentUser(req.user.userId);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

module.exports = {
  register,
  login,
  me,
};