
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Calendar, User, Search, MapPin, Heart, ShoppingBag, LogOut, Sun, Moon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<{ isDark: boolean; toggleTheme: () => void }> = ({ isDark, toggleTheme }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path: string) => location.pathname === path;
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('roamio_user');
    setIsLoggedIn(!!user);
  }, [location]);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem('roamio_user');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-teal-600 p-1.5 rounded-lg text-white group-hover:bg-teal-700 transition-colors">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">Roamio</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/" 
                className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-teal-600' : 'text-slate-600 dark:text-slate-400 hover:text-teal-600'}`}
              >
                Explore
              </Link>
              <Link 
                to="/planner" 
                className={`text-sm font-medium transition-colors ${isActive('/planner') ? 'text-teal-600' : 'text-slate-600 dark:text-slate-400 hover:text-teal-600'}`}
              >
                AI Trip Planner
              </Link>
              <Link 
                to="/compare" 
                className={`text-sm font-medium transition-colors ${isActive('/compare') ? 'text-teal-600' : 'text-slate-600 dark:text-slate-400 hover:text-teal-600'}`}
              >
                Compare
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={(e) => {
                e.preventDefault();
                toggleTheme();
              }}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <Link to="/tracking" className="p-2 text-slate-600 dark:text-slate-400 hover:text-teal-600 transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
            </Link>
            
            <Link to="/host" className="hidden sm:block px-4 py-2 text-sm font-semibold text-white bg-slate-900 dark:bg-teal-600 rounded-full hover:bg-slate-800 dark:hover:bg-teal-700 transition-all">
              Become a Host
            </Link>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-teal-100 dark:bg-teal-900 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-700 dark:text-teal-300 font-bold text-xs">
                  JD
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  title="Log Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors group">
                <div className="w-8 h-8 rounded-full bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-xs group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all">
                  <User className="w-4 h-4" />
                </div>
                <span className="hidden lg:block text-xs font-bold text-slate-900 dark:text-white">Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Compass className="w-6 h-6 text-teal-600" />
              <span className="text-xl font-bold text-slate-900 dark:text-white">Roamio</span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Discover unique activities led by local experts. Transform your travels into unforgettable memories.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/" className="hover:text-teal-600">Top Activities</Link></li>
              <li><Link to="/planner" className="hover:text-teal-600">AI Itinerary</Link></li>
              <li><Link to="/compare" className="hover:text-teal-600">Compare Tours</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Host</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><Link to="/host" className="hover:text-teal-600">Dashboard</Link></li>
              <li><Link to="/host" className="hover:text-teal-600">Host Guidelines</Link></li>
              <li><Link to="/host" className="hover:text-teal-600">Earn with Roamio</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#" className="hover:text-teal-600">Help Center</a></li>
              <li><a href="#" className="hover:text-teal-600">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-teal-600">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">© 2024 Roamio Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, isDark, toggleTheme }) => {
  return (
    <div className="min-h-screen flex flex-col transition-colors bg-white dark:bg-slate-950">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};