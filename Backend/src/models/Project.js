/**
 * Project Model
 *
 * Purpose: Define Project schema and model for MongoDB
 *
 * Responsibilities:
 * - Define project data structure (title, description, skills, etc.)
 * - Store project creator/owner information
 * - Track team members and their roles
 * - Store required skills for the project
 * - Define project status (open, in-progress, completed)
 * - Track project timeline (start date, end date, deadlines)
 * - Store project category and tags
 * - Manage project visibility (public/private)
 * - Timestamps for createdAt and updatedAt
 */

const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a project title"],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, "Please provide a project description"],
      maxlength: 1000,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    requiredSkills: {
      type: [String],
      required: [true, "Please specify required skills"],
    },
    teamMembers: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        role: {
          type: String,
          default: "Member",
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    maxTeamSize: {
      type: Number,
      default: 5,
    },
    status: {
      type: String,
      enum: ["open", "in-progress", "completed", "closed"],
      default: "open",
    },
    category: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Project", projectSchema);
