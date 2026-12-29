const express = require("express");
const authController = require("../controllers/auth.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { createRateLimiter } = require("../middleware/security.middleware");
const {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} = require("../validators/schemas");

const router = express.Router();

const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: "Too many authentication attempts. Please try again in 15 minutes.",
});

router.post("/register", authRateLimiter, validate(registerSchema), authController.register);
router.post("/login", authRateLimiter, validate(loginSchema), authController.login);
router.get("/me", authenticate, authController.me);
router.patch(
  "/password",
  authenticate,
  validate(changePasswordSchema),
  authController.changePassword
);

module.exports = router;
