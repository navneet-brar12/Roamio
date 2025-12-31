const mongoose = require('mongoose');
require('dotenv').config();
const Activity = require('../models/activity');

/**
 * Roamio Marketplace Seeder
 * Curated global activities for demo, testing, and judging
 */

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/roamio';

const SEED_DATA = [
  // ---------- FOOD ----------
  {
    title: 'Sunrise Sushi Masterclass',
    description: 'Hands-on sushi experience with a Michelin-trained chef.',
    location: 'Tokyo, Japan',
    price: 125,
    rating: 4.9,
    reviewsCount: 128,
    category: 'Food',
    duration: '3 hours',
    groupSize: 'Max 8',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Chef Kenzo',
      avatar: 'https://i.pravatar.cc/150?u=kenzo',
      description: 'Former Michelin-star chef.'
    },
    images: ['https://picsum.photos/seed/sushi/800/600']
  },
  {
    title: 'Swiss Alps Cheese & Wine Chalet',
    description: 'Luxury alpine tasting experience with Matterhorn views.',
    location: 'Zermatt, Switzerland',
    price: 195,
    rating: 5.0,
    reviewsCount: 22,
    category: 'Food',
    duration: '5 hours',
    groupSize: 'Max 6',
    cancellationPolicy: 'Full refund 7 days prior',
    host: {
      name: 'Hans-Peter',
      avatar: 'https://i.pravatar.cc/150?u=hans',
      description: 'Sommelier and alpine guide.'
    },
    images: ['https://picsum.photos/seed/alps/800/600']
  },
  {
    title: 'Barcelona Tapas & Wine Walk',
    description: 'Evening tapas crawl with local wines.',
    location: 'Barcelona, Spain',
    price: 70,
    rating: 4.8,
    reviewsCount: 98,
    category: 'Food',
    duration: '3 hours',
    groupSize: 'Max 10',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Lucia',
      avatar: 'https://i.pravatar.cc/150?u=lucia',
      description: 'Local food expert.'
    },
    images: ['https://picsum.photos/seed/tapas/800/600']
  },

  // ---------- CULTURE ----------
  {
    title: 'Secret Colosseum & Gladiator Tunnels',
    description: 'Explore underground chambers and walk the arena floor.',
    location: 'Rome, Italy',
    price: 145,
    rating: 4.8,
    reviewsCount: 342,
    category: 'Culture',
    duration: '4 hours',
    groupSize: 'Up to 12',
    cancellationPolicy: '50% refund up to 48h',
    host: {
      name: 'Vincenzo',
      avatar: 'https://i.pravatar.cc/150?u=vincenzo',
      description: 'Certified Roman historian.'
    },
    images: ['https://picsum.photos/seed/rome/800/600']
  },
  {
    title: 'Jaipur Heritage Walking Tour',
    description: 'Explore bazaars, palaces, and hidden temples.',
    location: 'Jaipur, India',
    price: 30,
    rating: 4.7,
    reviewsCount: 134,
    category: 'Culture',
    duration: '3 hours',
    groupSize: 'Max 15',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Raj',
      avatar: 'https://i.pravatar.cc/150?u=raj',
      description: 'Certified heritage guide.'
    },
    images: ['https://picsum.photos/seed/jaipur/800/600']
  },

  // ---------- ADVENTURE ----------
  {
    title: 'Bali Jungle ATV Adventure',
    description: 'ATV ride through villages, rice paddies, and jungle trails.',
    location: 'Ubud, Bali',
    price: 65,
    rating: 4.7,
    reviewsCount: 89,
    category: 'Adventure',
    duration: '2.5 hours',
    groupSize: 'Individual or Tandem',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Wayan',
      avatar: 'https://i.pravatar.cc/150?u=wayan',
      description: 'Local adventure guide.'
    },
    images: ['https://picsum.photos/seed/atv/800/600']
  },
  {
    title: 'Dubai Desert Safari & BBQ',
    description: 'Dune bashing, camel ride, live shows, and dinner.',
    location: 'Dubai, UAE',
    price: 75,
    rating: 4.6,
    reviewsCount: 410,
    category: 'Adventure',
    duration: '6 hours',
    groupSize: 'Shared Group',
    cancellationPolicy: 'Free cancellation up to 12h',
    host: {
      name: 'Omar',
      avatar: 'https://i.pravatar.cc/150?u=omar',
      description: 'Licensed desert safari operator.'
    },
    images: ['https://picsum.photos/seed/desert/800/600']
  },

  // ---------- WORKSHOPS ----------
  {
    title: 'Eiffel Tower Night Photography',
    description: 'Capture Paris at night with a professional photographer.',
    location: 'Paris, France',
    price: 85,
    rating: 4.9,
    reviewsCount: 56,
    category: 'Workshops',
    duration: '2 hours',
    groupSize: 'Max 4',
    cancellationPolicy: 'Non-refundable',
    host: {
      name: 'Claire',
      avatar: 'https://i.pravatar.cc/150?u=claire',
      description: 'Editorial photographer.'
    },
    images: ['https://picsum.photos/seed/paris/800/600']
  },

  // ---------- NATURE ----------
  {
    title: 'Central Park Bike Tour',
    description: 'Guided bike tour through Central Park landmarks.',
    location: 'New York, USA',
    price: 45,
    rating: 4.5,
    reviewsCount: 210,
    category: 'Nature',
    duration: '2 hours',
    groupSize: 'Up to 15',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Mike',
      avatar: 'https://i.pravatar.cc/150?u=mike',
      description: 'NYC licensed guide.'
    },
    images: ['https://picsum.photos/seed/nyc/800/600']
  },

  // ---------- NIGHTLIFE ----------
  {
    title: 'Bangkok Rooftop Bar & Night Market Crawl',
    description: 'Skyline bars, street food, and night markets.',
    location: 'Bangkok, Thailand',
    price: 55,
    rating: 4.8,
    reviewsCount: 190,
    category: 'Nightlife',
    duration: '4 hours',
    groupSize: 'Max 10',
    cancellationPolicy: 'Free cancellation up to 12h',
    host: {
      name: 'Somchai',
      avatar: 'https://i.pravatar.cc/150?u=somchai',
      description: 'Local nightlife curator.'
    },
    images: ['https://picsum.photos/seed/bangkok-night/800/600']
  },
  {
    title: 'Ibiza Sunset Boat Party',
    description: 'DJ sunset cruise with drinks and Mediterranean views.',
    location: 'Ibiza, Spain',
    price: 95,
    rating: 4.9,
    reviewsCount: 260,
    category: 'Nightlife',
    duration: '3 hours',
    groupSize: 'Up to 40',
    cancellationPolicy: 'Non-refundable',
    host: {
      name: 'Carlos',
      avatar: 'https://i.pravatar.cc/150?u=carlos',
      description: 'Ibiza party promoter.'
    },
    images: ['https://picsum.photos/seed/ibiza/800/600']
  },
  {
    title: 'Berlin Underground Techno Club Tour',
    description: 'Guided entry to legendary underground clubs.',
    location: 'Berlin, Germany',
    price: 60,
    rating: 4.7,
    reviewsCount: 310,
    category: 'Nightlife',
    duration: '5 hours',
    groupSize: 'Max 8',
    cancellationPolicy: '50% refund up to 24h',
    host: {
      name: 'Lukas',
      avatar: 'https://i.pravatar.cc/150?u=lukas',
      description: 'Berlin nightlife insider.'
    },
    images: ['https://picsum.photos/seed/berlin-night/800/600']
  },

  // ---------- NATURE ----------
  {
    title: 'Amazon Rainforest Guided Walk',
    description: 'Explore rainforest biodiversity with an indigenous guide.',
    location: 'Manaus, Brazil',
    price: 120,
    rating: 4.9,
    reviewsCount: 68,
    category: 'Nature',
    duration: '5 hours',
    groupSize: 'Max 6',
    cancellationPolicy: 'Free cancellation up to 48h',
    host: {
      name: 'Tiago',
      avatar: 'https://i.pravatar.cc/150?u=tiago',
      description: 'Rainforest naturalist.'
    },
    images: ['https://picsum.photos/seed/amazon/800/600']
  },
  {
    title: 'Banff National Park Wildlife Safari',
    description: 'Spot elk, bears, and mountain goats.',
    location: 'Banff, Canada',
    price: 110,
    rating: 4.8,
    reviewsCount: 142,
    category: 'Nature',
    duration: '4 hours',
    groupSize: 'Max 12',
    cancellationPolicy: 'Free cancellation up to 24h',
    host: {
      name: 'Emily',
      avatar: 'https://i.pravatar.cc/150?u=emily',
      description: 'Certified wildlife guide.'
    },
    images: ['https://picsum.photos/seed/banff/800/600']
  },
  {
    title: 'Iceland Glacier & Ice Cave Expedition',
    description: 'Explore glaciers and crystal ice caves.',
    location: 'Vatnajökull, Iceland',
    price: 180,
    rating: 5.0,
    reviewsCount: 91,
    category: 'Nature',
    duration: '6 hours',
    groupSize: 'Max 8',
    cancellationPolicy: '50% refund up to 72h',
    host: {
      name: 'Arnar',
      avatar: 'https://i.pravatar.cc/150?u=arnar',
      description: 'Certified glacier guide.'
    },
    images: ['https://picsum.photos/seed/iceland/800/600']
  }
];

async function seed() {
  try {
    console.log('--- Roamio Database Seeder ---');
    console.log(`Connecting to ${MONGO_URI}`);

    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const deleted = await Activity.deleteMany({});
    console.log(`Cleared ${deleted.deletedCount} activities`);

    const inserted = await Activity.insertMany(SEED_DATA);
    console.log(`Seeded ${inserted.length} activities successfully`);

    console.log('--- Seeding Complete ---');
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
}

seed();
