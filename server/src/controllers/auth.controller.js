const authService = require("../services/auth.service");
const { asyncHandler } = require("../lib/errors");

const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);

  return res.status(201).json({
    success: true,
    message: "Account created successfully",
    ...result,
  });
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    ...result,
  });
});

const me = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.userId);

  return res.status(200).json({
    success: true,
    user,
  });
});

const changePassword = asyncHandler(async (req, res) => {
  await authService.changePassword(req.user.userId, req.body);

  return res.status(200).json({
    success: true,
    message: "Password updated successfully",
  });
});

module.exports = {
  register,
  login,
  me,
  changePassword,
};
