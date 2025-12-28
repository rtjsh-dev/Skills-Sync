/**
 * API Service
 *
 * Purpose: Centralized API communication layer
 *
 * Responsibilities:
 * - Configure axios instance with base URL
 * - Set up request/response interceptors
 * - Attach JWT token to authenticated requests
 * - Handle API errors globally
 * - Provide reusable API methods:
 *   - Auth: login(), register(), logout()
 *   - Projects: getProjects(), createProject(), updateProject(), deleteProject()
 *   - Internships: getInternships(), createInternship(), applyInternship()
 *   - User: getProfile(), updateProfile()
 * - Handle token refresh logic
 * - Manage API request/response transformations
 */

import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for adding token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors globally
    return Promise.reject(error);
  }
);

export default api;
