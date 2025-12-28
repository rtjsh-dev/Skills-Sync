/**
 * Project Routes
 *
 * Purpose: Define project-related API endpoints
 *
 * Responsibilities:
 * - GET /api/projects - Get all projects (with filters)
 * - GET /api/projects/:id - Get single project by ID
 * - POST /api/projects - Create new project (protected)
 * - PUT /api/projects/:id - Update project (protected)
 * - DELETE /api/projects/:id - Delete project (protected)
 * - POST /api/projects/:id/join - Join a project (protected)
 * - POST /api/projects/:id/leave - Leave a project (protected)
 * - GET /api/projects/user/:userId - Get user's projects
 * - GET /api/projects/recommended - Get recommended projects (protected)
 */

const express = require("express");
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(getProjects).post(protect, createProject);

router
  .route("/:id")
  .get(getProject)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

module.exports = router;
