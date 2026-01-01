require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

/* ---------- ROUTE IMPORTS ---------- */
const activityRoutes = require('./routes/activities');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');
const aiRoutes = require('./routes/ai');
const authRoutes = require('./routes/auth');

const app = express();

/* ---------- DATABASE CONNECTION ---------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

/* ---------- GLOBAL MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());

/* ---------- API ROUTES ---------- */
app.use('/api/auth', authRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/ai', aiRoutes);

/* ---------- HEALTH CHECK ---------- */
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
  });
});

/* ---------- SERVER START ---------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Roamio Backend Server running on port ${PORT}`);
});
