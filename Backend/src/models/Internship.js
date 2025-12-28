/**
 * Internship Model
 *
 * Purpose: Define Internship schema and model for MongoDB
 *
 * Responsibilities:
 * - Define internship data structure (company, position, requirements)
 * - Store company information and details
 * - Track required skills and qualifications
 * - Store internship duration and location
 * - Manage stipend/compensation details
 * - Track applicants and their application status
 * - Define application deadline
 * - Store internship type (remote, on-site, hybrid)
 * - Manage internship visibility and status
 * - Timestamps for createdAt and updatedAt
 */

const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide an internship title"],
      trim: true,
      maxlength: 100,
    },
    company: {
      type: String,
      required: [true, "Please provide company name"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide internship description"],
      maxlength: 1500,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    requiredSkills: {
      type: [String],
      required: [true, "Please specify required skills"],
    },
    qualifications: {
      type: [String],
      default: [],
    },
    location: {
      type: String,
      required: [true, "Please specify location"],
    },
    internshipType: {
      type: String,
      enum: ["remote", "on-site", "hybrid"],
      default: "remote",
    },
    duration: {
      type: String,
      required: [true, "Please specify duration"],
    },
    stipend: {
      amount: {
        type: Number,
        default: 0,
      },
      currency: {
        type: String,
        default: "USD",
      },
      isPaid: {
        type: Boolean,
        default: false,
      },
    },
    applicationDeadline: {
      type: Date,
      required: [true, "Please provide application deadline"],
    },
    applicants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        status: {
          type: String,
          enum: ["pending", "reviewing", "accepted", "rejected"],
          default: "pending",
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    maxApplicants: {
      type: Number,
      default: 50,
    },
    status: {
      type: String,
      enum: ["open", "closed", "filled"],
      default: "open",
    },
    category: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Internship", internshipSchema);
