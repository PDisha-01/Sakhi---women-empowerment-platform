const mentorService = require("../services/mentor.service");

async function getAllMentors(req, res) {
  try {
    const mentors = await mentorService.getAllMentors();

    res.status(200).json({
      success: true,
      mentors,
    });
  } catch (error) {
    console.error("Get mentors error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch mentors",
    });
  }
}

async function getMentorById(req, res) {
  try {
    const mentor = await mentorService.getMentorById(req.params.id);

    if (!mentor) {
      return res.status(404).json({
        success: false,
        message: "Mentor not found",
      });
    }

    res.status(200).json({
      success: true,
      mentor,
    });
  } catch (error) {
    console.error("Get mentor error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch mentor",
    });
  }
}

module.exports = {
  getAllMentors,
  getMentorById,
};