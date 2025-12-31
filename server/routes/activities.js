const express = require('express');
const router = express.Router();
const Activity = require('../models/activity');

/**
 * @route   GET /api/activities
 * @desc    Get all activities from the marketplace
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    // Fetch activities (lean for performance)
    const activities = await Activity.find()
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();

    // 🔑 Normalize MongoDB _id → id (CRITICAL FIX)
    const normalizedActivities = activities.map((activity) => ({
      id: activity._id.toString(),
      title: activity.title,
      description: activity.description,
      location: activity.location,
      price: activity.price,
      rating: activity.rating,
      reviewsCount: activity.reviewsCount,
      category: activity.category,
      duration: activity.duration,
      groupSize: activity.groupSize,
      cancellationPolicy: activity.cancellationPolicy,
      images: activity.images || [],
      createdAt: activity.createdAt,
    }));

    res.json({
      success: true,
      count: normalizedActivities.length,
      data: normalizedActivities,
    });
  } catch (error) {
    console.error(`[GET ACTIVITIES ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching activities',
    });
  }
});

/**
 * @route   GET /api/activities/:id
 * @desc    Get a single activity by ID
 * @access  Public
 */
router.get('/:id', async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .select('-__v')
      .lean();

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found',
      });
    }

    // 🔑 Normalize MongoDB _id → id
    const normalizedActivity = {
      id: activity._id.toString(),
      title: activity.title,
      description: activity.description,
      location: activity.location,
      price: activity.price,
      rating: activity.rating,
      reviewsCount: activity.reviewsCount,
      category: activity.category,
      duration: activity.duration,
      groupSize: activity.groupSize,
      cancellationPolicy: activity.cancellationPolicy,
      images: activity.images || [],
      createdAt: activity.createdAt,
    };

    res.json({
      success: true,
      data: normalizedActivity,
    });
  } catch (error) {
    // Invalid ObjectId format
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid activity ID format',
      });
    }

    console.error(`[GET ACTIVITY BY ID ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching activity details',
    });
  }
});

module.exports = router;
