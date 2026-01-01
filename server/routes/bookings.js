const express = require("express");
const router = express.Router();

const Booking = require("../models/booking");
const Activity = require("../models/activity");
const requireAuth = require("../middleware/authMiddleware");
const { requireHost } = require("../middleware/authMiddleware");

/* =========================================================
   USER BOOKINGS
   ========================================================= */

/**
 * @route   POST /api/bookings
 * @desc    Create a booking (user)
 * @access  Private
 */
router.post("/", requireAuth, async (req, res) => {
  try {
    const { activityId, date, guests } = req.body;

    if (!activityId || !date || !guests) {
      return res.status(400).json({
        success: false,
        message: "Missing required booking fields",
      });
    }

    // 🔹 Fetch activity to determine host
    const activity = await Activity.findById(activityId);
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      });
    }

    const totalPrice = activity.price * guests;

    const booking = await Booking.create({
      user: req.user.id,              // traveler
      hostUser: activity.hostUser,    // host (CRITICAL FIX)
      activity: activity._id,
      date,
      guests,
      totalPrice,
      status: "PENDING",
    });

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error("[CREATE BOOKING ERROR]", error);
    res.status(500).json({
      success: false,
      message: "Failed to create booking",
    });
  }
});

/**
 * @route   GET /api/bookings
 * @desc    Get bookings for logged-in user
 * @access  Private
 */
router.get("/", requireAuth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("activity", "title location price images")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("[GET USER BOOKINGS ERROR]", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
});

/* =========================================================
   HOST BOOKINGS
   ========================================================= */

/**
 * @route   GET /api/bookings/host
 * @desc    Get bookings for host's activities
 * @access  Private (Host)
 */
router.get("/host", requireAuth, requireHost, async (req, res) => {
  try {
    const bookings = await Booking.find({ hostUser: req.user.id })
      .populate("activity", "title location")
      .populate("user", "email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings,
    });
  } catch (error) {
    console.error("[GET HOST BOOKINGS ERROR]", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch host bookings",
    });
  }
});

/**
 * @route   PATCH /api/bookings/:id
 * @desc    Update booking status (host only)
 * @access  Private (Host)
 */
router.patch("/:id", requireAuth, requireHost, async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["CONFIRMED", "CANCELLED"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // 🔐 Ownership check
    if (booking.hostUser.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized to update this booking",
      });
    }

    booking.status = status;
    await booking.save();

    res.json({
      success: true,
      data: booking,
    });
  } catch (error) {
    console.error("[UPDATE BOOKING STATUS ERROR]", error);
    res.status(500).json({
      success: false,
      message: "Failed to update booking status",
    });
  }
});

module.exports = router;
