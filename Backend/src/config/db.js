/**
 * Database Configuration
 *
 * Purpose: MongoDB connection setup and management
 *
 * Responsibilities:
 * - Connect to MongoDB using Mongoose
 * - Handle connection errors
 * - Configure connection options (pooling, timeouts)
 * - Retry connection logic
 * - Log connection status
 * - Handle graceful shutdown
 * - Support for multiple database environments (dev, test, prod)
 */

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
