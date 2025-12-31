const express = require("express");
const router = express.Router();

// Mock reviews data
let reviews = [
  {
    id: "1",
    activityId: "1",
    user: "Aman",
    rating: 5,
    comment: "Amazing experience!",
    date: "2024-12-01"
  },
  {
    id: "2",
    activityId: "2",
    user: "Riya",
    rating: 4,
    comment: "Loved the beaches and vibe",
    date: "2024-12-05"
  }
];

// GET reviews for an activity
router.get("/:activityId", (req, res) => {
  const activityReviews = reviews.filter(
    (r) => r.activityId === req.params.activityId
  );
  res.json(activityReviews);
});

// ADD a review
router.post("/", (req, res) => {
  const review = {
    id: Date.now().toString(),
    ...req.body,
    date: new Date().toISOString().split("T")[0]
  };

  reviews.push(review);
  res.status(201).json(review);
});

module.exports = router;
