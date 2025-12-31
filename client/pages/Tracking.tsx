import React, { useEffect, useState } from 'react';
import { CheckCircle2, Calendar, User, Loader2 } from 'lucide-react';

type StoredBooking = {
  id: string;
  activityTitle: string;
  date: string;
  guests: number;
  totalPrice: number;
  status: string;
};

const Tracking: React.FC = () => {
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('roamio_booking');
    if (stored) {
      setBookings([JSON.parse(stored)]);
    }
    setLoading(false);
  }, []);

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
          <a href="/" className="px-8 py-3 bg-teal-600 text-white font-black rounded-xl">
            Start Exploring
          </a>
        </div>
      ) : (
        <div className="space-y-12">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-[32px] border shadow-xl">
              <div className="p-8">
                <span className="text-xs font-black uppercase text-teal-600">
                  Booking #{booking.id.toUpperCase()}
                </span>

                <h3 className="text-2xl font-black my-4">{booking.activityTitle}</h3>

                <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> {booking.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" /> {booking.guests} Guests
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" /> ${booking.totalPrice}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t">
                  <span className="px-4 py-1.5 rounded-full text-xs font-black bg-emerald-100 text-emerald-700">
                    {booking.status}
                  </span>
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
