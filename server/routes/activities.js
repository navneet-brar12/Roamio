const express = require('express');
const router = express.Router();
const Activity = require('../models/activity');
const auth = require("../middleware/authMiddleware"); 


/**
 * @route   GET /api/activities
 * @desc    Get all activities from the marketplace
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const activities = await Activity.find()
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();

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
      host: activity.host,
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
 * @route   GET /api/activities/my
 * @desc    Get activities created by logged-in host
 * @access  Private (Host)
 */
router.get('/my', auth, async (req, res) => {
  try {
    const activities = await Activity.find({ hostUser: req.user.id })
      .select('-__v')
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      count: activities.length,
      data: activities.map((a) => ({
        id: a._id.toString(),
        ...a,
      })),
    });
  } catch (error) {
    console.error(`[GET HOST ACTIVITIES ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch host activities',
    });
  }
});

/**
 * @route   POST /api/activities
 * @desc    Create a new activity
 * @access  Private (Host)
 */
router.post('/', auth, async (req, res) => {
  try {
    const activity = await Activity.create({
      ...req.body,
      hostUser: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: activity,
    });
  } catch (error) {
    console.error(`[CREATE ACTIVITY ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to create activity',
    });
  }
});

/**
 * @route   PUT /api/activities/:id
 * @desc    Update an activity (host only)
 * @access  Private
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found',
      });
    }

    if (activity.hostUser.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to update this activity',
      });
    }

    const updatedActivity = await Activity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      data: updatedActivity,
    });
  } catch (error) {
    console.error(`[UPDATE ACTIVITY ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to update activity',
    });
  }
});

/**
 * @route   DELETE /api/activities/:id
 * @desc    Delete an activity (host only)
 * @access  Private
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found',
      });
    }

    if (activity.hostUser.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized to delete this activity',
      });
    }

    await activity.deleteOne();

    res.json({
      success: true,
      message: 'Activity deleted successfully',
    });
  } catch (error) {
    console.error(`[DELETE ACTIVITY ERROR]: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Failed to delete activity',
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
      host: activity.host,
      createdAt: activity.createdAt,
    };

    res.json({
      success: true,
      data: normalizedActivity,
    });
  } catch (error) {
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
