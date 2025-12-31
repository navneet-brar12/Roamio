
import React, { useState, useEffect } from 'react';
import { Trash2, ShoppingCart, Star, MapPin, Clock, Info } from 'lucide-react';
import { Activity } from '../types';
import { Link, useNavigate } from 'react-router-dom';

const Compare: React.FC = () => {
  const [items, setItems] = useState<Activity[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('roamio_compare');
    if (stored) setItems(JSON.parse(stored));
  }, []);

  const handleRemove = (id: string) => {
    const updated = items.filter(i => i.id !== id);
    setItems(updated);
    localStorage.setItem('roamio_compare', JSON.stringify(updated));
  };

  const handleClear = () => {
    setItems([]);
    localStorage.removeItem('roamio_compare');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Compare Experiences</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Select the best adventure for your next trip.</p>
        </div>
        {items.length > 0 && (
          <button 
            onClick={handleClear}
            className="text-sm font-bold text-red-500 hover:text-red-600 flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-32 text-center bg-slate-50 dark:bg-slate-900 rounded-[40px] border-2 border-dashed border-slate-200 dark:border-slate-800">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Info className="w-8 h-8 text-slate-400 dark:text-slate-600" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">No activities selected</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              Add activities from the home page using the compare button to see them side-by-side.
            </p>
            <Link to="/" className="inline-block px-10 py-4 bg-teal-600 text-white font-black rounded-2xl hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/10">
              Browse Experiences
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {items.map(activity => (
            <div key={activity.id} className="bg-white dark:bg-slate-900 rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xl flex flex-col h-full relative group transition-colors">
              <button 
                onClick={() => handleRemove(activity.id)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all shadow-md"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="aspect-[16/10] overflow-hidden">
                <img src={activity.images[0]} className="w-full h-full object-cover" alt={activity.title} />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border border-teal-100 dark:border-teal-800">
                    {activity.category}
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8 h-14 line-clamp-2 leading-tight">
                  {activity.title}
                </h3>

                <div className="space-y-6 mb-10">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Price</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">${activity.price}</span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Rating</span>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="font-black text-slate-900 dark:text-white">{activity.rating}</span>
                      <span className="text-xs text-slate-400">({activity.reviewsCount})</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Duration</span>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
                      <Clock className="w-4 h-4 text-teal-600" /> {activity.duration}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Location</span>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
                      <MapPin className="w-4 h-4 text-teal-600" /> {activity.location}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Policy</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic">{activity.cancellationPolicy}</p>
                  </div>
                </div>

                <div className="mt-auto space-y-3">
                  <button 
                    onClick={() => navigate(`/booking/${activity.id}`)}
                    className="w-full py-4 bg-teal-600 text-white font-black rounded-2xl hover:bg-teal-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-900/10"
                  >
                    <ShoppingCart className="w-4 h-4" /> Book Now
                  </button>
                  <Link 
                    to={`/activity/${activity.id}`}
                    className="block w-full text-center py-3 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Compare;
