/**
 * ProtectedRoute Component
 *
 * Purpose: Route guard to protect authenticated pages
 *
 * Responsibilities:
 * - Check if user is authenticated before rendering protected pages
 * - Redirect unauthenticated users to login page
 * - Verify JWT token validity
 * - Handle token expiration
 * - Preserve intended destination for post-login redirect
 */

import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = false; // Check auth status from Redux or context

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
