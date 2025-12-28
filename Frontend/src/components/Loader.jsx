/**
 * Loader Component
 *
 * Purpose: Reusable loading spinner/indicator
 *
 * Responsibilities:
 * - Display during API calls and data fetching
 * - Show while page content is loading
 * - Provide visual feedback for async operations
 * - Customizable size and styling
 * - Accessible loading state for screen readers
 */

import React from "react";

const Loader = () => {
  return (
    <div className="loader">
      <div className="spinner"></div>
    </div>
  );
};

export default Loader;
