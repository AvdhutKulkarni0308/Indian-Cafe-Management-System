const rateLimit = require("express-rate-limit");

// Limits failed login attempts per IP to mitigate brute-force attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many failed login attempts. Please try again after 15 minutes.",
  },
});

// Protects signup and Google Sign-In endpoints from spam/abuse
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many authentication requests. Please try again shortly.",
  },
});

module.exports = { loginLimiter, authLimiter };
