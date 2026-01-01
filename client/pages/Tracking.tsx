import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  User,
  Loader2,
  Clock,
  XCircle
} from 'lucide-react';
import { getBookings } from '../services/apiService';

type Booking = {
  _id: string;
  activity: {
    title?: string;
    location?: string;
  } | null;
  date: string;
  guests: number;
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
};

const Tracking: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  /* ---------------- AUTH GUARD ---------------- */

  const userStr = localStorage.getItem('roamio_user');
  if (!userStr) {
    return (
      <div className="p-24 text-center">
        <h1 className="text-3xl font-black mb-4">Sign in required</h1>
        <p className="text-slate-500 mb-6">
          Please sign in to view your bookings.
        </p>
        <a
          href="/login"
          className="px-6 py-3 bg-teal-600 text-white font-black rounded-2xl"
        >
          Sign In
        </a>
      </div>
    );
  }

  /* ---------------- LOAD BOOKINGS ---------------- */

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getBookings();

        // Filter out old invalid bookings with missing activity
        const cleaned = data.filter((b: Booking) => b.activity !== null);

        setBookings(cleaned);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  /* ---------------- STATUS UI ---------------- */

  const statusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-black bg-yellow-100 text-yellow-700">
            <Clock className="w-4 h-4" /> Pending
          </span>
        );
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-black bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="w-4 h-4" /> Confirmed
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-black bg-red-100 text-red-700">
            <XCircle className="w-4 h-4" /> Cancelled
          </span>
        );
    }
  };

  /* ---------------- STATES ---------------- */

  if (loading) {
    return (
      <div className="p-20 text-center">
        <Loader2 className="animate-spin w-8 h-8 mx-auto text-teal-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-black mb-12">Your Adventures</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed">
          <p className="font-bold mb-6">No adventures booked yet.</p>
          <a
            href="/"
            className="px-8 py-3 bg-teal-600 text-white font-black rounded-xl"
          >
            Start Exploring
          </a>
        </div>
      ) : (
        <div className="space-y-10">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-[32px] border shadow-xl"
            >
              <div className="p-8">
                <span className="text-xs font-black uppercase text-teal-600">
                  Booking #{booking._id.slice(-6).toUpperCase()}
                </span>

                <h3 className="text-2xl font-black my-4">
                  {booking.activity?.title || "Unknown Activity"}
                </h3>

                <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> {booking.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" /> {booking.guests} Guests
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" /> $
                    {booking.totalPrice}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t">
                  {statusBadge(booking.status)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tracking;
