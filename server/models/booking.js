const mongoose = require("mongoose");

/**
 * Booking Schema
 * Represents a booking made by a user for an activity
 */
const BookingSchema = new mongoose.Schema(
  {
    /**
     * 👤 User who made the booking
     */
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    /**
     * 🎯 Activity being booked
     */
    activity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Activity",
      required: true,
      index: true,
    },

    /**
     * 🧑‍💼 Host who owns the activity
     * (duplicated for fast host queries)
     */
    hostUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    /**
     * 📅 Booking date (experience date)
     */
    date: {
      type: String,
      required: true,
    },

    /**
     * 👥 Number of guests
     */
    guests: {
      type: Number,
      required: true,
      min: 1,
    },

    /**
     * 💰 Total price at booking time
     * (important: do NOT recompute later)
     */
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    /**
     * 🔄 Booking lifecycle status
     */
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CANCELLED"],
      default: "PENDING",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", BookingSchema);
