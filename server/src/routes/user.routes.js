const express = require("express");
const userController = require("../controllers/user.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const { updateProfileSchema } = require("../validators/schemas");

const router = express.Router();

router.get("/me", authenticate, userController.getProfile);
router.patch("/me", authenticate, validate(updateProfileSchema), userController.updateProfile);

module.exports = router;
