/**
 * Environment Configuration
 *
 * Purpose: Load and validate environment variables
 *
 * Responsibilities:
 * - Load environment variables from .env file
 * - Validate required environment variables
 * - Provide default values for optional variables
 * - Export configuration object for app use
 * - Handle different environments (development, production, test)
 * - Secure sensitive configuration data
 */

require("dotenv").config();

module.exports = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRE: process.env.JWT_EXPIRE || "30d",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
};
