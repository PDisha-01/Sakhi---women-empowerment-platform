const userService = require("../services/user.service");
const { asyncHandler } = require("../lib/errors");

const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getUserProfile(req.user.userId);

  return res.status(200).json({
    success: true,
    user,
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateUserProfile(req.user.userId, req.body);

  return res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user,
  });
});

module.exports = {
  getProfile,
  updateProfile,
};
