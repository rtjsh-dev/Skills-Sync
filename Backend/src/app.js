/**
 * Express Application Configuration
 *
 * Purpose: Configure Express app with middleware and routes
 *
 * Responsibilities:
 * - Initialize Express application
 * - Configure middleware:
 *   - Body parser (JSON and URL-encoded)
 *   - CORS (Cross-Origin Resource Sharing)
 *   - Morgan (HTTP request logger)
 *   - Helmet (Security headers)
 *   - Rate limiting
 * - Mount API routes
 * - Error handling middleware
 * - 404 handler for undefined routes
 * - Export configured app for server
 */

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const { CLIENT_URL } = require("./config/env");

// Import routes
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const internshipRoutes = require("./routes/internshipRoutes");

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors({ origin: CLIENT_URL })); // CORS
app.use(express.json()); // Body parser for JSON
app.use(express.urlencoded({ extended: true })); // Body parser for URL-encoded
app.use(morgan("dev")); // HTTP request logger

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/internships", internshipRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  });
});

module.exports = app;
