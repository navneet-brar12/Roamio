
import React from 'react';
import { Star, MapPin, Clock, ArrowRightLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
  isComparing?: boolean;
  onCompare?: (activity: Activity) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ activity, isComparing, onCompare }) => {
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={activity.images[0]} 
          alt={activity.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
          {activity.category}
        </div>
        {onCompare && (
          <button 
            onClick={(e) => {
              e.preventDefault();
              onCompare(activity);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-all ${
              isComparing ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800 text-slate-500 hover:text-teal-600'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-slate-900 dark:text-white">{activity.rating}</span>
          <span className="text-xs text-slate-400">({activity.reviewsCount})</span>
        </div>
        
        <Link to={`/activity/${activity.id}`}>
          <h3 className="font-bold text-slate-900 dark:text-white leading-tight mb-2 line-clamp-2 hover:text-teal-600 transition-colors">
            {activity.title}
          </h3>
        </Link>
        
        <div className="flex flex-col gap-1.5 mb-6 text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate">{activity.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>{activity.duration}</span>
          </div>
        </div>
        
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block">From</span>
            <span className="text-lg font-extrabold text-teal-600">${activity.price}</span>
            <span className="text-xs text-slate-400 ml-1">/ person</span>
          </div>
          <Link 
            to={`/activity/${activity.id}`}
            className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold rounded-lg hover:bg-teal-600 hover:text-white transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};
