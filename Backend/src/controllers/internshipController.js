/**
 * Internship Controller
 *
 * Purpose: Handle internship-related business logic
 *
 * Responsibilities:
 * - Get all internships (with filtering, sorting, pagination)
 * - Get single internship by ID
 * - Create new internship posting
 * - Update existing internship
 * - Delete internship posting
 * - Apply for internship
 * - Withdraw application
 * - Update application status (for employers)
 * - Get user's applications
 * - Search internships by location, skills, company
 * - Get recommended internships for user
 * - Handle internship permissions and authorization
 */

const Internship = require("../models/Internship");

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
exports.getInternships = async (req, res) => {
  try {
    const {
      skills,
      location,
      internshipType,
      status,
      page = 1,
      limit = 10,
    } = req.query;

    // Build filter object
    const filter = {};
    if (skills) filter.requiredSkills = { $in: skills.split(",") };
    if (location) filter.location = new RegExp(location, "i");
    if (internshipType) filter.internshipType = internshipType;
    if (status) filter.status = status;

    const internships = await Internship.find(filter)
      .populate("postedBy", "name email")
      .populate("applicants.user", "name email skills")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Internship.countDocuments(filter);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      internships,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single internship
// @route   GET /api/internships/:id
// @access  Public
exports.getInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
      .populate("postedBy", "name email")
      .populate("applicants.user", "name email skills");

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.status(200).json({ success: true, internship });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new internship
// @route   POST /api/internships
// @access  Private
exports.createInternship = async (req, res) => {
  try {
    const internship = await Internship.create({
      ...req.body,
      postedBy: req.user.id,
    });

    res.status(201).json({ success: true, internship });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Private
exports.updateInternship = async (req, res) => {
  try {
    let internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    // Check if user posted the internship
    if (internship.postedBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this internship" });
    }

    internship = await Internship.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, internship });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Apply for internship
// @route   POST /api/internships/:id/apply
// @access  Private
exports.applyInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    // Check if already applied
    const alreadyApplied = internship.applicants.find(
      (app) => app.user.toString() === req.user.id
    );

    if (alreadyApplied) {
      return res
        .status(400)
        .json({ message: "Already applied to this internship" });
    }

    internship.applicants.push({ user: req.user.id });
    await internship.save();

    res
      .status(200)
      .json({ success: true, message: "Application submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
