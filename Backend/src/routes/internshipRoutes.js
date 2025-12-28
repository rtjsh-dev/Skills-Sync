/**
 * Internship Routes
 *
 * Purpose: Define internship-related API endpoints
 *
 * Responsibilities:
 * - GET /api/internships - Get all internships (with filters)
 * - GET /api/internships/:id - Get single internship by ID
 * - POST /api/internships - Create new internship (protected)
 * - PUT /api/internships/:id - Update internship (protected)
 * - DELETE /api/internships/:id - Delete internship (protected)
 * - POST /api/internships/:id/apply - Apply for internship (protected)
 * - PUT /api/internships/:id/applications/:appId - Update application status (protected)
 * - GET /api/internships/user/applications - Get user's applications (protected)
 * - GET /api/internships/recommended - Get recommended internships (protected)
 */

const express = require("express");
const {
  getInternships,
  getInternship,
  createInternship,
  updateInternship,
  applyInternship,
} = require("../controllers/internshipController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getInternships).post(protect, createInternship);

router.route("/:id").get(getInternship).put(protect, updateInternship);

router.post("/:id/apply", protect, applyInternship);

module.exports = router;
