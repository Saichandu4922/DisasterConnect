// Global constants for the frontend application

const use = "lc";
export const BACKEND_API_URL =
  use === "nw" ? "http://192.168.5.189:8000/api" : "http://localhost:8000/api";

export const BACKEND_URL =
  use === "nw" ? "http://192.168.5.189:8000" : "http://localhost:8000";
// Add other global constants here as needed
