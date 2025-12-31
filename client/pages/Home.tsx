
import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowRightLeft, Loader2 } from 'lucide-react';
import { ActivityCard } from '../components/ActivityCard';
import { Activity, Category } from '../types';
import { getActivities } from '../services/apiService';
import { CATEGORIES } from '../constants';

const Home: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [comparingIds, setComparingIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (err) {
        console.error("Error fetching activities", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    const stored = localStorage.getItem('roamio_compare');
    if (stored) setComparingIds(JSON.parse(stored).map((a: Activity) => a.id));
  }, []);

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      const matchCat = selectedCategory === 'All' || activity.category === selectedCategory;
      const matchSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          activity.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = activity.price >= priceRange[0] && activity.price <= priceRange[1];
      return matchCat && matchSearch && matchPrice;
    });
  }, [activities, selectedCategory, searchQuery, priceRange]);

  const handleCompareToggle = (activity: Activity) => {
    let current: Activity[] = JSON.parse(localStorage.getItem('roamio_compare') || '[]');
    const exists = current.find(a => a.id === activity.id);
    if (exists) {
      current = current.filter(a => a.id !== activity.id);
    } else if (current.length < 3) {
      current.push(activity);
    }
    localStorage.setItem('roamio_compare', JSON.stringify(current));
    setComparingIds(current.map(a => a.id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <section className="relative mb-16 rounded-3xl overflow-hidden bg-slate-900 h-[400px] flex items-center justify-center p-8 text-center">
        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000" alt="Travel Hero" className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">Discover the Heart of Every Destination</h1>
          <div className="glass-card p-2 rounded-2xl flex flex-col md:flex-row items-center gap-2 max-w-xl mx-auto">
            <input type="text" placeholder="Where are you going?" className="bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 w-full p-4 font-medium" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <button className="w-full md:w-auto px-8 py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 shadow-lg shadow-teal-900/20">Search</button>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="w-4 h-4 text-teal-600" />
              <h3 className="font-bold text-slate-900 dark:text-white uppercase text-xs tracking-widest">Filters</h3>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3 block">Category</label>
                <div className="flex flex-wrap gap-2">
                  {['All', ...CATEGORIES].map(cat => (
                    <button key={cat} onClick={() => setSelectedCategory(cat as any)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedCategory === cat ? 'bg-teal-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}>{cat}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-grow">
          {loading ? (
            <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin w-8 h-8 text-teal-600" /></div>
          ) : filteredActivities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredActivities.map(activity => (
                <ActivityCard key={activity.id} activity={activity} isComparing={comparingIds.includes(activity.id)} onCompare={handleCompareToggle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800"><p className="text-slate-500 dark:text-slate-400 font-medium">No experiences found.</p></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
