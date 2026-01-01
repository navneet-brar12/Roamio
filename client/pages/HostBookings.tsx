import React, { useEffect, useState } from "react";
import { Check, X, Loader2 } from "lucide-react";
import {
  getHostBookings,
  updateBookingStatus,
} from "../services/apiService";

type Booking = {
  _id: string;
  activity: {
    title: string;
    location: string;
  };
  user: {
    email: string;
  };
  date: string;
  guests: number;
  totalPrice: number;
  status: string;
};

const HostBookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const res = await getHostBookings();
      setBookings(res);
    } catch (error) {
      console.error("Failed to fetch host bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (
    bookingId: string,
    status: "CONFIRMED" | "CANCELLED"
  ) => {
    try {
      setUpdatingId(bookingId);
      await updateBookingStatus(bookingId, status);
      await fetchBookings(); // refresh list
    } catch (error) {
      console.error("Failed to update booking status", error);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="p-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-black mb-10">Host Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border">
          <p className="font-bold">No bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="bg-white border rounded-3xl p-6 shadow-lg"
            >
              <div className="flex justify-between items-start flex-wrap gap-6">
                <div>
                  <h3 className="text-xl font-black">
                    {b.activity.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {b.activity.location}
                  </p>

                  <p className="mt-2 text-sm">
                    👤 {b.user.email}
                  </p>
                  <p className="text-sm">
                    📅 {new Date(b.date).toDateString()}
                  </p>
                  <p className="text-sm">
                    👥 {b.guests} guests
                  </p>
                  <p className="font-bold mt-2">
                    ${b.totalPrice}
                  </p>
                </div>

                <div className="flex flex-col gap-3 items-end">
                  <span
                    className={`px-4 py-1 rounded-full text-xs font-black ${
                      b.status === "CONFIRMED"
                        ? "bg-emerald-100 text-emerald-700"
                        : b.status === "CANCELLED"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {b.status}
                  </span>

                  {b.status === "PENDING" && (
                    <div className="flex gap-3">
                      <button
                        disabled={updatingId === b._id}
                        onClick={() =>
                          handleStatusChange(b._id, "CONFIRMED")
                        }
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                      >
                        <Check className="w-4 h-4" /> Confirm
                      </button>

                      <button
                        disabled={updatingId === b._id}
                        onClick={() =>
                          handleStatusChange(b._id, "CANCELLED")
                        }
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl font-bold"
                      >
                        <X className="w-4 h-4" /> Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HostBookings;
