const express = require("express");
const router = express.Router();

// AI itinerary mock endpoint
router.post("/itinerary", (req, res) => {
  const { destination, days, preferences } = req.body;

  const itinerary = {
    destination,
    days,
    preferences,
    plan: [
      "Day 1: Arrival & local sightseeing",
      "Day 2: Adventure activities & exploration",
      "Day 3: Leisure, shopping & departure"
    ]
  };

  res.json(itinerary);
});

module.exports = router;
