/**
 * Project Redux Slice
 *
 * Purpose: Manage project-related state with Redux Toolkit
 *
 * Responsibilities:
 * - Store list of all projects
 * - Store current selected project details
 * - Handle fetch projects action
 * - Handle create project action
 * - Handle update project action
 * - Handle delete project action
 * - Handle join/leave project actions
 * - Store user's projects separately
 * - Track loading and error states for project operations
 * - Filter and search functionality state
 */

import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
  name: "project",
  initialState: {
    projects: [],
    currentProject: null,
    userProjects: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Project reducers will be implemented here
  },
});

export default projectSlice.reducer;
