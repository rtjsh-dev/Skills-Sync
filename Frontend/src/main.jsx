/**
 * Main Entry Point
 *
 * Purpose: Application initialization and rendering
 *
 * Responsibilities:
 * - Import and render root App component
 * - Set up Redux store provider
 * - Import global CSS styles
 * - Initialize React with StrictMode
 * - Mount app to DOM root element
 * - Configure development tools
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App";
import "./index.css";
// import store from './store'; // Uncomment when store is created

ReactDOM.createRoot(document.getElementById("root")).createRoot(
  <React.StrictMode>
    {/* <Provider store={store}> */}
    <App />
    {/* </Provider> */}
  </React.StrictMode>
);
