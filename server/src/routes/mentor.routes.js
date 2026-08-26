const express = require("express");
const mentorController = require("../controllers/mentor.controller");

const router = express.Router();

router.get("/", mentorController.getAllMentors);
router.get("/:id", mentorController.getMentorById);

module.exports = router;