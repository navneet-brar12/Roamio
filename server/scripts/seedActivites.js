
const axios = require('axios');
const mongoose = require('mongoose');
require('dotenv').config();
const Activity = require('../models/activity');

/**
 * Senior Backend Engineer Note:
 * This script demonstrates an ETL (Extract, Transform, Load) pattern.
 * We fetch raw geographic data, hydrate it with marketplace-specific metadata,
 * and persist it to our document store.
 */

const API_KEY = process.env.OPENTRIPMAP_API_KEY;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/roamio';

// Configuration for seeding
const TARGET_CITY = 'London';
const SEARCH_RADIUS = 5000; // 5km
const LIMIT = 15;

const CATEGORIES = ['Adventure', 'Food & Drink', 'Culture', 'Nature', 'Relaxation', 'Workshop'];
const DURATIONS = ['1-2 hours', '3-4 hours', 'Half Day', 'Full Day', 'Evening'];
const GROUP_SIZES = ['Up to 10 people', 'Private Group', 'Large Group (20+)', 'Small Group (2-6)'];
const CANCELLATION_POLICIES = ['Free cancellation up to 24h', 'No refund', 'Moderate: 50% refund', 'Free cancellation up to 48h'];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomPrice = () => Math.floor(Math.random() * 200) + 30;
const getRandomRating = () => parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1));

async function getCityCoordinates(city) {
  const url = `https://api.opentripmap.com/0.1/en/places/geoname?name=${city}&apikey=${API_KEY}`;
  const response = await axios.get(url);
  return { lat: response.data.lat, lon: response.data.lon };
}

async function getAttractions(lat, lon) {
  const url = `https://api.opentripmap.com/0.1/en/places/radius?radius=${SEARCH_RADIUS}&lon=${lon}&lat=${lat}&format=json&limit=${LIMIT}&apikey=${API_KEY}`;
  const response = await axios.get(url);
  return response.data;
}

async function getAttractionDetails(xid) {
  const url = `https://api.opentripmap.com/0.1/en/places/xid/${xid}?apikey=${API_KEY}`;
  const response = await axios.get(url);
  return response.data;
}

async function seed() {
  try {
    console.log('--- Starting Data Seed Process ---');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    // Clear existing activities to avoid duplicates during testing
    await Activity.deleteMany({});
    console.log('Cleared existing activities.');

    const coords = await getCityCoordinates(TARGET_CITY);
    const attractions = await getAttractions(coords.lat, coords.lon);
    
    console.log(`Found ${attractions.length} attractions in ${TARGET_CITY}. Processing...`);

    const activityPromises = attractions.map(async (item) => {
      try {
        const details = await getAttractionDetails(item.xid);
        
        // Transform OTM data to our Schema
        return {
          title: details.name || 'Hidden Gem Tour',
          description: details.wikipedia_extracts?.text || `Discover the secrets of ${details.name || 'this amazing location'} with our local expert guide.`,
          location: `${details.address?.city || TARGET_CITY}, ${details.address?.country || 'UK'}`,
          price: getRandomPrice(),
          rating: getRandomRating(),
          reviewsCount: Math.floor(Math.random() * 500) + 10,
          category: getRandom(CATEGORIES),
          duration: getRandom(DURATIONS),
          groupSize: getRandom(GROUP_SIZES),
          cancellationPolicy: getRandom(CANCELLATION_POLICIES),
          host: {
            name: `Local Guide ${Math.floor(Math.random() * 100)}`,
            avatar: `https://i.pravatar.cc/150?u=${item.xid}`,
            description: 'Passionate traveler and local history enthusiast.'
          },
          images: details.preview?.source ? [details.preview.source] : ['https://picsum.photos/800/600']
        };
      } catch (err) {
        console.error(`Failed to fetch details for ${item.xid}:`, err.message);
        return null;
      }
    });

    const activities = (await Promise.all(activityPromises)).filter(a => a !== null);
    
    await Activity.insertMany(activities);
    console.log(`Successfully seeded ${activities.length} activities.`);

  } catch (error) {
    console.error('Seeding Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit();
  }
}

seed();
