const jwt = require("jsonwebtoken");

const JWT_SECRET = "roamio_secret_key";

exports.requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

exports.requireHost = (req, res, next) => {
  if (req.user.role !== "HOST") {
    return res.status(403).json({ message: "Host access only" });
  }
  next();
};
