import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  CreditCard,
  ChevronLeft,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';
import { getActivityById, createBooking } from '../services/apiService';
import { Activity } from '../types';

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  /* ---------------- AUTH GUARD ---------------- */

  const userStr = localStorage.getItem('roamio_user');
  if (!userStr) {
    return (
      <div className="p-24 text-center">
        <h1 className="text-3xl font-black mb-4">Sign in required</h1>
        <p className="text-slate-500 mb-6">
          Please sign in to book an experience.
        </p>
        <Link
          to="/login"
          className="px-6 py-3 bg-teal-600 text-white font-black rounded-2xl"
        >
          Sign In
        </Link>
      </div>
    );
  }

  /* ---------------- LOAD ACTIVITY ---------------- */

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const data = await getActivityById(id);
          setActivity(data ?? null);
        }
      } catch (error) {
        console.error('Failed to load activity:', error);
        setActivity(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  /* ---------------- CREATE BOOKING ---------------- */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activity || !date) return;

    try {
      setSubmitting(true);

      await createBooking({
        activityId: activity._id || activity.id,
        date,
        guests
      });

      // Simulate payment delay (hackathon-safe)
      setTimeout(() => {
        setSuccess(true);
        setSubmitting(false);

        setTimeout(() => navigate('/tracking'), 2000);
      }, 1200);

    } catch (error) {
      console.error('Booking failed:', error);
      setSubmitting(false);
      alert('Something went wrong while booking. Please try again.');
    }
  };

  /* ---------------- STATES ---------------- */

  if (loading) {
    return (
      <div className="p-20 text-center font-bold">
        Preparing checkout...
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="p-20 text-center font-bold">
        Activity not found.
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 mb-8 animate-bounce">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-4">
          Booking Requested!
        </h2>
        <p className="text-lg text-slate-500 max-w-md mx-auto">
          Your booking for <strong>{activity.title}</strong> is pending host confirmation.
          Redirecting to tracking...
        </p>
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link
        to={`/activity/${id}`}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-teal-600 mb-10"
      >
        <ChevronLeft className="w-4 h-4" /> Back to experience
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT */}
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-black mb-8">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border shadow-xl space-y-6">
              <h3 className="font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-600" /> Select Date
              </h3>

              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-4 bg-slate-50 border rounded-2xl"
              />

              <h3 className="font-bold flex items-center gap-2 pt-4">
                <Users className="w-5 h-5 text-teal-600" /> Number of Guests
              </h3>

              <div className="flex items-center gap-6">
                <div className="flex bg-slate-50 border rounded-2xl p-1">
                  <button
                    type="button"
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-10 h-10 font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-black">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests(guests + 1)}
                    className="w-10 h-10 font-bold"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-slate-400">
                  Max 10 guests
                </span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border shadow-xl space-y-6">
              <h3 className="font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-teal-600" /> Payment Details
              </h3>
              <div className="p-6 bg-slate-50 rounded-2xl text-sm italic">
                * Simulated environment. No real payment processed.
              </div>
              <input disabled className="w-full px-4 py-4 bg-slate-50 border rounded-2xl" placeholder="Cardholder Name" />
              <input disabled className="w-full px-4 py-4 bg-slate-50 border rounded-2xl" placeholder="Card Number" />
            </div>

            <button
              disabled={submitting}
              className={`w-full py-5 text-lg font-black rounded-3xl ${
                submitting
                  ? 'bg-slate-400'
                  : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}
            >
              {submitting
                ? 'Processing Payment...'
                : `Confirm & Pay $${activity.price * guests}`}
            </button>
          </form>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-white rounded-3xl border shadow-2xl overflow-hidden">
            <img
              src={activity.images[0]}
              className="w-full h-64 object-cover"
              alt={activity.title}
            />
            <div className="p-8">
              <h3 className="text-xl font-black mb-6">
                {activity.title}
              </h3>
              <div className="space-y-4 border-t pt-6 mb-8">
                <div className="flex justify-between">
                  <span>${activity.price} × {guests}</span>
                  <strong>${activity.price * guests}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span className="text-teal-600 font-bold">Free</span>
                </div>
                <div className="flex justify-between border-t pt-4">
                  <span className="text-xl font-black">Total</span>
                  <span className="text-2xl font-black text-teal-600">
                    ${activity.price * guests}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 bg-teal-50 p-4 rounded-2xl text-xs">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <p>
                  <strong>Roamio Safe Booking</strong><br />
                  Host confirms before payment is released.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;
