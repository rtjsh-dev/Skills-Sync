/**
 * Auth Middleware
 *
 * Purpose: Protect routes and verify JWT tokens
 *
 * Responsibilities:
 * - Verify JWT token from request headers
 * - Decode token and extract user ID
 * - Attach user object to request
 * - Handle invalid or expired tokens
 * - Return appropriate error responses
 * - Check user permissions and roles
 * - Handle missing authorization header
 */

const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../config/env");

exports.protect = async (req, res, next) => {
  let token;

  // Check if authorization header exists and starts with 'Bearer'
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Get user from token
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};
