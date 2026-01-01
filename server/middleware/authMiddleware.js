const jwt = require("jsonwebtoken");

/**
 * NOTE:
 * In production, this should come from process.env.JWT_SECRET
 * Keeping it inline for hackathon simplicity & stability
 */
const JWT_SECRET = "roamio_secret_key";

/**
 * 🔐 Require Authentication
 * Verifies JWT and attaches decoded payload to req.user
 */
const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, role, ... }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

/**
 * 🧑‍💼 Require Host Role
 * Can be stacked AFTER requireAuth
 */
const requireHost = (req, res, next) => {
  if (!req.user || req.user.role !== "HOST") {
    return res.status(403).json({ message: "Host access only" });
  }
  next();
};

/**
 * ✅ Export pattern:
 * - default export → requireAuth (for most routes)
 * - named export → requireHost (for role-protected routes)
 */
module.exports = requireAuth;
module.exports.requireHost = requireHost;
