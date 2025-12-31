
# Roamio Backend API

Simple, robust Node.js + Express backend for the travel marketplace.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

## Endpoints

### Activities
- `GET /api/activities` - List all
- `GET /api/activities/:id` - Get detail

### Bookings
- `POST /api/bookings` - Create new
- `GET /api/bookings/:id` - Status check
- `PUT /api/bookings/:id/status` - Lifecycle update

### Reviews
- `POST /api/reviews` - Add review (Only for Completed bookings)

### AI
- `POST /api/ai/itinerary` - AI-generated trip plan
