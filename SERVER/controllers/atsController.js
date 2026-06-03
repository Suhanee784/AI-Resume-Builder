export const calculateATSScore = async (req, res) => {
  try {
    const {
      name,
      summary,
      skills,
      experience,
      education,
      projects,
    } = req.body;

    let score = 0;
    const suggestions = [];

    // Name
    if (name && name.length > 2) {
      score += 10;
    } else {
      suggestions.push("Add proper full name");
    }

    // Summary
    if (summary && summary.length > 50) {
      score += 20;
    } else {
      suggestions.push("Add professional summary");
    }
      // Skills
    if (skills && skills.length >= 5) {
      score += 20;
    } else {
      suggestions.push("Add at least 5 skills");
    }

    // Experience
    if (experience && experience.length > 0) {
      score += 20;
    } else {
      suggestions.push("Add work experience/projects");
    }

    // Education
    if (education && education.length > 0) {
      score += 15;
    } else {
      suggestions.push("Add education details");
    }

    // Projects
    if (projects && projects.length > 0) {
      score += 15;
    } else {
      suggestions.push("Add projects section");
    }
     return res.status(200).json({
      success: true,
      atsScore: score,
      suggestions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};