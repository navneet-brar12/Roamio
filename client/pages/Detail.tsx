import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  MapPin,
  Clock,
  Users,
  ShieldCheck,
  ChevronRight,
  Loader2,
  Tag
} from 'lucide-react';
import { getActivityById } from '../services/apiService';
import { Activity } from '../types';

const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const data = await getActivityById(id);
          setActivity(data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchData();
  }, [id]);

  if (loading)
    return (
      <div className="max-w-7xl mx-auto p-10 text-center">
        <Loader2 className="animate-spin w-8 h-8 mx-auto text-teal-600" />
      </div>
    );

  if (!activity)
    return (
      <div className="max-w-7xl mx-auto p-10 text-center font-bold dark:text-white">
        Experience not found.
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-8">
        <Link to="/" className="hover:text-teal-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 dark:text-white font-semibold">
          {activity.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT */}
        <div className="lg:col-span-8">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
            {activity.title}
          </h1>

          {/* Rating + Location */}
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center gap-1.5">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="font-black text-slate-900 dark:text-white">
                {activity.rating}
              </span>
              <span className="text-slate-500 text-sm">
                ({activity.reviewsCount} reviews)
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm font-medium">
              <MapPin className="w-4 h-4 text-teal-600" />
              {activity.location}
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <Clock className="w-5 h-5 mx-auto text-teal-600 mb-1" />
              <p className="text-xs uppercase font-bold text-slate-400">Duration</p>
              <p className="font-black text-slate-900 dark:text-white">
                {activity.duration}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <Users className="w-5 h-5 mx-auto text-teal-600 mb-1" />
              <p className="text-xs uppercase font-bold text-slate-400">Group Size</p>
              <p className="font-black text-slate-900 dark:text-white">
                {activity.groupSize}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 text-center">
              <Tag className="w-5 h-5 mx-auto text-teal-600 mb-1" />
              <p className="text-xs uppercase font-bold text-slate-400">Category</p>
              <p className="font-black text-slate-900 dark:text-white">
                {activity.category}
              </p>
            </div>

            <div className="bg-teal-50 dark:bg-teal-900/30 rounded-2xl p-4 text-center">
              <ShieldCheck className="w-5 h-5 mx-auto text-teal-600 mb-1" />
              <p className="text-xs uppercase font-bold text-slate-400">Cancellation</p>
              <p className="font-black text-slate-900 dark:text-white">
                Free
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-slate-100 mb-10 shadow-xl">
            <img
              src={activity.images?.[activeImage]}
              className="w-full h-full object-cover"
              alt={activity.title}
            />
          </div>

          {/* Description */}
          <div className="mb-12 max-w-3xl">
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">
              About this experience
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              {activity.description}
            </p>
          </div>

          {/* Cancellation Policy */}
          <div className="bg-teal-50 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800 rounded-3xl p-6 max-w-3xl">
            <h3 className="font-black text-slate-900 dark:text-white mb-2">
              Cancellation Policy
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              {activity.cancellationPolicy}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-2xl">
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-4xl font-black text-slate-900 dark:text-white">
                ${activity.price}
              </span>
              <span className="text-slate-400 font-medium">/ person</span>
            </div>

            <button
              onClick={() => navigate(`/booking/${activity.id}`)}
              className="w-full py-4 bg-teal-600 text-white text-lg font-black rounded-2xl hover:bg-teal-700 shadow-xl transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
