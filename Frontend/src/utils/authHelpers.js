/**
 * Auth Helper Utilities
 *
 * Purpose: Helper functions for authentication operations
 *
 * Responsibilities:
 * - Validate email format
 * - Validate password strength
 * - Check token expiration
 * - Decode JWT token
 * - Format authentication errors
 * - Store/retrieve token from localStorage
 * - Clear authentication data on logout
 * - Check if user is authenticated
 * - Extract user info from token
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} - True if password meets requirements
 */
export const validatePassword = (password) => {
  // Minimum 8 characters, at least one letter and one number
  return (
    password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password)
  );
};

/**
 * Check if user is authenticated
 * @returns {boolean} - True if user has valid token
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return !!token; // Returns true if token exists
};
