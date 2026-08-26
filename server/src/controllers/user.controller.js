const { z } = require("zod");
const userService = require("../services/user.service");

const updateProfileSchema = z.object({
  name: z
    .string()
    .min(2, "Name must contain at least 2 characters")
    .optional(),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must contain 10 digits")
    .optional(),
});

async function getProfile(req, res) {
  try {
    const user = await userService.getUserProfile(
      req.user.userId
    );

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.error("Get profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function updateProfile(req, res) {
  try {
    const validation = updateProfileSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues,
      });
    }

    const user = await userService.updateUserProfile(
      req.user.userId,
      validation.data
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

module.exports = {
  getProfile,
  updateProfile,
};