const express = require("express");
const router = express.Router();
const {
  getAuthConfig,
  register,
  login,
  googleLogin,
} = require("../controllers/userController");
const { loginLimiter, authLimiter } = require("../middleware/rateLimitMiddleware");

router.get("/auth-config", getAuthConfig);
router.post("/register", authLimiter, register);
router.post("/login", loginLimiter, login);
router.post("/google-login", authLimiter, googleLogin);

module.exports = router;
