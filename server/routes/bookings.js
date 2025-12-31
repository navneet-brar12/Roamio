const express = require("express");
const router = express.Router();

// In-memory mock DB
let bookings = [];

/* ---------------- USER BOOKINGS ---------------- */

// CREATE booking (user)
router.post("/", (req, res) => {
  const booking = {
    id: Date.now().toString(),
    ...req.body,
    status: "BOOKED",
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// GET bookings (user tracking)
router.get("/", (req, res) => {
  res.json(bookings);
});

/* ---------------- HOST DASHBOARD ---------------- */

// GET all bookings (host view)
router.get("/host/all", (req, res) => {
  res.json(bookings);
});

// UPDATE booking status (host action)
router.patch("/host/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const booking = bookings.find((b) => b.id === id);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  booking.status = status;
  res.json(booking);
});

module.exports = router;
