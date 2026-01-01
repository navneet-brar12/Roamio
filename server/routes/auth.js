console.log("🔥 auth.js (signup/login routes) LOADED");

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

const JWT_SECRET = "roamio_secret_key"; // move to .env later

/* =========================================================
   SIGN UP
   ========================================================= */
router.post("/signup", async (req, res) => {
  console.log("🔥 SIGNUP HIT:", req.body);

  try {
    const email = req.body.email?.toLowerCase().trim();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Check if user already exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user in MongoDB
    const user = await User.create({
      email,
      password: hashedPassword,
      role: "USER", // default role
    });

    // Sign JWT with MongoDB ObjectId
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    return res.status(201).json({
      token,
      user: {
        id: user._id.toString(),   // ✅ IMPORTANT
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("❌ SIGNUP ERROR:", error);
    return res.status(500).json({ message: "Signup failed" });
  }
});

/* =========================================================
   LOGIN
   ========================================================= */
router.post("/login", async (req, res) => {
  console.log("🔐 LOGIN HIT:", req.body);

  try {
    const email = req.body.email?.toLowerCase().trim();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    return res.json({
      token,
      user: {
        id: user._id.toString(),   // ✅ IMPORTANT
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("❌ LOGIN ERROR:", error);
    return res.status(500).json({ message: "Login failed" });
  }
});

module.exports = router;
