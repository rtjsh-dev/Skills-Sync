/**
 * Tailwind CSS Configuration
 *
 * Purpose: Configure Tailwind CSS utility classes and theming
 *
 * Responsibilities:
 * - Define content paths for Tailwind to scan
 * - Extend default theme with custom colors
 * - Configure custom spacing, fonts, and breakpoints
 * - Set up custom plugins
 * - Define color palette for the application
 * - Configure responsive design breakpoints
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#8b5cf6",
        accent: "#10b981",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
