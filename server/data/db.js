
/**
 * Senior Engineer Note:
 * For production, use MongoDB with Mongoose. 
 * This in-memory store mimics DB behavior for high-speed prototyping.
 */

const ACTIVITIES = [
  { id: '1', title: 'Sushi Masterclass', location: 'Tokyo', price: 120, rating: 4.9, hostName: 'Chef Kenzo' },
  { id: '2', title: 'Eiffel Photography', location: 'Paris', price: 85, rating: 4.7, hostName: 'Claire' },
  { id: '3', title: 'Colosseum Underworld', location: 'Rome', price: 150, rating: 4.8, hostName: 'Vincenzo' }
];

let bookings = [];
let reviews = [];

module.exports = {
  activities: {
    getAll: () => ACTIVITIES,
    getById: (id) => ACTIVITIES.find(a => a.id === id)
  },
  bookings: {
    create: (data) => {
      const newBooking = { 
        id: `BK-${Date.now()}`, 
        status: 'Booked', 
        createdAt: new Date(),
        ...data 
      };
      bookings.push(newBooking);
      return newBooking;
    },
    getById: (id) => bookings.find(b => b.id === id),
    updateStatus: (id, status) => {
      const booking = bookings.find(b => b.id === id);
      if (booking) booking.status = status;
      return booking;
    }
  },
  reviews: {
    create: (data) => {
      const newReview = { id: `RV-${Date.now()}`, createdAt: new Date(), ...data };
      reviews.push(newReview);
      return newReview;
    },
    getByActivity: (activityId) => reviews.filter(r => r.activityId === activityId)
  }
};
