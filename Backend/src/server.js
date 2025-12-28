/**
 * Server Entry Point
 *
 * Purpose: Start the Express server and connect to database
 *
 * Responsibilities:
 * - Import and configure app from app.js
 * - Connect to MongoDB database
 * - Start HTTP server on specified port
 * - Handle server startup errors
 * - Graceful shutdown on process termination
 * - Log server status and information
 * - Handle uncaught exceptions
 * - Handle unhandled promise rejections
 */

const app = require("./app");
const connectDB = require("./config/db");
const { PORT, NODE_ENV } = require("./config/env");

// Connect to database
connectDB();

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.log("UNHANDLED REJECTION! Shutting down...");
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.log("UNCAUGHT EXCEPTION! Shutting down...");
  console.log(err.name, err.message);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    console.log("Process terminated");
  });
});
