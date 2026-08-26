
const freelanceService = require("../services/freelance.service");

async function getFreelanceOpportunities(req, res) {
  try {
    const {
      category,
      location,
      workType,
    } = req.query;

    const opportunities =
      await freelanceService.getFreelanceOpportunities({
        category,
        location,
        workType,
      });

    return res.status(200).json({
      success: true,
      opportunities,
    });
  } catch (error) {
    console.error("=================================");
    console.error("FREELANCE API ERROR");
    console.error(error);
    console.error("=================================");

    return res.status(500).json({
      success: false,
      message: "Unable to fetch freelance opportunities",
      error: error.message,
    });
  }
}

async function getFreelanceOpportunityById(req, res) {
  try {
    const { id } = req.params;

    const opportunity =
      await freelanceService.getFreelanceOpportunityById(id);

    if (!opportunity) {
      return res.status(404).json({
        success: false,
        message: "Freelance opportunity not found",
      });
    }

    return res.status(200).json({
      success: true,
      opportunity,
    });
  } catch (error) {
    console.error("Get freelance opportunity error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch freelance opportunity",
      error: error.message,
    });
  }
}

module.exports = {
  getFreelanceOpportunities,
  getFreelanceOpportunityById,
};

