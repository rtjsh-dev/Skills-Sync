/**
 * Project Controller
 *
 * Purpose: Handle project-related business logic
 *
 * Responsibilities:
 * - Get all projects (with filtering, sorting, pagination)
 * - Get single project by ID
 * - Create new project
 * - Update existing project
 * - Delete project
 * - Join a project (add user to team)
 * - Leave a project (remove user from team)
 * - Get user's projects
 * - Search projects by skills or keywords
 * - Get recommended projects for user
 * - Handle project permissions and authorization
 */

const Project = require("../models/Project");

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
exports.getProjects = async (req, res) => {
  try {
    const { skills, category, status, page = 1, limit = 10 } = req.query;

    // Build filter object
    const filter = {};
    if (skills) filter.requiredSkills = { $in: skills.split(",") };
    if (category) filter.category = category;
    if (status) filter.status = status;

    const projects = await Project.find(filter)
      .populate("creator", "name email")
      .populate("teamMembers.user", "name email skills")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Project.countDocuments(filter);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      projects,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("creator", "name email skills")
      .populate("teamMembers.user", "name email skills");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      creator: req.user.id,
    });

    res.status(201).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
exports.updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is the creator
    if (project.creator.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this project" });
    }

    project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is the creator
    if (project.creator.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this project" });
    }

    await project.deleteOne();

    res.status(200).json({ success: true, message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
