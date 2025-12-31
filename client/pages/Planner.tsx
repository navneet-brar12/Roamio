import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  MapPin,
  SlidersHorizontal,
  Loader2,
  Star
} from "lucide-react";
import { getActivities } from "../services/apiService";
import { Activity } from "../types";

const Planner: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [filtered, setFiltered] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);

  // Preferences
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("Any");
  const [interest, setInterest] = useState("Any");

  useEffect(() => {
    const fetchActivities = async () => {
      setLoading(true);
      try {
        const data = await getActivities();
        setActivities(data);
        setFiltered(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  const applyFilters = () => {
    let result = [...activities];

    if (destination) {
      result = result.filter(a =>
        a.location.toLowerCase().includes(destination.toLowerCase())
      );
    }

    if (interest !== "Any") {
      result = result.filter(a => a.category === interest);
    }

    if (budget !== "Any") {
      if (budget === "Low") result = result.filter(a => a.price <= 50);
      if (budget === "Medium") result = result.filter(a => a.price > 50 && a.price <= 150);
      if (budget === "High") result = result.filter(a => a.price > 150);
    }

    // Rank by rating
    result.sort((a, b) => b.rating - a.rating);

    setFiltered(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-50 text-teal-600 rounded-full text-xs font-black uppercase tracking-widest mb-6">
          <Sparkles className="w-4 h-4" /> AI Activity Planner
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          Find Experiences You’ll Love
        </h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Tell us your preferences and we’ll recommend the best activities from Roamio.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-[32px] p-8 border shadow-xl mb-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="text-xs font-black uppercase text-slate-400 mb-2 block">
              Destination
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-600" />
              <input
                type="text"
                placeholder="e.g. Japan"
                value={destination}
                onChange={e => setDestination(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-2xl font-bold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-black uppercase text-slate-400 mb-2 block">
              Interest
            </label>
            <select
              value={interest}
              onChange={e => setInterest(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border rounded-2xl font-bold"
            >
              <option>Any</option>
              <option>Food</option>
              <option>Nature</option>
              <option>Nightlife</option>
              <option>Culture</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-black uppercase text-slate-400 mb-2 block">
              Budget
            </label>
            <select
              value={budget}
              onChange={e => setBudget(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border rounded-2xl font-bold"
            >
              <option>Any</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            onClick={applyFilters}
            className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-black rounded-2xl py-3 mt-6 md:mt-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Find Experiences
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-20">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-teal-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-500 font-bold">
          No matching experiences found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {filtered.map(activity => (
            <div
              key={activity.id}
              className="bg-white rounded-[28px] border shadow-xl overflow-hidden"
            >
              <img
                src={activity.images?.[0]}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="font-black text-lg mb-2">{activity.title}</h3>
                <p className="text-sm text-slate-500 mb-3">{activity.location}</p>

                <div className="flex items-center gap-2 text-sm mb-4">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold">{activity.rating}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-black text-teal-600">${activity.price}</span>
                  <Link
                    to={`/activity/${activity.id}`}
                    className="text-sm font-black text-teal-600 hover:underline"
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

export default Planner;
