// Server-side URL. In development the API runs on port 8181; in production
// the same Express server serves the build, so the API is on the same origin.
export const API_URL = window.location.hostname === "localhost" && window.location.port !== "8181"
    ? "http://localhost:8181"
    : window.location.origin;
console.log(
    "API_URL :",
    API_URL
);
