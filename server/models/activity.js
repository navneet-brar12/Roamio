const mongoose = require('mongoose');

/**
 * Activity Schema
 * Defines the structure for travel activities in the Roamio marketplace.
 */
const ActivitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Activity title is required'],
      trim: true
    },

    description: {
      type: String,
      required: [true, 'Activity description is required']
    },

    location: {
      type: String,
      required: [true, 'Location is required'],
      index: true
    },

    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    reviewsCount: {
      type: Number,
      default: 0
    },

    /* ✅ CATEGORY NORMALIZATION */
    category: {
      type: String,
      required: true,
      enum: [
        'Adventure',
        'Culture',
        'Food',
        'Nature',
        'Workshops',
        'Nightlife'
      ],
      index: true
    },

    duration: {
      type: String
    },

    groupSize: {
      type: String
    },

    cancellationPolicy: {
      type: String
    },

    /**
     * 🔹 Display-only host info (used on UI cards & detail pages)
     * This remains EMBEDDED for fast reads
     */
    host: {
      name: {
        type: String,
        required: true
      },
      avatar: {
        type: String
      },
      description: {
        type: String
      }
    },

    /**
     * 🔐 Ownership reference (used for auth & HostDashboard)
     * This is what enforces edit/delete permissions
     */
    hostUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    images: [
      {
        type: String
      }
    ]
  },
  {
    timestamps: true
  }
);

/**
 * Virtual for formatted price (safe, non-persistent)
 */
ActivitySchema.virtual('formattedPrice').get(function () {
  return `$${this.price.toFixed(2)}`;
});

module.exports = mongoose.model('Activity', ActivitySchema);
