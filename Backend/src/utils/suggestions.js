/**
 * Suggestions Utility
 *
 * Purpose: Backend algorithms for generating recommendations
 *
 * Responsibilities:
 * - Calculate skill match percentage between user and project/internship
 * - Rank projects by relevance to user skills
 * - Rank internships by user profile fit
 * - Generate personalized suggestions
 * - Implement collaborative filtering
 * - Weight recommendations by multiple factors:
 *   - Skill match
 *   - User interests
 *   - Past activities
 *   - Popularity
 * - Sort and filter recommendations
 */

/**
 * Calculate skill match percentage
 * @param {Array} userSkills - User's skills
 * @param {Array} requiredSkills - Required skills for project/internship
 * @returns {Number} - Match percentage (0-100)
 */
exports.calculateSkillMatch = (userSkills, requiredSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) return 0;

  const matchedSkills = userSkills.filter((skill) =>
    requiredSkills.some(
      (reqSkill) => reqSkill.toLowerCase() === skill.toLowerCase()
    )
  );

  return Math.round((matchedSkills.length / requiredSkills.length) * 100);
};

/**
 * Get recommended projects for user
 * @param {Object} user - User object with skills
 * @param {Array} projects - All available projects
 * @returns {Array} - Sorted array of recommended projects
 */
exports.getRecommendedProjects = (user, projects) => {
  const recommendations = projects.map((project) => ({
    ...project.toObject(),
    matchScore: this.calculateSkillMatch(user.skills, project.requiredSkills),
  }));

  // Sort by match score descending
  return recommendations
    .filter((rec) => rec.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
};

/**
 * Get recommended internships for user
 * @param {Object} user - User object with skills
 * @param {Array} internships - All available internships
 * @returns {Array} - Sorted array of recommended internships
 */
exports.getRecommendedInternships = (user, internships) => {
  const recommendations = internships.map((internship) => ({
    ...internship.toObject(),
    matchScore: this.calculateSkillMatch(
      user.skills,
      internship.requiredSkills
    ),
  }));

  // Sort by match score descending
  return recommendations
    .filter((rec) => rec.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
};
