const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");

function issueJwt(user) {
  return jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );
}

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Public auth configuration (exposes Google Client ID without hardcoding in frontend)
exports.getAuthConfig = (req, res) => {
  res.json({
    googleClientId: process.env.GOOGLE_CLIENT_ID
      ? process.env.GOOGLE_CLIENT_ID.trim()
      : null,
  });
};

// Register new customer (Email + Password, no OTP)
exports.register = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Please enter a valid email." });
    }
    if (password.length < 6) {
      return res.status(400).json({
        error: "Password must be at least 6 characters.",
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      password: hashedPassword,
      role: "user",
      authProvider: "local",
    });
    await user.save();

    const token = issueJwt(user);
    res.status(201).json({
      token,
      role: user.role,
      email: user.email,
      message: "Account created successfully!",
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ error: "Registration failed." });
  }
};

// Login user (email + password)
exports.login = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email || req.body.identifier);
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    if (!user.password) {
      return res.status(400).json({
        error: "This account uses Google Sign-In. Please click Google below.",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = issueJwt(user);
    res.status(200).json({ token, role: user.role, email: user.email });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed." });
  }
};

// Google Sign-In for customers (no password, no OTP)
exports.googleLogin = async (req, res) => {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID
      ? process.env.GOOGLE_CLIENT_ID.trim()
      : "";
    if (!clientId) {
      return res.status(503).json({
        error: "Google Sign-In is not configured on the server yet.",
      });
    }

    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: "Google credential is required." });
    }

    const client = new OAuth2Client(clientId);
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
      return res.status(401).json({
        error: "Google account email could not be verified.",
      });
    }

    const email = normalizeEmail(payload.email);
    let user = await User.findOne({ email });

    if (user) {
      if (user.role === "admin") {
        return res.status(403).json({
          error: "Admin accounts must sign in with email and password.",
        });
      }
      let dirty = false;
      if (!user.googleId) {
        user.googleId = payload.sub;
        dirty = true;
      }
      if (!user.name && payload.name) {
        user.name = payload.name;
        dirty = true;
      }
      if (dirty) await user.save();
    } else {
      user = new User({
        name: payload.name,
        email,
        googleId: payload.sub,
        authProvider: "google",
        role: "user",
      });
      await user.save();
    }

    const token = issueJwt(user);
    res.status(200).json({ token, role: user.role, email: user.email });
  } catch (err) {
    console.error("Google login error:", err);
    res.status(401).json({ error: "Google authentication failed." });
  }
};
