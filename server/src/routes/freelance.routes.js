
const express = require("express");

const {
  getFreelanceOpportunities,
  getFreelanceOpportunityById,
} = require("../controllers/freelance.controller");

const router = express.Router();

router.get("/", getFreelanceOpportunities);

router.get("/:id", getFreelanceOpportunityById);

module.exports = router;

