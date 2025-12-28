/**
 * Auth Redux Slice
 *
 * Purpose: Manage authentication state with Redux Toolkit
 *
 * Responsibilities:
 * - Store user authentication state (logged in/out)
 * - Store user data (name, email, id, token)
 * - Handle login action and state updates
 * - Handle logout action and clear state
 * - Handle registration action
 * - Store JWT token
 * - Track loading and error states for auth operations
 * - Persist auth state to localStorage
 */

import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    // Auth reducers will be implemented here
  },
});

export default authSlice.reducer;
