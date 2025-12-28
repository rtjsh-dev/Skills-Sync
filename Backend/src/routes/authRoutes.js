/**
 * Auth Routes
 *
 * Purpose: Define authentication-related API endpoints
 *
 * Responsibilities:
 * - POST /api/auth/register - Register new user
 * - POST /api/auth/login - Login user
 * - GET /api/auth/me - Get current user (protected)
 * - PUT /api/auth/updateprofile - Update user profile (protected)
 * - PUT /api/auth/updatepassword - Update password (protected)
 * - POST /api/auth/forgotpassword - Request password reset
 * - PUT /api/auth/resetpassword/:token - Reset password with token
 * - POST /api/auth/logout - Logout user (protected)
 */

const express = require("express");
const { register, login, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);

module.exports = router;
